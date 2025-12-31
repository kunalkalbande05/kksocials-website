'use client'

import { motion } from 'framer-motion'
import { Linkedin, Mail, Users, Rocket, Award, Heart, Clock } from 'lucide-react'
import Link from 'next/link'

export default function CareersPage() {
  const benefits = [
    { icon: Award, title: 'Creative Freedom', desc: 'Work on real brands with creative control' },
    { icon: Clock, title: 'Flexible Work Style', desc: 'Remote-friendly and outcome-focused' },
    { icon: Rocket, title: 'Skill Growth', desc: 'Hands-on experience across strategy and execution' },
    { icon: Heart, title: 'Fast Learning Curve', desc: 'Grow quickly by working directly with clients' },
  ]

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Careers at <span className="text-gradient">KK Socials</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Work with creators and strategists shaping high-impact social media brands.
            </p>
          </motion.div>
        </div>
      </section>

      {/* LinkedIn Section */}
      <section className="py-5 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-dark rounded-3xl p-8 md:p-12 text-center"
          >
            <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 mb-6">
              <Linkedin className="w-8 h-8 text-white" />
            </div>
            
            <h2 className="text-3xl font-bold mb-4">Connect With Us</h2>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              All current opportunities are shared on our LinkedIn page. Follow us for updates and future openings.
            </p>
            
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/company/kksocials/ "
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-lg bg-[#0A66C2] text-white font-semibold hover:shadow-xl transition-all mb-4"
            >
              <Linkedin className="w-5 h-5" />
              <span>Follow on LinkedIn</span>
            </motion.a>
            
            <p className="text-sm text-gray-400">
              We post new opportunities here as they become available
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 bg-navy/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
              Why <span className="text-primary">Join</span> KK Socials?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We’re building a focused, creative environment where talent can grow.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-dark p-6 rounded-2xl text-center"
              >
                <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Interest CTA */}
      <section className="py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="glass-dark rounded-3xl p-8 md:p-12">
              <h2 className="text-4xl font-bold mb-6">
               Interested in Working <span className="text-primary">With Us?</span>
              </h2>
              
              <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                Interested in working with us? Share your profile and we’ll reach out when opportunities align.
              </p>
              
              <Link
                href="/contact?source=careers"
                className="inline-flex items-center space-x-3 px-8 py-3.5 rounded-lg bg-primary text-navy font-bold hover:shadow-glow transition-all"
              >
                <Mail className="w-5 h-5" />
                <span>Submit Your Interest</span>
              </Link>
              
              <p className="text-sm text-gray-400 mt-6">
               Email your resume or portfolio. We’ll review it and connect when relevant roles open up.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}