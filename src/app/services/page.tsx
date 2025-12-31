'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Video, 
  TrendingUp, 
  Target, 
  Palette, 
  MessageSquare, 
  Zap,
  Users,
  BarChart3,
  Globe,
  Sparkles,
  Star,
  Award
} from 'lucide-react'
import ServiceCard from '@/components/ServiceCard'
import Link from 'next/link'

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleQuoteRequest = (service: string) => {
    setSelectedService(service)
    setIsModalOpen(true)
  }

  const services = [
    {
      title: 'Premium Content Creation',
      description: 'Scroll-stopping Reels and video content designed to engage and convert.',
      features: [
        'Professional video editing',
        'Platform-specific optimization',
        'Trend analysis & integration',
        'Brand-aligned storytelling'
      ],
      icon: Video,
      color: 'primary' as const
    },
    {
      title: 'Social Media Management',
      description: 'End-to-end social media management focused on consistent growth.',
      features: [
        'Content calendar development',
        'Community engagement',
        'Analytics & reporting',
        'Brand voice development'
      ],
      icon: MessageSquare,
      color: 'orange' as const
    },
    {
      title: 'Paid Advertising Strategy',
      description: 'Performance-focused ad campaigns built to attract and convert the right audience.',
      features: [
        'Audience targeting & segmentation',
        'A/B testing & optimization',
        'Conversion tracking setup',
        'Analysis & reporting'
      ],
      icon: TrendingUp,
      color: 'purple' as const
    },
    {
      title: 'Brand Strategy & Creative Direction',
      description: 'Clear positioning and creative direction that defines your brand.',
      features: [
        'Brand positioning & voice',
        'Visual identity development',
        'Content theme creation',
        'Campaign conceptualization'
      ],
      icon: Palette,
      color: 'cyan' as const
    },
    {
      title: 'Influencer Partnership Program',
      description: 'Authentic influencer collaborations designed for trust and reach.',
      features: [
        'Influencer vetting & selection',
        'Campaign management',
        'Relationship building',
        'Performance tracking'
      ],
      icon: Users,
      color: 'pink' as const
    },
    {
      title: 'Analytics & Performance Optimization',
      description: 'Actionable insights and optimization to improve performance consistently.',
      features: [
        'Performance analytics dashboard',
        'Growth opportunity identification',
        'Strategy refinement',
        'Competitor analysis'
      ],
      icon: BarChart3,
      color: 'primary' as const
    }
  ]

  const processSteps = [
    {
      step: '01',
      title: 'Discovery Call',
      description: 'Understanding your goals, challenges, and vision.',
      icon: Globe
    },
    {
      step: '02',
      title: 'Strategy Development',
      description: 'A custom roadmap aligned with your objectives.',
      icon: Target
    },
    {
      step: '03',
      title: 'Execution',
      description: 'Strategic execution with consistent updates.',
      icon: Zap
    },
    {
      step: '04',
      title: 'Optimization',
      description: 'Continuous refinement based on real performance data.',
      icon: TrendingUp
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-10 lg:py-10 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          > 
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="block text-white">SERVICES</span>
              <span className="block text-gradient">DESIGNED</span>
              <span className="block text-white">TO SCALE</span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
              End-to-end social media solutions built around your goals combining strategy, creativity, and performance.
            </p>
            
            <Link 
              href="/contact"
              className="px-8 py-3.5 rounded-lg bg-primary text-navy font-bold hover:shadow-glow transition-all inline-block">
                Request Strategy Proposal
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-5 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-primary">Services</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Tailored solutions combining strategy, creativity, and data.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                {...service}
                index={index}
                onRequestQuote={handleQuoteRequest}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 px-4 bg-navy/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
             Our Process
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A proven process designed for clarity, consistency, and growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="glass-dark p-8 rounded-2xl text-center h-full">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-primary text-navy font-bold text-lg mb-6">
                    {step.step}
                  </div>
                  <div className="inline-flex p-2 rounded-lg bg-primary/10 mb-4">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                    <div className="w-6 h-px bg-gradient-to-r from-primary to-transparent"></div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-dark rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple/5 rounded-full blur-3xl"></div>
            
            <div className="relative">
              <div className="inline-flex p-3 rounded-xl bg-gradient-primary mb-6">
                <Star className="w-6 h-6 text-navy" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                LET’S BUILD YOUR <span className="text-gradient">GROWTH STRATEGY</span>
              </h2>
              
              <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                Get a strategy proposal tailored to your goals, audience, and budget.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact"
                  className="px-8 py-3.5 rounded-lg bg-primary text-navy font-bold hover:shadow-glow transition-all inline-block">
                  Explore Services
                </Link>
                
                <Link 
                  href="/contact"
                  className="px-8 py-3.5 rounded-lg bg-primary text-navy font-bold hover:shadow-glow transition-all inline-block">
                  Book Free 15-min Consultation
                </Link>
              </div>
              
              <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                  No long-term contracts
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                  Transparent pricing
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>
                  Dedicated account manager
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}