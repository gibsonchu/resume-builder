'use client'

interface EditorProps {
  content: string
  onChange: (value: string) => void
}

export function Editor({ content, onChange }: EditorProps) {
  return (
    <div className="flex flex-col h-full bg-[#1a1a1a]">
      <div className="px-4 py-2 border-b border-[#333] shrink-0">
        <span className="text-[#666] text-xs font-mono tracking-widest uppercase">
          Markdown
        </span>
      </div>
      <textarea
        className="flex-1 w-full bg-transparent text-[#d4d4d4] font-mono text-[13px] leading-relaxed resize-none outline-none p-4 placeholder-[#444]"
        value={content}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        placeholder="Write your resume in markdown..."
      />
    </div>
  )
}
