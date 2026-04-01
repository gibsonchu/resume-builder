// DOM-free text measurement using the HTML Canvas API.
// The canvas element does not need to be inserted into the DOM for text measurement.
// This is the same approach used by libraries like pretext.

let _canvas: HTMLCanvasElement | null = null

function getCanvas(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null
  if (!_canvas) {
    _canvas = document.createElement('canvas')
  }
  return _canvas.getContext('2d')
}

export function measureTextWidth(text: string, font: string): number {
  const ctx = getCanvas()
  if (!ctx) return text.length * 7 // fallback for SSR
  ctx.font = font
  return ctx.measureText(text).width
}

export function getWrappedLineCount(
  text: string,
  fontSize: number,
  fontWeight: string,
  fontFamily: string,
  maxWidth: number
): number {
  if (!text || maxWidth <= 0) return 0

  const ctx = getCanvas()
  if (!ctx) {
    // SSR fallback: rough estimate
    const charsPerLine = Math.floor(maxWidth / (fontSize * 0.5))
    return Math.ceil(text.length / charsPerLine)
  }

  ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`

  const words = text.split(/\s+/).filter(Boolean)
  if (words.length === 0) return 0

  let lines = 1
  let currentLineWidth = 0
  const spaceWidth = ctx.measureText(' ').width

  for (const word of words) {
    const wordWidth = ctx.measureText(word).width

    if (currentLineWidth === 0) {
      currentLineWidth = wordWidth
    } else if (currentLineWidth + spaceWidth + wordWidth > maxWidth) {
      lines++
      currentLineWidth = wordWidth
    } else {
      currentLineWidth += spaceWidth + wordWidth
    }
  }

  return lines
}
