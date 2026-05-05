"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { CheckCircle, Target, Heart, Lightbulb, Sparkles } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To simplify the school selection process for parents in Sriganganagar by providing comprehensive, accurate, and unbiased information about educational institutions.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Heart,
    title: "Our Commitment",
    description: "We are committed to helping every child find the perfect learning environment that nurtures their potential and prepares them for a bright future.",
    gradient: "from-rose-500 to-pink-500",
  },
  {
    icon: Lightbulb,
    title: "Our Vision",
    description: "To become the most trusted platform for educational guidance in Sriganganagar, empowering parents to make informed decisions for their children&apos;s education.",
    gradient: "from-amber-500 to-orange-500",
  },
]

const highlights = [
  "Verified information from all listed schools",
  "Regular updates on admissions and events",
  "Parent reviews and ratings",
  "Direct contact with school authorities",
  "Comparison tools for easy decision making",
  "Free consultation for parents",
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-primary tracking-widest uppercase">About Us</span>
            </motion.div>

            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-8 leading-tight text-balance">
              Your Trusted Guide to
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Education </span>
              in Sriganganagar
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed text-pretty">
              We understand that choosing the right school for your child is one of the most important 
              decisions you&apos;ll make as a parent. That&apos;s why we&apos;ve created this comprehensive platform 
              to help you explore all the educational options available in Sriganganagar.
            </p>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed text-pretty">
              Our team has carefully researched and compiled information about schools across the city, 
              ensuring you have access to accurate details about curriculum, facilities, fee structures, 
              and much more.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3 group"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-foreground group-hover:text-primary transition-colors">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Values */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.15 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="group relative"
              >
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${value.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                
                <div className="relative glass rounded-2xl p-6 border border-border/50 hover:border-primary/30 transition-all duration-500">
                  <div className="flex items-start gap-5">
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`flex-shrink-0 p-4 rounded-2xl bg-gradient-to-br ${value.gradient} shadow-lg`}
                    >
                      <value.icon className="h-6 w-6 text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Decorative Line */}
                  <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b ${value.gradient} rounded-r-full group-hover:h-3/4 transition-all duration-500`} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
