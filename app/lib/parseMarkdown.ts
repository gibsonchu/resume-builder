export interface ParsedResume {
  name: string
  role: string
  contact: string
  summary: string
  sections: ResumeSection[]
}

export interface ResumeSection {
  title: string
  items: ResumeItem[]
  text?: string
}

export interface ResumeItem {
  title: string
  date?: string
  subtitles: string[]
  bullets: string[]
}

const DATE_RE = /^\d{4}\s*[—–\-]/

export function parseMarkdown(md: string): ParsedResume {
  const lines = md.split('\n')
  let i = 0

  // Skip leading empty lines
  while (i < lines.length && lines[i].trim() === '') i++

  // Parse name from # heading
  let name = ''
  if (lines[i]?.startsWith('# ')) {
    name = lines[i].substring(2).trim()
    i++
  }

  // Parse role and contact (lines before ---)
  let role = ''
  let contact = ''
  const headerLines: string[] = []
  while (i < lines.length && !lines[i].trim().match(/^-{3,}$/)) {
    const line = lines[i].trim()
    if (line) headerLines.push(line)
    i++
  }
  if (headerLines.length >= 1) role = headerLines[0]
  if (headerLines.length >= 2) contact = headerLines[1]

  // Skip --- separator
  if (lines[i]?.trim().match(/^-{3,}$/)) i++

  // Parse summary (text until first ##)
  const summaryLines: string[] = []
  while (i < lines.length && !lines[i].trim().startsWith('## ')) {
    const line = lines[i].trim()
    if (line) summaryLines.push(line)
    i++
  }
  const summary = summaryLines.join(' ')

  // Parse sections
  const sections: ResumeSection[] = []
  while (i < lines.length) {
    const line = lines[i].trim()

    if (line.startsWith('## ')) {
      const sectionTitle = line.substring(3).trim()
      i++

      const items: ResumeItem[] = []
      const sectionTextParts: string[] = []

      while (i < lines.length && !lines[i].trim().startsWith('## ')) {
        const l = lines[i].trim()

        if (l.startsWith('### ')) {
          const itemTitle = l.substring(4).trim()
          i++

          let date = ''
          const subtitles: string[] = []
          const bullets: string[] = []

          while (
            i < lines.length &&
            !lines[i].trim().startsWith('### ') &&
            !lines[i].trim().startsWith('## ')
          ) {
            const il = lines[i].trim()
            if (il === '') {
              i++
              continue
            }
            if (il.startsWith('- ')) {
              bullets.push(il.substring(2).trim())
            } else if (!date && DATE_RE.test(il)) {
              date = il
            } else {
              subtitles.push(il)
            }
            i++
          }

          items.push({ title: itemTitle, date, subtitles, bullets })
        } else {
          if (l && !l.startsWith('#')) {
            sectionTextParts.push(l)
          }
          i++
        }
      }

      const sectionText = sectionTextParts.join(' ')
      sections.push({
        title: sectionTitle,
        items,
        text: sectionText || undefined,
      })
    } else {
      i++
    }
  }

  return { name, role, contact, summary, sections }
}
