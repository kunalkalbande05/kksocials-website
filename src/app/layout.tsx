import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'
import { Analytics } from '@vercel/analytics/next'
import MobileMenu from '@/components/MobileMenu'
import AnimatedBackground from '@/components/AnimatedBackground'
import Logo from '@/components/Logo'
import DarkModeToggle from '@/components/DarkModeToggle'

export const metadata: Metadata = {
  title: 'KK Socials | Social Media Agency',
  description: '"KK Socials delivers premium social media strategy, content, and growth systems for ambitious brands and creators.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon.png" />
        <link rel="mask-icon" href="/favicon.png" color="#00FFF0" />
        {/* Meta tags for performance */}
        <meta name="theme-color" content="#000000" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="google-site-verification" content="aAOQGLxuy1MM2SuRKzrOqdCmIV7E8p232CY-EXcna24" />
      </head>
      
      <body className="transition-colors duration-300" style={{ backgroundColor: 'var(--background)' }}>
        {/* Premium Animated Background */}
        <AnimatedBackground />
        
            {/* Premium Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 py-4 bg-black/30 backdrop-blur-lg border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                {/* Logo on Left */}
                <Logo size="large" showText={true} bgPadding="tight" />
                
                {/* Desktop Navigation - Moved to Right */}
                <div className="hidden md:flex items-center space-x-8 ml-auto mr-8">
                    <Link href="/" className="text-sm font-medium text-gray-400 hover:text-primary transition-colors hover-lift">
                    HOME
                    </Link>
                    <Link href="/services" className="text-sm font-medium text-gray-400 hover:text-primary transition-colors hover-lift">
                    SERVICES
                    </Link>
                    <Link href="/about" className="text-sm font-medium text-gray-400 hover:text-primary transition-colors hover-lift">
                    ABOUT
                    </Link>
                    <Link href="/careers" className="text-sm font-medium text-gray-400 hover:text-primary transition-colors hover-lift">
                    CAREERS
                    </Link>
                    <Link href="/contact" className="text-sm font-medium text-gray-400 hover:text-primary transition-colors hover-lift">
                    CONTACT
                    </Link>
                </div>
                <div>
                    {/* Mobile Menu */}
                    <MobileMenu />
                </div>
                </div>
            </div>
            </nav>
        
        {/* Main Content with text protection */}
        <main className="pt-20 relative z-20">
          <div className="min-h-screen">
            {children}
          </div>
        </main>
        
        {/* Vercel Web Analytics */}
        <Analytics />
        
        {/* Premium Footer */}
        <footer className="border-t border-white/5 py-12 px-4 bg-navy/30 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <Logo size="large" showText={true} bgPadding="tight" />
                <p className="text-gray-400 text-sm mt-4">
                  Helping brands and creators grow with purpose.
                </p>
              </div>
              
              <div className="md:col-span-2">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="font-semibold mb-4 text-[#00FFF0]">QUICK LINKS</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li><Link href="/home" className="hover:text-[#00FFF0] transition-colors">Home</Link></li>
                      <li><Link href="/about" className="hover:text-[#00FFF0] transition-colors">About</Link></li>
                      <li><Link href="/services" className="hover:text-[#00FFF0] transition-colors">Services</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-4 text-[#CCFF00]">MORE</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li><Link href="/careers" className="hover:text-[#CCFF00] transition-colors">Careers</Link></li>
                      <li><Link href="/contact" className="hover:text-[#CCFF00] transition-colors">Contact</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-4 text-[#A55CFF]">CONNECT</h4>
                    <div className="flex space-x-4">
                      <a href="https://instagram.com/kksocials" className="text-gray-400 hover:text-[#A55CFF] transition-colors text-sm">
                        Instagram
                      </a>
                      <a href="https://www.linkedin.com/company/kksocials/" className="text-gray-400 hover:text-[#A55CFF] transition-colors text-sm">
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-white/5 pt-8 text-center text-gray-400 text-sm">
              <p suppressHydrationWarning>
                © {new Date().getFullYear()} KK Socials. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
