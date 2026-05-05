"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Trophy, BookMarked, Building, Users, Star } from "lucide-react"

const features = [
  {
    icon: GraduationCap,
    title: "CBSE Affiliated Schools",
    description: "Explore top CBSE schools with excellent academic records and modern teaching methodologies.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: BookMarked,
    title: "RBSE Affiliated Schools",
    description: "Find the best Rajasthan Board schools known for quality education and strong foundations.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Building,
    title: "Private Institutions",
    description: "Premium private schools offering world-class facilities and holistic development programs.",
    gradient: "from-primary to-accent",
  },
  {
    icon: Trophy,
    title: "Award-Winning Schools",
    description: "Schools recognized for excellence in academics, sports, and extracurricular activities.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Users,
    title: "Experienced Faculty",
    description: "Institutions with highly qualified and experienced teaching staff dedicated to student success.",
    gradient: "from-rose-500 to-pink-500",
  },
  {
    icon: Star,
    title: "Top-Rated Schools",
    description: "Schools with highest ratings from parents and students for overall educational experience.",
    gradient: "from-violet-500 to-purple-500",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="features" className="relative py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-primary tracking-widest uppercase mb-4"
          >
            Why Choose Us
          </motion.span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
            Educational
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Excellence</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            We have curated a comprehensive collection of the finest educational institutions 
            in Sriganganagar, catering to diverse learning needs and preferences.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative"
            >
              {/* Glow Effect on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              
              <div className="relative glass rounded-2xl p-8 border border-border/50 hover:border-primary/30 transition-all duration-500 h-full">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-4 mb-6 shadow-lg`}
                >
                  <feature.icon className="h-full w-full text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative Line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
