'use client'

import type { ResumeControls } from '@/app/hooks/useAutoFit'
import type { FitResult } from '@/app/hooks/useAutoFit'

interface ControlsProps {
  controls: ResumeControls
  onChange: (controls: ResumeControls) => void
  fitResult: FitResult
  onShuffle: () => void
  onExport: () => void
}

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  displayValue: string
  onChange: (v: number) => void
  disabled?: boolean
  tooltip?: string
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  displayValue,
  onChange,
  disabled,
  tooltip,
}: SliderProps) {
  return (
    <div className={`flex flex-col gap-1 ${disabled ? 'opacity-40' : ''}`}>
      <div className="flex justify-between items-center">
        <span className="text-[11px] font-semibold tracking-wide text-[#888] uppercase flex items-center gap-1">
          {label}
          {tooltip && (
            <span
              title={tooltip}
              className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#333] text-[9px] text-[#999] cursor-help"
            >
              i
            </span>
          )}
        </span>
        <span className="text-[12px] text-white font-mono">{displayValue}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 appearance-none rounded-full bg-[#333] accent-white cursor-pointer disabled:cursor-not-allowed"
      />
    </div>
  )
}

export function Controls({
  controls,
  onChange,
  fitResult,
  onShuffle,
  onExport,
}: ControlsProps) {
  const set = (key: keyof ResumeControls) => (v: number | boolean) =>
    onChange({ ...controls, [key]: v })

  const usedPx = fitResult.contentHeight
  const totalPx = fitResult.pageHeight
  const pct = Math.min(100, (usedPx / totalPx) * 100)
  const fits = fitResult.fits

  return (
    <div className="flex flex-col h-full bg-[#111] text-white overflow-y-auto">
      <div className="p-5 flex flex-col gap-5">
        {/* Title */}
        <div>
          <h1 className="text-[22px] font-bold leading-tight mb-1">
            Always Fit Resume
          </h1>
          <p className="text-[13px] text-[#aaa] leading-snug">
            A resume builder using{' '}
            <span className="underline decoration-dotted">canvas</span> for
            instant, DOM-free text measurement. Write markdown on the left. The
            preview auto-scales{' '}
            <strong className="text-white">font size</strong> and{' '}
            <strong className="text-white">line spacing</strong> to fit
            everything on one A4 page.
          </p>
        </div>

        {/* Shuffle */}
        <button
          onClick={onShuffle}
          className="w-full py-2.5 rounded-lg bg-[#222] hover:bg-[#2a2a2a] border border-[#333] text-[13px] font-semibold transition-colors"
        >
          Shuffle Resume
        </button>

        {/* AUTO-FIT toggle */}
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold tracking-wide text-[#888] uppercase">
            Auto-Fit
          </span>
          <button
            onClick={() => set('autoFit')(!controls.autoFit)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              controls.autoFit ? 'bg-green-500' : 'bg-[#333]'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                controls.autoFit ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="h-px bg-[#222]" />

        {/* Sliders */}
        <div className="flex flex-col gap-4">
          <Slider
            label="Max Font Size"
            value={controls.maxFontSize}
            min={8}
            max={20}
            step={0.5}
            displayValue={`${controls.maxFontSize}px`}
            onChange={set('maxFontSize') as (v: number) => void}
          />

          <Slider
            label="Font Scale"
            value={controls.autoFit ? fitResult.fontScale : controls.fontScale}
            min={50}
            max={120}
            step={0.5}
            displayValue={`${(controls.autoFit ? fitResult.fontScale : controls.fontScale).toFixed(1)}%`}
            onChange={set('fontScale') as (v: number) => void}
            disabled={controls.autoFit}
          />

          <Slider
            label="Line Spacing"
            value={controls.autoFit ? fitResult.lineSpacing : controls.lineSpacing}
            min={1.0}
            max={2.0}
            step={0.01}
            displayValue={`${(controls.autoFit ? fitResult.lineSpacing : controls.lineSpacing).toFixed(2)}x`}
            onChange={set('lineSpacing') as (v: number) => void}
            disabled={controls.autoFit}
          />

          <Slider
            label="Page Margin"
            value={controls.pageMargin}
            min={20}
            max={80}
            step={1}
            displayValue={`${controls.pageMargin}px`}
            onChange={set('pageMargin') as (v: number) => void}
          />

          <Slider
            label="Section Spacing"
            value={controls.sectionSpacing}
            min={0}
            max={40}
            step={1}
            displayValue={`${controls.sectionSpacing}px`}
            onChange={set('sectionSpacing') as (v: number) => void}
            tooltip="Space before each section header"
          />

          <Slider
            label="Item Spacing"
            value={controls.itemSpacing}
            min={0}
            max={20}
            step={1}
            displayValue={`${controls.itemSpacing}px`}
            onChange={set('itemSpacing') as (v: number) => void}
            tooltip="Space between jobs/entries within a section"
          />

          <Slider
            label="Separator Spacing"
            value={controls.separatorSpacing}
            min={0}
            max={30}
            step={1}
            displayValue={`${controls.separatorSpacing}px`}
            onChange={set('separatorSpacing') as (v: number) => void}
            tooltip="Space around section separator lines"
          />
        </div>

        <div className="h-px bg-[#222]" />

        {/* Page Fit indicator */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-[11px] font-semibold tracking-wide text-[#888] uppercase">
              Page Fit
            </span>
            <span
              className={`text-[11px] font-mono ${fits ? 'text-green-400' : 'text-red-400'}`}
            >
              {fits ? 'Fits on 1 page' : 'Overflows'}
            </span>
          </div>
          <div className="w-full h-2 bg-[#222] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                fits ? 'bg-green-500' : 'bg-red-500'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[11px] font-mono text-[#555]">
              {usedPx}/{totalPx}px · {fitResult.renderTime}ms
            </span>
            <span className="text-[11px] font-mono text-[#555]">
              {pct.toFixed(0)}%
            </span>
          </div>
        </div>

        {/* Export */}
        <button
          onClick={onExport}
          className="w-full py-3 rounded-lg bg-white text-black text-[14px] font-semibold hover:bg-[#f0f0f0] transition-colors"
        >
          Export as PDF
        </button>
      </div>
    </div>
  )
}
