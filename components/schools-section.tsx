"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Users, ArrowUpRight, Sparkles } from "lucide-react"
import Image from "next/image"

type SchoolCategory = "cbse" | "rbse" | "private"

const schoolsData: Record<SchoolCategory, Array<{
  id: number
  name: string
  location: string
  rating: number
  students: string
  image: string
  badge: string
  description: string
  color: string
}>> = {
  cbse: [
    {
      id: 1,
      name: "Nosegy Public School",
      location: "Sriganganagar, Rajasthan",
      rating: 4.8,
      students: "2000+",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
      badge: "Top Rated",
      description: "Premier CBSE school known for academic excellence and holistic development.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      name: "Kendriya Vidyalaya",
      location: "Sriganganagar, Rajasthan",
      rating: 4.7,
      students: "1500+",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop",
      badge: "Government",
      description: "Central school with excellent infrastructure and experienced faculty.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      id: 3,
      name: "Good Shepherd Public School",
      location: "Sriganganagar, Rajasthan",
      rating: 4.6,
      students: "1800+",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop",
      badge: "Popular",
      description: "Well-established school with strong emphasis on values and academics.",
      color: "from-violet-500 to-purple-500",
    },
    {
      id: 4,
      name: "Army Public School",
      location: "Sriganganagar, Rajasthan",
      rating: 4.5,
      students: "1200+",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop",
      badge: "Discipline",
      description: "Known for discipline, sports excellence, and quality education.",
      color: "from-amber-500 to-orange-500",
    },
    {
      id: 5,
      name: "Spangle Public School",
      location: "Sriganganagar, Rajasthan",
      rating: 4.7,
      students: "1400+",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&h=400&fit=crop",
      badge: "Girls School",
      description: "Prestigious convent school for girls with excellent academic track record.",
      color: "from-rose-500 to-pink-500",
    },
    {
      id: 6,
      name: "Sacred Heart Convent School",
      location: "Sriganganagar, Rajasthan",
      rating: 4.4,
      students: "1000+",
      image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=600&h=400&fit=crop",
      badge: "Modern",
      description: "Contemporary education with focus on technology and innovation.",
      color: "from-sky-500 to-blue-500",
    },
  ],
  rbse: [
    {
      id: 7,
      name: "Government Senior Secondary",
      location: "Sriganganagar, Rajasthan",
      rating: 4.3,
      students: "2500+",
      image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=600&h=400&fit=crop",
      badge: "Government",
      description: "Largest government school with experienced teachers and rich history.",
      color: "from-emerald-500 to-green-500",
    },
    {
      id: 8,
      name: "Adarsh Vidya Mandir",
      location: "Sriganganagar, Rajasthan",
      rating: 4.5,
      students: "1600+",
      image: "https://images.unsplash.com/photo-1596496050827-8299e0220de1?w=600&h=400&fit=crop",
      badge: "Trusted",
      description: "Traditional school with modern teaching methods and cultural values.",
      color: "from-amber-500 to-yellow-500",
    },
    {
      id: 9,
      name: "Sarvodaya Vidyalaya",
      location: "Sriganganagar, Rajasthan",
      rating: 4.4,
      students: "1300+",
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop",
      badge: "Affordable",
      description: "Quality education at affordable fees with focus on overall development.",
      color: "from-teal-500 to-cyan-500",
    },
    {
      id: 10,
      name: "Tagore Public School",
      location: "Sriganganagar, Rajasthan",
      rating: 4.2,
      students: "900+",
      image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&h=400&fit=crop",
      badge: "Arts Focus",
      description: "Known for promoting arts, music, and creative expression alongside academics.",
      color: "from-purple-500 to-violet-500",
    },
    {
      id: 11,
      name: "Shanti Niketan",
      location: "Sriganganagar, Rajasthan",
      rating: 4.3,
      students: "800+",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&h=400&fit=crop",
      badge: "Peaceful",
      description: "Serene campus focused on holistic education and mental well-being.",
      color: "from-sky-500 to-indigo-500",
    },
    {
      id: 12,
      name: "Navjeevan Vidyapeeth",
      location: "Sriganganagar, Rajasthan",
      rating: 4.1,
      students: "750+",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop",
      badge: "Growing",
      description: "Rapidly growing institution with modern facilities and dedicated staff.",
      color: "from-rose-500 to-red-500",
    },
  ],
  private: [
    {
      id: 13,
      name: "Aatm Vallabh Jain P.G. College ",
      location: "Sriganganagar, Rajasthan",
      rating: 4.9,
      students: "800+",
      image: "https://images.unsplash.com/photo-1568667256549-094345857637?w=600&h=400&fit=crop",
      badge: "Premium",
      description: "International standard education with global curriculum and exposure.",
      color: "from-primary to-accent",
    },
    {
      id: 14,
      name: " SGN Khalsa PG College",
      location: "Sriganganagar, Rajasthan",
      rating: 4.8,
      students: "600+",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&h=400&fit=crop",
      badge: "Elite",
      description: "Premium institution offering British-style education and world-class facilities.",
      color: "from-violet-500 to-purple-500",
    },
    {
      id: 15,
      name: "Dr SS Tantia Medical College Hospital and Research Centre",
      location: "Sriganganagar, Rajasthan",
      rating: 4.7,
      students: "500+",
      image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=600&h=400&fit=crop",
      badge: "Excellence",
      description: "Focused on excellence with small class sizes and personalized attention.",
      color: "from-amber-500 to-orange-500",
    },
    {
      id: 16,
      name: "Government Law College",
      location: "Sriganganagar, Rajasthan",
      rating: 4.6,
      students: "700+",
      image: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=600&h=400&fit=crop",
      badge: "Innovative",
      description: "Tech-forward school with emphasis on STEM education and innovation.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      id: 17,
      name: "Government Medical College",
      location: "Sriganganagar, Rajasthan",
      rating: 4.5,
      students: "450+",
      image: "https://images.unsplash.com/photo-1590579491624-f98f36d4c763?w=600&h=400&fit=crop",
      badge: "Heritage",
      description: "Blend of traditional values with modern education in a heritage campus.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      id: 18,
      name: "Seth G L Bihani S D College Of Technical Education",
      location: "Sriganganagar, Rajasthan",
      rating: 4.4,
      students: "650+",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&h=400&fit=crop",
      badge: "New Gen",
      description: "New-age school preparing students for global challenges and opportunities.",
      color: "from-rose-500 to-pink-500",
    },
  ],
}

export function SchoolsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeTab, setActiveTab] = useState<SchoolCategory>("cbse")

  return (
    <section id="schools" className="relative py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[200px] -translate-x-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-primary tracking-widest uppercase">Featured Schools</span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
            Schools
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Collection</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Browse through our curated collection of the best schools in Sriganganagar. 
            From CBSE to RBSE affiliated institutions, find the perfect school for your child&apos;s 
            educational journey.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as SchoolCategory)}
            className="w-full"
          >
            <div className="flex justify-center mb-12">
              <TabsList className="glass p-1.5 rounded-2xl border border-border/50">
                <TabsTrigger 
                  value="cbse" 
                  className="px-6 py-3 rounded-xl text-sm sm:text-base font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white transition-all"
                >
                  CBSE Schools
                </TabsTrigger>
                <TabsTrigger 
                  value="rbse" 
                  className="px-6 py-3 rounded-xl text-sm sm:text-base font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white transition-all"
                >
                  RBSE Schools
                </TabsTrigger>
                <TabsTrigger 
                  value="private" 
                  className="px-6 py-3 rounded-xl text-sm sm:text-base font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white transition-all"
                >
                  Private Schools
                </TabsTrigger>
              </TabsList>
            </div>

            <AnimatePresence mode="wait">
              {(["cbse", "rbse", "private"] as const).map((category) => (
                <TabsContent key={category} value={category}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                  >
                    {schoolsData[category].map((school, index) => (
                      <motion.div
                        key={school.id}
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                        className="group"
                      >
                        <Card className="relative overflow-hidden bg-card border-border/50 hover:border-primary/30 transition-all duration-500 py-0">
                          {/* Glow Effect */}
                          <div className={`absolute inset-0 bg-gradient-to-br ${school.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10`} />
                          
                          {/* Image */}
                          <div className="relative h-52 overflow-hidden">
                            <Image
                              src={school.image}
                              alt={school.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <Badge className={`absolute top-4 left-4 bg-gradient-to-r ${school.color} text-white border-0 shadow-lg`}>
                              {school.badge}
                            </Badge>
                            <motion.div
                              whileHover={{ scale: 1.2, rotate: 45 }}
                              className="absolute top-4 right-4 p-2.5 glass rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                            >
                              <ArrowUpRight className="h-4 w-4 text-white" />
                            </motion.div>
                            
                            {/* Rating Badge */}
                            <div className="absolute bottom-4 left-4 flex items-center gap-1.5 glass px-3 py-1.5 rounded-full">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-bold text-white text-sm">{school.rating}</span>
                            </div>
                          </div>

                          {/* Content */}
                          <CardContent className="p-6">
                            <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                              {school.name}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
                              {school.description}
                            </p>

                            {/* Meta Info */}
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                              <div className="flex items-center gap-1.5">
                                <MapPin className="h-4 w-4 text-primary" />
                                <span>{school.location.split(",")[0]}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Users className="h-4 w-4 text-accent" />
                                <span>{school.students}</span>
                              </div>
                            </div>
                          </CardContent>

                          {/* Bottom Gradient Line */}
                          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${school.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                </TabsContent>
              ))}
            </AnimatePresence>
          </Tabs>
        </motion.div>
      </div>
    </section>
  )
}
