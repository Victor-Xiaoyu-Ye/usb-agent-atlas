'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Home, 
  Lightbulb, 
  BookOpen, 
  Layers, 
  Target, 
  TrendingUp, 
  Shield, 
  Map,
  Rss,
  Archive,
  Menu,
  X,
  Cpu,
  ChevronRight
} from 'lucide-react'

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Thesis', href: '/thesis', icon: Lightbulb },
  { name: 'Research Atlas', href: '/research', icon: BookOpen },
  { name: 'Architecture', href: '/architecture', icon: Layers },
  { name: 'Competitors', href: '/competitors', icon: Target },
  { name: 'Venture', href: '/venture', icon: TrendingUp },
  { name: 'Security', href: '/security', icon: Shield },
  { name: 'Supply Chain', href: '/supply-chain', icon: Cpu },
  { name: 'Roadmap', href: '/roadmap', icon: Map },
  { name: 'Intelligence Feed', href: '/feed', icon: Rss },
  { name: 'Archive', href: '/archive', icon: Archive },
]

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 bg-ink-900/95 border-r border-ink-800 backdrop-blur-sm z-50">
        {/* Logo */}
        <div className="p-6 border-b border-ink-800">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-signal-500 to-signal-700 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-semibold text-ink-100 tracking-tight">USB Agent</div>
              <div className="text-xs text-ink-500 font-mono">ATLAS</div>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              const Icon = item.icon
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-signal-500/10 text-signal-400 border-l-2 border-signal-500'
                        : 'text-ink-400 hover:text-ink-100 hover:bg-ink-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span>{item.name}</span>
                    {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Status Footer */}
        <div className="p-4 border-t border-ink-800">
          <div className="flex items-center gap-2 text-xs text-ink-500">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span>Active Research</span>
          </div>
          <div className="mt-2 text-xs text-ink-600 font-mono">
            Last sync: {new Date().toLocaleDateString()}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-ink-900/95 border-b border-ink-800 backdrop-blur-sm">
        <div className="flex items-center justify-between p-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-signal-500 to-signal-700 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-ink-100">USB Agent Atlas</span>
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-ink-400 hover:text-ink-100"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-ink-800 py-4 px-4 max-h-[calc(100vh-64px)] overflow-y-auto">
            <ul className="space-y-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                const Icon = item.icon
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                        isActive
                          ? 'bg-signal-500/10 text-signal-400'
                          : 'text-ink-400 hover:text-ink-100 hover:bg-ink-800'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Mobile spacer */}
      <div className="lg:hidden h-16" />
    </>
  )
}
