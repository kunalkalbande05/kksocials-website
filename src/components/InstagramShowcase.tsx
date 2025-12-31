'use client'

import { motion } from 'framer-motion'
import { Instagram, Users, TrendingUp, Eye, ExternalLink } from 'lucide-react'

const InstagramShowcase = () => {
  const stats = [
    { icon: Users, label: 'Followers', value: '200+' },
    { icon: TrendingUp, label: 'Engagement Rate', value: '9.5%' },
    { icon: Eye, label: 'Monthly Reach', value: '100K+'},
  ]

  return (
    <section className="py-20 px-4 bg-navy/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-primary">Social Presence</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
           We share real insights, strategy breakdowns, and behind-the-scenes work as we build brands in public.
          </p>
        </motion.div>

        
        


        {/* Stats Only - No Image Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat, index) => (
                <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-dark p-6 rounded-2xl text-center"
                >
                <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 mb-4">
                    <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div 
                    className="text-3xl md:text-4xl font-bold mb-2"
                    style={{
                    background: 'linear-gradient(135deg, #9D4EDD 0%, #FF2FE6 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    color: 'transparent',
                    display: 'inline-block'
                    }}
                >
                    {stat.value}
                </div>
                <div className="text-gray-400 text-sm mb-1">{stat.label}</div>
                <div className="text-xs text-green-400 font-medium"></div>
                </motion.div>
            ))}
        </div>

        {/* CTA Only */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="glass-dark rounded-3xl p-8 md:p-12 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Daily Content Strategy & Insights
            </h3>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Follow us for actionable social media tips, industry trends, 
              and real campaign breakdowns that help you grow.
            </p>
            
            <a
              href="https://instagram.com/kksocials"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 px-8 py-3.5 rounded-lg bg-primary-to-r from-purple-500 to-pink-500 text-white font-bold hover:shadow-xl transition-all"
            >
              <Instagram className="w-5 h-5" />
              <span className="text-primary">Follow @kksocials on Instagram</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default InstagramShowcase