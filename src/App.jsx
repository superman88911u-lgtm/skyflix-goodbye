import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0px 0px 30px rgba(0, 243, 255, 0.6)",
      transition: { duration: 0.3 }
    },
    tap: { scale: 0.95 }
  }

  const disabledButtonVariants = {
    hover: {
      scale: 1.02,
      transition: { duration: 0.2 }
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg relative overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 animate-gradient-x"></div>
      
      {/* Animated Orbs */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-neon-blue rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-20 right-10 w-72 h-72 bg-neon-green rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        animate={{
          x: [0, -100, 0],
          y: [0, 50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      
      <motion.div
        className="absolute top-1/2 left-1/2 w-96 h-96 bg-neon-purple rounded-full mix-blend-multiply filter blur-3xl opacity-15"
        animate={{
          x: [0, 80, -80, 0],
          y: [0, -60, 60, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4
        }}
      />

      {/* Mouse Follow Glow Effect */}
      <div
        className="fixed pointer-events-none z-0"
        style={{
          left: mousePosition.x - 150,
          top: mousePosition.y - 150,
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(0, 243, 255, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          transition: 'all 0.1s ease-out'
        }}
      />

      {/* Main Content */}
      <motion.div
        className="relative z-10 container mx-auto px-4 py-16 min-h-screen flex flex-col items-center justify-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo/Title Section */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <motion.h1
            className="text-7xl md:text-9xl font-black mb-4 tracking-tighter"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              background: 'linear-gradient(90deg, #00f3ff, #00ff88, #b026ff, #00f3ff)',
              backgroundSize: '300% 100%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            SKYFLIX
          </motion.h1>
          <motion.div
            className="h-1 w-32 mx-auto bg-gradient-to-r from-neon-blue via-neon-green to-neon-purple rounded-full"
            animate={{
              scaleX: [1, 1.5, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Announcement Message */}
        <motion.div variants={itemVariants} className="max-w-4xl mx-auto text-center mb-12">
          <motion.div
            className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-gray-700/50 shadow-2xl"
            whileHover={{
              boxShadow: "0px 0px 50px rgba(0, 243, 255, 0.2)",
              borderColor: "rgba(0, 243, 255, 0.3)"
            }}
            transition={{ duration: 0.3 }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-6 text-white"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Important Announcement
            </motion.h2>
            
            <div className="space-y-4 text-gray-300 text-lg md:text-xl leading-relaxed">
              <p>
                Hello everyone! We know you must be thinking why the site is not running.
              </p>
              <p>
                We want to inform you that we are no longer running the <span className="text-neon-blue font-semibold">SKYFLIX</span> website due to very low user engagement and absolutely no support from the community.
              </p>
              <p className="text-xl md:text-2xl font-semibold text-neon-green mt-6">
                But don't worry! We're working on something even better! 🚀
              </p>
              <p>
                We are now collaborating with another platform to bring you an enhanced streaming experience.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-6 mb-12 w-full max-w-2xl justify-center">
          {/* Active Button */}
          <motion.a
            href="https://skyflixer.fun"
            target="_blank"
            rel="noopener noreferrer"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="glow-button group relative px-10 py-5 bg-gradient-to-r from-neon-blue to-neon-green rounded-2xl font-bold text-xl text-black shadow-lg overflow-hidden flex items-center justify-center gap-3"
          >
            <motion.span
              className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            />
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <span>SKYFLIXER GO HERE</span>
          </motion.a>

          {/* Disabled Button */}
          <motion.button
            variants={disabledButtonVariants}
            whileHover="hover"
            disabled
            className="px-10 py-5 bg-gray-800/50 backdrop-blur-sm rounded-2xl font-bold text-xl text-gray-500 border-2 border-gray-700 cursor-not-allowed opacity-60 flex items-center justify-center gap-3"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>COMING SOON 2ND SITE</span>
          </motion.button>
        </motion.div>

        {/* Footer */}
        <motion.div variants={itemVariants} className="mt-16 text-center">
          <p className="text-gray-500 text-sm">
            Thank you for your support • SKYFLIX Team
          </p>
          <motion.p
            className="text-gray-600 text-xs mt-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            © 2026 All Rights Reserved
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Particle Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-neon-blue rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default App
