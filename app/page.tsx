'use client'

import { useState, useMemo, useRef, useCallback } from 'react'
import { Editor } from '@/app/components/Editor'
import { Preview } from '@/app/components/Preview'
import { Controls } from '@/app/components/Controls'
import { useAutoFit, type ResumeControls } from '@/app/hooks/useAutoFit'
import { parseMarkdown } from '@/app/lib/parseMarkdown'
import { defaultResume, getShuffledResume } from '@/app/lib/sampleResume'

const DEFAULT_CONTROLS: ResumeControls = {
  autoFit: true,
  maxFontSize: 14,
  fontScale: 87.5,
  lineSpacing: 1.18,
  pageMargin: 40,
  sectionSpacing: 18,
  itemSpacing: 10,
  separatorSpacing: 16,
}

export default function Home() {
  const [content, setContent] = useState(defaultResume)
  const [controls, setControls] = useState<ResumeControls>(DEFAULT_CONTROLS)
  const previewRef = useRef<HTMLDivElement>(null)

  const parsed = useMemo(() => parseMarkdown(content), [content])
  const fitResult = useAutoFit(parsed, controls)

  const handleShuffle = useCallback(() => {
    setContent(getShuffledResume())
  }, [])

  const handleExport = useCallback(() => {
    window.print()
  }, [])

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left: Markdown Editor (~30%) */}
      <div
        className="no-print flex flex-col overflow-hidden border-r border-[#2a2a2a]"
        style={{ width: '30%', minWidth: 280 }}
      >
        <Editor content={content} onChange={setContent} />
      </div>

      {/* Center: A4 Preview (~45%) */}
      <div
        className="flex-1 flex items-start justify-center overflow-auto bg-[#1e1e1e] py-8"
        style={{ minWidth: 0 }}
      >
        <Preview
          ref={previewRef}
          content={content}
          fitResult={fitResult}
          controls={controls}
        />
      </div>

      {/* Right: Controls (~25%) */}
      <div
        className="no-print flex flex-col overflow-hidden border-l border-[#2a2a2a]"
        style={{ width: '25%', minWidth: 260 }}
      >
        <Controls
          controls={controls}
          onChange={setControls}
          fitResult={fitResult}
          onShuffle={handleShuffle}
          onExport={handleExport}
        />
      </div>
    </div>
  )
}
