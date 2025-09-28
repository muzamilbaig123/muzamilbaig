"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export default function Navbar() {
  const links = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border",
        // translucent background with blur for futuristic feel
        "bg-background/70 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60",
      )}
      aria-label="Main navigation"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        {/* Brand */}
        <Link href="#home" className="group inline-flex items-center gap-2" aria-label="Navigate to home">
          <span className="text-lg font-semibold tracking-tight">Muzamil Baig</span>
          <span className="sr-only">Logo</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn("text-sm text-muted-foreground transition-colors", "hover:text-foreground")}
            >
              {l.label}
            </Link>
          ))}
          <Link href="#contact" aria-label="Jump to contact section">
            <Button className="rounded-full" size="sm">
              Contact
            </Button>
          </Link>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                {/* simple hamburger icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="text-left">Menu</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-4">
                {links.map((l) => (
                  <Link key={l.href} href={l.href} className="text-foreground">
                    {l.label}
                  </Link>
                ))}
                <Link href="#contact">
                  <Button className="mt-2 w-full rounded-full">Contact</Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
