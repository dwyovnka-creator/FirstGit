'use client'

import { useState } from 'react'
import { Menu, Search, X } from 'lucide-react'

const links = [
  ['Beranda', '#beranda'],
  ['Berita', '#berita'],
  ['Dokumentasi', '#galeri'],
  ['Tentang', '#tentang'],
  ['Kontak', '#kontak'],
]

export function PressaHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#beranda" className="group flex items-center gap-3" aria-label="YOUTUBE MA Nurul Jadid, kembali ke beranda">
          <span className="flex size-10 items-center justify-center border border-primary font-serif text-xl font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">Y</span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl font-bold tracking-[0.14em]">YOUTUBE</span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Pers MA Nurul Jadid</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigasi utama">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">{label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button className="flex size-10 items-center justify-center text-muted-foreground transition-colors hover:text-primary" aria-label="Cari berita YOUTUBE">
            <Search className="size-5" />
          </button>
          <a href="#kontak" className="hidden border border-primary px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex">Kirim Informasi</a>
          <button onClick={() => setOpen(!open)} className="flex size-10 items-center justify-center text-foreground lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Tutup menu' : 'Buka menu'}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" className="border-t border-border bg-card px-5 py-6 lg:hidden" aria-label="Navigasi seluler">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-border py-4 font-serif text-2xl hover:text-primary">{label}</a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
