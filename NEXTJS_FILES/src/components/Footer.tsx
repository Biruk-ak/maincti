import Link from 'next/link'
import { Code } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#0f2742] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#D9A20E] rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-[#123458]" />
              </div>
              <h3 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>California Training Institute</h3>
            </div>
            <p className="text-white/70 mb-4">Digital Skills For All</p>
            <p className="text-white/60 text-sm">Your gateway to digital excellence</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-[#D9A20E]">Our Courses</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><Link href="/courses" className="hover:text-[#D9A20E] transition-colors">Digital Marketing</Link></li>
              <li><Link href="/courses" className="hover:text-[#D9A20E] transition-colors">Website Development</Link></li>
              <li><Link href="/courses" className="hover:text-[#D9A20E] transition-colors">SEO & Social Media</Link></li>
              <li><Link href="/courses" className="hover:text-[#D9A20E] transition-colors">Cyber Security & IT</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-[#D9A20E]">Programs</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><Link href="/programs" className="hover:text-[#D9A20E] transition-colors">Foundation Program</Link></li>
              <li><Link href="/programs" className="hover:text-[#D9A20E] transition-colors">Professional Program</Link></li>
              <li><Link href="/programs" className="hover:text-[#D9A20E] transition-colors">Expert Program</Link></li>
              <li><Link href="/programs" className="hover:text-[#D9A20E] transition-colors">Flexible Schedules</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-[#D9A20E]">Quick Links</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><Link href="/about" className="hover:text-[#D9A20E] transition-colors">About Us</Link></li>
              <li><Link href="/gallery" className="hover:text-[#D9A20E] transition-colors">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-[#D9A20E] transition-colors">Contact</Link></li>
              <li><Link href="/contact" className="hover:text-[#D9A20E] transition-colors">Register Now</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">© 2026 California Training Institute (CTI). All rights reserved.</p>
          <div className="flex gap-6 text-white/50 text-sm">
            <a href="#" className="hover:text-[#D9A20E] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#D9A20E] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
