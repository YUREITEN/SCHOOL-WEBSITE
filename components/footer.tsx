"use client"

import { motion } from "framer-motion"
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Heart, ArrowUpRight } from "lucide-react"
import Link from "next/link"

const footerLinks = {
  quickLinks: [
    { name: "Home", href: "#home" },
    { name: "Schools", href: "#schools" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
  categories: [
    { name: "CBSE Schools", href: "#schools" },
    { name: "RBSE Schools", href: "#schools" },
    { name: "Private Schools", href: "#schools" },
    { name: "All Schools", href: "#schools" },
  ],
  resources: [
    { name: "Admission Guide", href: "#" },
    { name: "Fee Comparison", href: "#" },
    { name: "Parent Reviews", href: "#" },
    { name: "School Events", href: "#" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook", gradient: "from-blue-600 to-blue-500" },
  { icon: Twitter, href: "#", label: "Twitter", gradient: "from-sky-500 to-cyan-500" },
  { icon: Instagram, href: "#", label: "Instagram", gradient: "from-pink-500 to-rose-500" },
  { icon: Linkedin, href: "#", label: "LinkedIn", gradient: "from-blue-700 to-blue-600" },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <Link href="#home" className="flex items-center gap-3 mb-6 group">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="p-2.5 bg-gradient-to-br from-primary to-accent rounded-xl shadow-lg shadow-primary/20"
              >
                <GraduationCap className="h-6 w-6 text-white" />
              </motion.div>
              <div>
                <span className="font-bold text-xl text-foreground">SGNR Schools</span>
                <span className="block text-[10px] text-muted-foreground tracking-widest uppercase">Sriganganagar</span>
              </div>
            </Link>
            <p className="text-muted-foreground mb-8 max-w-sm leading-relaxed">
              Your trusted platform for discovering the best schools in Sriganganagar. 
              We help parents make informed decisions for their children&apos;s education.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-3 rounded-xl bg-gradient-to-br ${social.gradient} shadow-lg transition-shadow hover:shadow-xl`}
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5 text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-bold text-foreground mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-4">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    {link.name}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-bold text-foreground mb-6 text-lg">Categories</h3>
            <ul className="space-y-4">
              {footerLinks.categories.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    {link.name}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-bold text-foreground mb-6 text-lg">Resources</h3>
            <ul className="space-y-4">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    {link.name}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-border/50"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              &copy; {new Date().getFullYear()} SGNR Schools. All rights reserved.
            </p>
            <motion.p 
              className="text-muted-foreground text-sm flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              Made with 
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="h-4 w-4 text-red-500 fill-red-500" />
              </motion.span>
              for Sriganganagar
            </motion.p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
