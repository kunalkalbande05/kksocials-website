'use client'
import { downloadBrochure } from '@/lib/downloadUtils'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-navy/20 rounded-full blur-3xl"
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            {/* Premium Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-navy/50 border border-primary/20 mb-8"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
              <span className="text-xs font-medium tracking-widest text-primary">BUILT FOR IMPACT</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight"
            >
              <span className="block text-white">SOCIAL MEDIA</span>
              <span className="block text-primary">THAT ACTUALLY</span>
              <span className="block text-white">BUILDS BRANDS</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              We help brands grow through intentional strategy, scroll-stopping content, and performance-focused execution.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              OUR <span className="text-primary">SPECALITIES</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Tailored solutions for brands ready to grow
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Social Strategy',
                description: 'Clear strategy, positioning, and growth roadmap for your brand.',
                accent: 'border-primary',
                bgColor: 'bg-slate/50',
                delay: 0
              },
              {
                title: 'Content Creation',
                description: 'High-quality content designed to stop the scroll and build trust.',
                accent: 'border-orange',
                bgColor: 'bg-slate/50',
                delay: 0.1
              },
              {
                title: 'Performance Analytics',
                description: 'Insights, tracking, and optimization focused on real growth.',
                accent: 'border-purple',
                bgColor: 'bg-slate/50',
                delay: 0.2
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: service.delay }}
                whileHover={{ y: -5 }}
                className={`${service.bgColor} p-8 rounded-xl border-l-4 ${service.accent} hover-lift hover:shadow-lg transition-all`}
              >
                <h3 className="text-xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>
                <Link 
                 href="/services"
                 className={`font-semibold ${
                 service.accent === 'border-primary' ? 'text-primary' :
                 service.accent === 'border-orange' ? 'text-orange' :
                 'text-purple'
                } hover:opacity-80 transition-opacity inline-flex items-center`}
                 >
                 EXPLORE SERVICE →
                 </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-navy/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '1M+', label: 'Audience Growth', color: 'text-primary' },
              { value: '99%', label: 'Client Satisfaction', color: 'text-white' },
              { value: '24/7', label: 'Strategy Support', color: 'text-orange' },
              { value: '360°', label: 'All Round Service', color: 'text-purple' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6"
              >
                <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-dark rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
              READY TO ELEVATE YOUR <span className="text-primary">SOCIAL PRESENCE?</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Schedule a confidential strategy session with our team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
              href="/contact"
               className="px-8 py-3.5 rounded-lg bg-primary text-navy font-bold hover:shadow-glow transition-all inline-block">
               BOOK STRATEGY CALL
             </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={downloadBrochure}
                className="px-8 py-3.5 rounded-lg bg-slate/50 border border-white/10 hover:bg-slate/70 transition-all flex items-center justify-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>VIEW BROCHURE</span>
                </motion.button>
            </div>
            <p className="text-sm text-gray-400 mt-6">
              Premium service. Measurable results. Transparent process.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}