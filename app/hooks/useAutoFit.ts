'use client'

import { useState, useEffect, useRef } from 'react'
import type { ParsedResume } from '@/app/lib/parseMarkdown'
import { getWrappedLineCount } from '@/app/lib/measureText'

export interface ResumeControls {
  autoFit: boolean
  maxFontSize: number
  fontScale: number
  lineSpacing: number
  pageMargin: number
  sectionSpacing: number
  itemSpacing: number
  separatorSpacing: number
}

export interface FitResult {
  fontSize: number
  fontScale: number
  lineSpacing: number
  contentHeight: number
  pageHeight: number
  renderTime: number
  fits: boolean
}

const PAGE_W = 794
const PAGE_H = 1123
const FONT_FAMILY = 'Georgia, serif'
const MIN_FONT_SIZE = 6

// Size ratios relative to base font size
const R = {
  name: 1.85,
  role: 0.92,
  contact: 0.78,
  summary: 0.95,
  sectionHeader: 0.72,
  jobTitle: 1.0,
  date: 0.78,
  subtitle: 0.85,
  bullet: 0.9,
  skills: 0.9,
}

function lh(size: number, lineSpacing: number): number {
  return size * lineSpacing
}

function calculateContentHeight(
  parsed: ParsedResume,
  fontSize: number,
  lineSpacing: number,
  availableWidth: number,
  sectionSpacing: number,
  itemSpacing: number,
  separatorSpacing: number
): number {
  let height = 0

  // Header block: name + role + contact
  height += lh(fontSize * R.name, 1.15) // name line (tighter leading)
  height += lh(fontSize * R.role, lineSpacing) // role
  height += lh(fontSize * R.contact, lineSpacing) // contact
  height += 10 // gap below header

  // Separator + gap
  height += 1 + separatorSpacing * 0.6

  // Summary
  if (parsed.summary) {
    const lines = getWrappedLineCount(
      parsed.summary,
      fontSize * R.summary,
      'normal',
      FONT_FAMILY,
      availableWidth
    )
    height += lines * lh(fontSize * R.summary, lineSpacing)
    height += 4
  }

  // Sections
  for (const section of parsed.sections) {
    height += sectionSpacing // space before section
    height += lh(fontSize * R.sectionHeader, lineSpacing) // section header
    height += separatorSpacing * 0.5 // before separator
    height += 1 // separator line
    height += separatorSpacing * 0.5 // after separator

    // Plain text (skills etc)
    if (section.text && section.items.length === 0) {
      const lines = getWrappedLineCount(
        section.text,
        fontSize * R.skills,
        'normal',
        FONT_FAMILY,
        availableWidth
      )
      height += lines * lh(fontSize * R.skills, lineSpacing)
    }

    // Items
    section.items.forEach((item, idx) => {
      if (idx > 0) height += itemSpacing

      // Title row (job title)
      height += lh(fontSize * R.jobTitle, lineSpacing)

      // Date (on same line as title; no extra height)

      // Subtitles (education description lines)
      for (const sub of item.subtitles) {
        const lines = getWrappedLineCount(
          sub,
          fontSize * R.subtitle,
          'normal',
          FONT_FAMILY,
          availableWidth
        )
        height += lines * lh(fontSize * R.subtitle, lineSpacing)
      }

      // Bullets
      for (const bullet of item.bullets) {
        const lines = getWrappedLineCount(
          '· ' + bullet,
          fontSize * R.bullet,
          'normal',
          FONT_FAMILY,
          availableWidth - 8 // indent
        )
        height += lines * lh(fontSize * R.bullet, lineSpacing)
      }
    })
  }

  return height
}

export function useAutoFit(
  parsed: ParsedResume,
  controls: ResumeControls
): FitResult {
  const [result, setResult] = useState<FitResult>({
    fontSize: (controls.maxFontSize * controls.fontScale) / 100,
    fontScale: controls.fontScale,
    lineSpacing: controls.lineSpacing,
    contentHeight: 0,
    pageHeight: PAGE_H,
    renderTime: 0,
    fits: true,
  })

  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    rafRef.current = requestAnimationFrame(() => {
      const t0 = performance.now()

      const availableWidth = PAGE_W - 2 * controls.pageMargin
      const availableHeight = PAGE_H - 2 * controls.pageMargin

      let fontSize: number
      let lineSpacing: number

      if (controls.autoFit) {
        fontSize = controls.maxFontSize
        lineSpacing = controls.lineSpacing

        // Iteratively reduce until content fits
        while (fontSize >= MIN_FONT_SIZE) {
          const h = calculateContentHeight(
            parsed,
            fontSize,
            lineSpacing,
            availableWidth,
            controls.sectionSpacing,
            controls.itemSpacing,
            controls.separatorSpacing
          )
          if (h <= availableHeight) break
          fontSize -= 0.5
          lineSpacing = Math.max(1.0, lineSpacing - 0.01)
        }
      } else {
        fontSize = (controls.maxFontSize * controls.fontScale) / 100
        lineSpacing = controls.lineSpacing
      }

      const contentHeight = calculateContentHeight(
        parsed,
        fontSize,
        lineSpacing,
        availableWidth,
        controls.sectionSpacing,
        controls.itemSpacing,
        controls.separatorSpacing
      )

      const renderTime = Math.round((performance.now() - t0) * 100) / 100

      setResult({
        fontSize,
        fontScale: (fontSize / controls.maxFontSize) * 100,
        lineSpacing,
        contentHeight: Math.round(contentHeight + 2 * controls.pageMargin),
        pageHeight: PAGE_H,
        renderTime,
        fits: contentHeight <= availableHeight,
      })
    })

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [parsed, controls])

  return result
}
