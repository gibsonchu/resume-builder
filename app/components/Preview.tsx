'use client'

import { useMemo, forwardRef } from 'react'
import { parseMarkdown } from '@/app/lib/parseMarkdown'
import type { ResumeSection, ResumeItem } from '@/app/lib/parseMarkdown'
import type { FitResult } from '@/app/hooks/useAutoFit'
import type { ResumeControls } from '@/app/hooks/useAutoFit'

interface PreviewProps {
  content: string
  fitResult: FitResult
  controls: ResumeControls
}

// Size ratios relative to base fontSize
const R = {
  name: 1.85,
  role: 0.92,
  contact: 0.78,
  sectionHeader: 0.72,
  jobTitle: 1.0,
  date: 0.78,
  subtitle: 0.85,
  bullet: 0.9,
  summary: 0.95,
}

function SectionBlock({
  section,
  fontSize,
  lineSpacing,
  itemSpacing,
  separatorSpacing,
}: {
  section: ResumeSection
  fontSize: number
  lineSpacing: number
  itemSpacing: number
  separatorSpacing: number
}) {
  return (
    <div>
      {/* Section header */}
      <div
        style={{
          fontSize: fontSize * R.sectionHeader,
          letterSpacing: '0.1em',
          color: '#999',
          textTransform: 'uppercase',
          marginBottom: separatorSpacing * 0.4,
          lineHeight: lineSpacing,
        }}
      >
        {section.title}
      </div>
      {/* Separator */}
      <div
        style={{
          borderTop: '1px solid #ddd',
          marginBottom: separatorSpacing * 0.5,
        }}
      />

      {/* Plain text (e.g. SKILLS) */}
      {section.text && section.items.length === 0 && (
        <div
          style={{
            fontSize: fontSize * R.bullet,
            lineHeight: lineSpacing,
            color: '#333',
          }}
        >
          {section.text}
        </div>
      )}

      {/* Items */}
      {section.items.map((item, idx) => (
        <ItemBlock
          key={idx}
          item={item}
          idx={idx}
          fontSize={fontSize}
          lineSpacing={lineSpacing}
          itemSpacing={itemSpacing}
        />
      ))}
    </div>
  )
}

function ItemBlock({
  item,
  idx,
  fontSize,
  lineSpacing,
  itemSpacing,
}: {
  item: ResumeItem
  idx: number
  fontSize: number
  lineSpacing: number
  itemSpacing: number
}) {
  return (
    <div style={{ marginTop: idx === 0 ? 0 : itemSpacing }}>
      {/* Title + date row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          lineHeight: lineSpacing,
        }}
      >
        <strong
          style={{
            fontSize: fontSize * R.jobTitle,
            fontWeight: 700,
            color: '#1a1a1a',
          }}
        >
          {item.title}
        </strong>
        {item.date && (
          <span
            style={{
              fontSize: fontSize * R.date,
              color: '#999',
              whiteSpace: 'nowrap',
              marginLeft: 8,
              flexShrink: 0,
            }}
          >
            {item.date}
          </span>
        )}
      </div>

      {/* Subtitle lines */}
      {item.subtitles.map((sub, si) => (
        <div
          key={si}
          style={{
            fontSize: fontSize * R.subtitle,
            color: '#888',
            lineHeight: lineSpacing,
          }}
        >
          {sub}
        </div>
      ))}

      {/* Bullets */}
      {item.bullets.map((bullet, bi) => (
        <div
          key={bi}
          style={{
            fontSize: fontSize * R.bullet,
            lineHeight: lineSpacing,
            color: '#333',
            paddingLeft: 6,
          }}
        >
          · {bullet}
        </div>
      ))}
    </div>
  )
}

export const Preview = forwardRef<HTMLDivElement, PreviewProps>(
  function Preview({ content, fitResult, controls }, ref) {
    const parsed = useMemo(() => parseMarkdown(content), [content])
    const { fontSize, lineSpacing } = fitResult
    const { pageMargin, sectionSpacing, itemSpacing, separatorSpacing } =
      controls

    return (
      <div
        ref={ref}
        id="resume-preview"
        style={{
          width: 794,
          minHeight: 1123,
          height: 1123,
          padding: pageMargin,
          fontFamily: 'Georgia, serif',
          fontSize: fontSize,
          lineHeight: lineSpacing,
          backgroundColor: 'white',
          boxShadow: '0 4px 32px rgba(0,0,0,0.18)',
          overflow: 'hidden',
          flexShrink: 0,
          color: '#1a1a1a',
          boxSizing: 'border-box',
        }}
      >
        {/* Header */}
        <div>
          <div
            style={{
              fontSize: fontSize * R.name,
              fontWeight: 700,
              lineHeight: 1.15,
              color: '#1a1a1a',
              marginBottom: 2,
            }}
          >
            {parsed.name}
          </div>
          <div
            style={{
              fontSize: fontSize * R.role,
              color: '#555',
              lineHeight: lineSpacing,
            }}
          >
            {parsed.role}
          </div>
          <div
            style={{
              fontSize: fontSize * R.contact,
              color: '#999',
              lineHeight: lineSpacing,
            }}
          >
            {parsed.contact}
          </div>
        </div>

        {/* Summary separator */}
        {parsed.summary && (
          <>
            <div
              style={{
                borderTop: '1px solid #e0e0e0',
                margin: `${separatorSpacing * 0.5}px 0`,
              }}
            />
            <div
              style={{
                fontSize: fontSize * R.summary,
                lineHeight: lineSpacing,
                color: '#333',
              }}
            >
              {parsed.summary}
            </div>
          </>
        )}

        {/* Sections */}
        {parsed.sections.map((section, si) => (
          <div key={si} style={{ marginTop: sectionSpacing }}>
            <SectionBlock
              section={section}
              fontSize={fontSize}
              lineSpacing={lineSpacing}
              itemSpacing={itemSpacing}
              separatorSpacing={separatorSpacing}
            />
          </div>
        ))}
      </div>
    )
  }
)
