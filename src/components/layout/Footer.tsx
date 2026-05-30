'use client'

import { motion } from 'framer-motion'

const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/alok-bbab30400/' },
  { name: 'WhatsApp', href: 'https://wa.me/918269343300' },
  { name: 'Email', href: 'mailto:alokpanchal9696@gmail.com' },
]

export default function Footer() {
  return (
    <footer className="relative py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-display font-bold tracking-tight"
            >
              Creative Director — <span className="gradient-text">Alok Panchal</span>
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/40 mt-2"
            >
              Designing experiences that people remember.
            </motion.p>
          </div>

          <div className="flex items-center gap-6 flex-wrap">
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                whileHover={{ y: -2 }}
                className="text-sm text-white/40 hover:text-white transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-white/30">
            © {new Date().getFullYear()} Alok Panchal. All rights reserved.
          </p>
          <p className="text-white/30">Crafted with passion & precision</p>
        </div>
      </div>
    </footer>
  )
}
