import { defineCodeRunnersSetup } from '@slidev/types'

/**
 * Adds an `html` runner for ```html {monaco-run} blocks.
 * Slidev already runs JavaScript/TypeScript; this lets HTML + <style> + <script>
 * render live in a sandboxed iframe right under the editor.
 *
 * - The iframe grows to fit its content (capped at MAX_HEIGHT, then scrolls).
 * - A small base style keeps unstyled HTML readable at slide size; any CSS in
 *   the lesson code comes later in the document, so it still wins.
 * - console.log / errors inside the page are mirrored to a small console strip.
 * - Form submits that the lesson code doesn't handle are blocked and logged,
 *   so a click on "Submit" never navigates the preview away.
 */
const MAX_HEIGHT = 160

export default defineCodeRunnersSetup(() => ({
  html(code) {
    const wrap = document.createElement('div')
    wrap.style.cssText = 'display:flex;flex-direction:column;gap:6px;'

    const frame = document.createElement('iframe')
    frame.setAttribute('sandbox', 'allow-scripts allow-forms allow-modals')
    frame.style.cssText =
      'width:100%;height:80px;border:0;border-radius:10px;background:#f3efe6;transition:height .15s;'

    const consoleBox = document.createElement('pre')
    consoleBox.style.cssText =
      'display:none;margin:0;padding:6px 10px;border-radius:8px;background:#071a25;color:#ffbf59;font:12px/1.5 "Fira Code",monospace;max-height:70px;overflow:auto;'

    // Runs inside the iframe before the lesson code: forwards logs, errors and
    // the page height to the parent via postMessage on a per-run channel.
    const channel = `run-${Math.random().toString(36).slice(2)}`
    const bridge = `<script>(function(){
      var post=function(m){m.channel='${channel}';parent.postMessage(m,'*')};
      var fmt=function(a){return a.map(function(x){try{return typeof x==='object'?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(' ')};
      ['log','info','warn','error'].forEach(function(m){var o=console[m];console[m]=function(){post({type:m,text:fmt([].slice.call(arguments))});o.apply(console,arguments)}});
      window.addEventListener('error',function(e){post({type:'error',text:e.message})});
      document.addEventListener('submit',function(e){if(!e.defaultPrevented){e.preventDefault();post({type:'info',text:'form submitted (blocked in preview)'})}});
      var size=function(){post({type:'size',h:document.documentElement.scrollHeight})};
      window.addEventListener('load',function(){size();new ResizeObserver(size).observe(document.documentElement)});
    })();<\/script>`

    const onMessage = (e: MessageEvent) => {
      if (e.data?.channel !== channel) return
      // Slidev replaced this output with a fresh run: stop listening.
      if (!wrap.isConnected) return window.removeEventListener('message', onMessage)
      if (e.data.type === 'size') {
        frame.style.height = `${Math.min(Math.max(e.data.h, 40), MAX_HEIGHT)}px`
        return
      }
      consoleBox.style.display = 'block'
      const prefix = e.data.type === 'error' ? '✖ ' : e.data.type === 'warn' ? '⚠ ' : '› '
      consoleBox.textContent += `${prefix}${e.data.text}\n`
      consoleBox.scrollTop = consoleBox.scrollHeight
    }
    window.addEventListener('message', onMessage)

    const base = '<style>html{font:14px/1.45 system-ui,sans-serif;color:#0b1c26}body{margin:10px 12px}h1{font-size:1.6em;margin:.2em 0}h2{font-size:1.25em;margin:.4em 0}p,ul{margin:.4em 0}</style>'
    frame.srcdoc = base + bridge + code
    wrap.append(frame, consoleBox)
    return { element: wrap }
  },
}))
