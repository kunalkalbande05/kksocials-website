'use client'
import InstagramShowcase from '@/components/InstagramShowcase'
import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary to-transparent"
          />
        </div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold mb-6"
            >
              ABOUT <span className="text-primary">KK</span> SOCIALS
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-400 max-w-3xl mx-auto"
            >
              Where clear strategy meets creative execution. Built to grow brands that care about impact.
            </motion.p>
          </div>
        </div>
      </section>
<InstagramShowcase />
      {/* Mission Statement */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-dark rounded-3xl p-8 md:p-12"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">
                  OUR <span className="text-primary">MISSION</span>
                </h2>
                <div className="space-y-4 text-gray-300">
                  <p className="text-lg">
                    To help brands and creators grow through intentional strategy, creative clarity, and measurable results.
                  </p>
                  <p>
                    We believe in quality over quantity, strategy over trends, and real results over vanity metrics.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                {[
                  { label: 'Strategic Depth', value: '100%' },
                  { label: 'Creative Excellence', value: '100%' },
                  { label: 'Client Success', value: '99%' }
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{item.label}</span>
                      <span className="text-primary font-bold">{item.value}</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: item.value }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-12"
          >
            OUR <span className="text-secondary">VALUES</span>
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'EXCELLENCE',
                description: 'We obsess over details and deliver work we’re proud to stand behind.',
                icon: '⭐',
                delay: 0
              },
              {
                title: 'STRATEGY',
                description: 'Every creative decision is backed by strategy, data, and intent.',
                icon: '🧠',
                delay: 0.1
              },
              {
                title: 'INTEGRITY',
                description: 'Clear communication, honest expectations, and zero hidden agendas.',
                icon: '⚖️',
                delay: 0.2
              }
            ].map((value) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: value.delay }}
                whileHover={{ y: -5 }}
                className="glass-dark p-8 rounded-2xl text-center hover-lift"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-primary">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}