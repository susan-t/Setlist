import Link from "next/link"
import { Music } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="w-full border-t py-6 md:py-0">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4 md:h-24">
        <div className="flex items-center gap-2">
          <Music className="h-5 w-5" />
          <span className="font-bold">SETLIST</span>
        </div>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="/about" className="text-xs sm:text-sm text-muted-foreground hover:underline underline-offset-4">
            About
          </Link>
          <Link href="/terms" className="text-xs sm:text-sm text-muted-foreground hover:underline underline-offset-4">
            Terms
          </Link>
          <Link href="/privacy" className="text-xs sm:text-sm text-muted-foreground hover:underline underline-offset-4">
            Privacy
          </Link>
          <Link href="/contact" className="text-xs sm:text-sm text-muted-foreground hover:underline underline-offset-4">
            Contact
          </Link>
        </nav>
        <div className="text-xs sm:text-sm text-muted-foreground">© 2023 SETLIST. All rights reserved.</div>
      </div>
    </footer>
  )
}
