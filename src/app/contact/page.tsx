'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, MessageSquare, Calendar, ExternalLink } from 'lucide-react'

// Your Google Form URL - REPLACE THIS WITH YOUR ACTUAL FORM LINK
const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScWBkby0ERJj53qa6EzILIMvK6DF246bqd-7W-7tnJCkrZv6w/viewform?usp=publish-editor'

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-6xl font-bold mb-6"
            >
              LET’S WORK <span className="text-gradient">TOGETHER</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-400 max-w-3xl mx-auto"
            >
              Let’s build something impactful.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-5 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold mb-8 text-white">Contact Info</h2>
              </motion.div>

              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    title: 'Email',
                    content: 'kkedithub@gmail.com',
                    color: 'text-primary',
                    href: 'mailto:kkedithub@gmail.com'
                  },
                  {
                    icon: Phone,
                    title: 'Phone',
                    content: '+91 9309404478',
                    color: 'text-orange',
                    href: 'tel:+919309404478'
                  },
                  {
                    icon: MapPin,
                    title: 'Location',
                    content: 'Pune • Maharashtra • India',
                    color: 'text-purple',
                    href: '#'
                  }
                ].map((item, index) => (
                  <motion.a
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    href={item.href}
                    className="flex items-start space-x-4 p-4 rounded-xl bg-slate/50 hover:bg-slate/70 transition-all group"
                  >
                    <div className={`p-3 rounded-lg ${item.color} bg-opacity-10 group-hover:bg-opacity-20 transition-all`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-gray-400">{item.content}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Quick Call CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary">
                    <Calendar className="w-5 h-5 text-navy" />
                  </div>
                  <h3 className="text-xl font-bold">Quick Strategy Call</h3>
                </div>
                <p className="text-gray-400 mb-4 text-sm">
                  15-minute free consultation to discuss your goals.
                </p>
                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-2.5 rounded-lg bg-primary text-navy font-bold hover:shadow-glow transition-all text-center"
                >
                  BOOK NOW
                </a>
              </motion.div>
            </div>

            {/* Google Form CTA */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-dark rounded-3xl p-8 text-center flex flex-col items-center justify-center"
            >
              <div className="mb-8">
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-primary to-purple mb-6">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-3xl font-bold mb-4">Send Us a Message</h3>
                <p className="text-gray-400 mb-6 max-w-lg mx-auto">
                  Fill out our quick Google Form to tell us about your project. 
                  We'll get back to you within 24 hours.
                </p>
              </div>

              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 px-8 py-4 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-bold hover:shadow-xl transition-all mb-6"
              >
                <ExternalLink className="w-5 h-5" />
                <span className="text-lg">Get In Contact</span>
              </a>

              <div className="space-y-4 text-left max-w-md mx-auto">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <p className="text-gray-400 text-sm">Quick Response</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <p className="text-gray-400 text-sm">Data will be protected</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <p className="text-gray-400 text-sm">Get strategy within 24h</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

            
            </div>
          
  )
}