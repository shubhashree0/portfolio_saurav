import { motion, useReducedMotion } from 'framer-motion'
import './App.css'

function App() {
  const shouldReduceMotion = useReducedMotion()

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.3,
      },
    },
  }

  // Name animation variants
  const nameVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.9,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  // Subtitle animation variants
  const subtitleVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        delay: shouldReduceMotion ? 0 : 0.4,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  // Value statement animation variants
  const valueStatementVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        delay: shouldReduceMotion ? 0 : 0.6,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  // CTA buttons animation variants
  const ctaVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        delay: shouldReduceMotion ? 0 : 0.8,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  // Button hover animation
  const buttonHoverVariants = {
    rest: { scale: 1 },
    hover: { 
      scale: shouldReduceMotion ? 1 : 1.02,
      transition: { duration: 0.2 }
    },
    tap: { scale: 0.98 }
  }

  return (
    <div className="hero-container">
      <div className="gradient-background"></div>
      <div className="glow-orb glow-orb-1"></div>
      <div className="glow-orb glow-orb-2"></div>
      
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="hero-name" variants={nameVariants}>
          Saurav Shrama
        </motion.h1>
        
        <motion.p className="hero-subtitle" variants={subtitleVariants}>
          Node.js Developer
        </motion.p>
        
        <motion.p className="hero-value-statement" variants={valueStatementVariants}>
          Crafting robust backend systems and APIs that power modern applications.
        </motion.p>
        
        <motion.div className="hero-cta-container" variants={ctaVariants}>
          <motion.a
            href="#projects"
            className="cta-button cta-primary"
            variants={buttonHoverVariants}
            whileHover="hover"
            whileTap="tap"
          >
            View Work
          </motion.a>
          <motion.a
            href="#contact"
            className="cta-button cta-secondary"
            variants={buttonHoverVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Get In Touch
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
