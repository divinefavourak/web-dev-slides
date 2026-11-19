import { defineMermaidSetup } from '@slidev/types'

// Mermaid diagrams drawn in the deck's navy / teal / amber palette.
export default defineMermaidSetup(() => ({
  theme: 'base',
  themeVariables: {
    darkMode: true,
    background: '#071a25',
    fontFamily: 'Inter, system-ui, sans-serif',
    primaryColor: '#12303f',
    primaryTextColor: '#eef2f3',
    primaryBorderColor: '#2fd2b7',
    secondaryColor: '#0d2230',
    tertiaryColor: '#0d2230',
    lineColor: '#ffbf59',
    textColor: '#eef2f3',
    noteBkgColor: '#ffbf59',
    noteTextColor: '#0b1c26',
    actorBkg: '#12303f',
    actorBorder: '#2fd2b7',
    actorTextColor: '#eef2f3',
    signalColor: '#ffbf59',
    signalTextColor: '#eef2f3',
    mainBkg: '#12303f',
    nodeBorder: '#2fd2b7',
    clusterBkg: '#0d2230',
    edgeLabelBackground: '#071a25',
    attributeBackgroundColorOdd: '#0d2230',
    attributeBackgroundColorEven: '#12303f',
    git0: '#2fd2b7',
    git1: '#ffbf59',
    git2: '#8ab4ff',
  },
}))
