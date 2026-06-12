import React, { useMemo, useState } from 'react'
import {
  ArrowLeft,
  Box,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Hand,
  Image,
  Menu,
  Minus,
  MoreHorizontal,
  MousePointer2,
  Palette,
  PenLine,
  Plus,
  Printer,
  Redo2,
  Share2,
  Sparkles,
  Star,
  Undo2,
  Upload,
  ZoomIn
} from 'lucide-react'

const suggestions = [
  'Design batch printing interface',
  'Add more printer configuration options',
  'Refine thermal label contrast'
]

const designNotes = [
  {
    title: 'Task-Focused Layout',
    text: 'Printer settings-including device selection, label sizing, and a quantity stepper-are grouped into a clean list for quick adjustment.'
  },
  {
    title: 'Primary Interaction',
    text: "The 'Print' action is placed in the primary thumb zone at the bottom, accompanied by a 'Save as PDF' option for digital record-keeping."
  }
]

const qrCells = Array.from({ length: 25 }, (_, index) => index)

function IconButton({ children, label, active = false, disabled = false }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      title={label}
      className={`grid h-9 w-9 place-items-center rounded-full border transition ${
        active
          ? 'border-ios-ink bg-ios-ink text-white shadow-soft'
          : 'border-black/10 bg-white/70 text-ios-ink hover:bg-white'
      } ${disabled ? 'cursor-not-allowed opacity-35' : ''}`}
    >
      {children}
    </button>
  )
}

function TopBar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-30 flex h-16 items-center justify-between px-5 md:px-7">
      <div className="flex items-center gap-3">
        <button className="grid h-10 w-12 place-items-center rounded-full border border-black/10 bg-white/70 shadow-sm backdrop-blur-xl">
          <Menu size={20} />
        </button>
        <div className="max-w-[150px] truncate text-sm font-semibold tracking-normal text-ios-ink sm:max-w-none">
          Smart Project Title Generator
        </div>
      </div>
      <div className="flex items-center gap-2">
        <IconButton label="状态">
          <Sparkles size={17} />
        </IconButton>
        <IconButton label="预览" disabled>
          <ZoomIn size={16} />
        </IconButton>
        <button className="flex h-10 items-center gap-2 rounded-full border border-black/10 bg-white/75 px-3 text-sm font-semibold shadow-sm backdrop-blur-xl sm:px-4">
          <Download size={17} />
          <span className="hidden sm:inline">导出</span>
        </button>
        <button className="flex h-10 items-center gap-2 rounded-full border border-black/10 bg-white/75 px-3 text-sm font-semibold shadow-sm backdrop-blur-xl sm:px-4">
          <Share2 size={17} />
          <span className="hidden sm:inline">共享</span>
        </button>
        <button className="grid h-10 w-10 place-items-center rounded-full bg-[conic-gradient(from_120deg,#ff9500,#007aff,#34c759,#af52de,#ff3b30,#ff9500)] p-1 shadow-soft">
          <span className="grid h-full w-full place-items-center rounded-full bg-ios-ink text-[10px] font-bold text-white">HS</span>
        </button>
      </div>
    </header>
  )
}

function SidePanel() {
  return (
    <aside className="desktop-side-panel fixed bottom-20 left-4 top-20 z-10 w-[280px] rounded-2xl border border-black/10 bg-[#e9e9ee]/90 p-4 shadow-soft backdrop-blur-xl">
      <div className="mb-7 h-4 w-9 rounded-full bg-black">
        <div className="flex h-full items-center justify-center gap-1">
          <span className="h-1 w-1 rounded-full bg-white" />
          <span className="h-1 w-1 rounded-full bg-white" />
        </div>
      </div>
      <button className="mb-4 flex w-full items-center justify-between rounded-2xl border border-black/10 bg-white/45 px-3 py-3 text-left text-sm text-ios-gray">
        <span className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[conic-gradient(#ff9500,#007aff,#34c759,#ff3b30,#ff9500)] text-[8px] text-white">●</span>
          设计标签打印预览界面
        </span>
        <span className="flex items-center gap-2">
          <Copy size={14} />
          <ChevronDown size={15} />
        </span>
      </button>
      <div className="space-y-4 text-[15px] leading-6 text-ios-ink">
        {designNotes.map((note) => (
          <p key={note.title}>
            <span className="mr-1 text-lg leading-none">•</span>
            <strong>{note.title}:</strong> {note.text}
          </p>
        ))}
        <p>
          This addition completes the operational loop of your inventory system. Would you like to refine the printer
          settings or perhaps design a <strong>"Batch Printing"</strong> interface for multiple items?
        </p>
      </div>
    </aside>
  )
}

function Toolbar() {
  const tools = [
    [MousePointer2, '选择', false],
    [Box, '框选', false],
    [PenLine, '绘制', false],
    [Hand, '平移', true],
    [Image, '图片', false],
    [Palette, '颜色', false],
    [Star, '收藏', false]
  ]

  return (
    <div className="floating-tools fixed right-4 top-[190px] z-20 flex flex-col gap-2 rounded-full border border-black/10 bg-white/70 p-2 shadow-soft backdrop-blur-xl">
      {tools.map(([Icon, label, active]) => (
        <IconButton key={label} label={label} active={active}>
          <Icon size={18} />
        </IconButton>
      ))}
    </div>
  )
}

function LabelCard() {
  return (
    <section className="mx-auto w-[172px] rounded-sm bg-white px-3 py-3 shadow-[0_12px_24px_rgba(28,28,30,0.08)]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-[13px] font-extrabold leading-[15px] tracking-normal text-black">iPhone 15 Pro Back Shell</h2>
          <p className="mt-1 text-[6px] font-semibold uppercase tracking-[0.08em] text-neutral-500">SHE-IP15P-NAT</p>
          <p className="mt-1 text-[6px] text-neutral-500">Color: Natural Titanium</p>
        </div>
        <div className="h-11 w-11 shrink-0 rounded bg-white p-1 ring-1 ring-black/10">
          <div className="qr-grid h-full w-full">
            {qrCells.map((cell) => (
              <span key={cell} />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between border-t border-dashed border-neutral-300 pt-2">
        <strong className="text-[18px] leading-none tracking-normal text-black">¥7999.00</strong>
        <span className="text-[5px] text-neutral-400">2026-06-12</span>
      </div>
    </section>
  )
}

function SettingRow({ icon, label, value, children }) {
  return (
    <div className="flex min-h-[42px] items-center gap-3 border-b border-black/5 px-3 last:border-b-0">
      <span className="grid h-7 w-7 place-items-center rounded-lg bg-ios-grouped text-ios-blue">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[11px] font-semibold text-ios-ink">{label}</p>
        {value ? <p className="truncate text-[9px] text-ios-gray">{value}</p> : null}
      </div>
      {children || <ChevronRight size={15} className="text-ios-gray" />}
    </div>
  )
}

function PhonePreview() {
  const [quantity, setQuantity] = useState(1)
  const [size, setSize] = useState('40mm x 30mm')

  const stepQuantity = (delta) => {
    setQuantity((current) => Math.max(1, current + delta))
  }

  return (
    <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-[520px] flex-col items-center justify-center px-4 pb-28 pt-24">
      <div className="mb-2 flex w-[205px] items-center gap-2 text-xs font-medium text-ios-gray">
        <FileText size={14} />
        标签打印预览 (V1)
      </div>
      <div className="phone-shell w-[205px] overflow-hidden rounded-[2px] border border-black/5 shadow-float">
        <div className="flex h-11 items-center justify-between px-3 text-[8px] font-semibold text-ios-blue">
          <ArrowLeft size={13} />
          <span className="text-ios-ink">Print Preview</span>
          <MoreHorizontal size={13} />
        </div>
        <div className="px-3 pb-5">
          <LabelCard />
          <p className="mt-3 text-center text-[7px] text-ios-gray">ⓘ Thermal preview (40mm x 30mm)</p>
          <section className="mt-4 overflow-hidden rounded-lg bg-white shadow-[0_10px_26px_rgba(28,28,30,0.07)]">
            <div className="px-3 pt-2 text-[7px] font-bold uppercase tracking-[0.12em] text-ios-gray">Printer Settings</div>
            <SettingRow icon={<Printer size={14} />} label="Printer" value="Zebra ZD410" />
            <SettingRow icon={<FileText size={14} />} label="Label Size">
              <select
                value={size}
                onChange={(event) => setSize(event.target.value)}
                className="rounded-md bg-transparent px-1 py-1 text-[10px] text-ios-gray outline-none"
              >
                <option>40mm x 30mm</option>
                <option>50mm x 30mm</option>
                <option>60mm x 40mm</option>
              </select>
              <ChevronRight size={15} className="text-ios-gray" />
            </SettingRow>
            <SettingRow icon={<Box size={14} />} label="Qty">
              <div className="flex h-7 shrink-0 items-center overflow-hidden rounded-md bg-ios-grouped text-[11px] font-semibold">
                <button className="grid h-7 w-7 place-items-center text-ios-gray" onClick={() => stepQuantity(-1)}>
                  <Minus size={12} />
                </button>
                <span className="grid h-7 w-8 place-items-center border-x border-black/5">{quantity}</span>
                <button className="grid h-7 w-7 place-items-center text-ios-blue" onClick={() => stepQuantity(1)}>
                  <Plus size={12} />
                </button>
              </div>
            </SettingRow>
          </section>
          <button className="mt-5 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-ios-blue text-[11px] font-bold text-white shadow-[0_10px_22px_rgba(0,122,255,0.24)] active:scale-[0.99]">
            <Printer size={13} />
            Print Label
          </button>
          <button className="mx-auto mt-3 flex items-center gap-1 text-[10px] font-semibold text-ios-blue">
            <FileText size={12} />
            Save as PDF
          </button>
        </div>
      </div>
    </main>
  )
}

function PromptBar() {
  return (
    <div className="fixed bottom-3 left-1/2 z-30 w-[min(582px,calc(100vw-24px))] -translate-x-1/2">
      <div className="mb-2 flex gap-2 overflow-hidden">
        {suggestions.map((suggestion, index) => (
          <button
            key={suggestion}
            className="min-w-0 shrink rounded-full border border-[#bbb7ee] bg-white/80 px-4 py-2 text-sm shadow-sm backdrop-blur-xl"
          >
            <span className="block max-w-[250px] truncate">
              {suggestion}
              {index === 0 ? '  1' : ''}
            </span>
          </button>
        ))}
      </div>
      <div className="glass flex min-h-[86px] items-center rounded-[22px] border border-black/10 px-4 shadow-float">
        <div className="flex-1 text-sm text-ios-gray">
          <p className="mb-4">您想更改或创建什么内容?</p>
          <div className="flex items-center gap-5 text-ios-ink">
            <Plus size={20} />
            <span className="text-lg">/</span>
          </div>
        </div>
        <div className="flex items-center gap-3 text-ios-ink">
          <Upload size={17} />
          <Palette size={17} />
          <button className="rounded-full bg-black/5 px-3 py-2 text-sm font-semibold">3.1 Pro</button>
          <Sparkles size={18} />
          <button className="grid h-9 w-9 place-items-center rounded-full bg-black/5 text-ios-gray">
            <ArrowLeft size={16} className="rotate-90" />
          </button>
        </div>
      </div>
    </div>
  )
}

function BottomControls() {
  return (
    <div className="fixed bottom-4 right-5 z-30 hidden items-center gap-3 md:flex">
      <div className="flex rounded-full border border-black/10 bg-white/75 p-1 shadow-sm backdrop-blur-xl">
        <IconButton label="撤销" disabled>
          <Undo2 size={16} />
        </IconButton>
        <IconButton label="重做" disabled>
          <Redo2 size={16} />
        </IconButton>
      </div>
      <button className="h-10 rounded-full border border-black/10 bg-white/75 px-4 text-sm font-semibold shadow-sm backdrop-blur-xl">54%</button>
      <IconButton label="帮助">?</IconButton>
    </div>
  )
}

export default function App() {
  const year = useMemo(() => new Date().getFullYear(), [])

  return (
    <div className="canvas-grid min-h-screen overflow-hidden font-sans text-ios-ink">
      <TopBar />
      <SidePanel />
      <PhonePreview />
      <Toolbar />
      <PromptBar />
      <BottomControls />
      <div className="fixed bottom-4 left-4 z-30 hidden rounded-full border border-black/10 bg-white/75 px-4 py-3 text-xs font-medium shadow-sm backdrop-blur-xl md:block">
        Inventory label workflow · {year}
      </div>
    </div>
  )
}
