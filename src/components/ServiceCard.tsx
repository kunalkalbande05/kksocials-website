'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import Link from 'next/link'

interface ServiceCardProps {
  title: string
  description: string
  features: string[]
  icon: LucideIcon
  color: 'primary' | 'orange' | 'purple' | 'cyan' | 'pink'
  index: number
  onRequestQuote: (service: string) => void
}

const ServiceCard = ({ 
  title, 
  description, 
  features, 
  icon: Icon, 
  color, 
  index,
  onRequestQuote 
}: ServiceCardProps) => {
  const colorClasses = {
    primary: 'border-primary text-primary',
    orange: 'border-orange text-orange',
    purple: 'border-purple text-purple',
    cyan: 'border-[#00FFFF] text-[#00FFFF]',
    pink: 'border-[#FF2FE6] text-[#FF2FE6]'
  }

  const bgGradient = {
    primary: 'from-primary/5 to-transparent',
    orange: 'from-orange/5 to-transparent',
    purple: 'from-purple/5 to-transparent',
    cyan: 'from-[#00FFFF]/5 to-transparent',
    pink: 'from-[#FF2FE6]/5 to-transparent'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      {/* Glow effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${bgGradient[color]} rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100`} />
      
      {/* Card */}
      <div className={`relative glass-dark p-8 rounded-2xl border-l-4 ${colorClasses[color]} hover-lift h-full`}>
        {/* Icon */}
        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${colorClasses[color]} bg-opacity-10 mb-6`}>
          <Icon className="w-6 h-6" />
        </div>
        
        {/* Title & Description */}
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className="text-gray-400 mb-6">{description}</p>
        
        {/* Features */}
        <div className="mb-8">
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-gray-300">Includes:</h4>
          <ul className="space-y-2">
            {features.map((feature, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + i * 0.05 }}
                className="flex items-center text-sm text-gray-300"
              >
                <div className={`w-1.5 h-1.5 rounded-full bg-${color} mr-3`} />
                {feature}
              </motion.li>
            ))}
          </ul>
        </div>
        
        {/* CTA Button */}
       <Link
          href="/contact"
          className={`font-semibold ${colorClasses[color].split(' ')[1]} hover:opacity-80 transition-opacity`}>
          Explore More →
        </Link>
      </div>
    </motion.div>
  )
}

export default ServiceCard