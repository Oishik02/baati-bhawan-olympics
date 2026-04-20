import { motion } from 'framer-motion'

const variants = {
  initial: { opacity: 0, y: 24 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.33, 1, 0.68, 1] } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25, ease: [0.32, 0, 0.67, 0] } },
}

export default function PageWrapper({ children, className = '' }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="enter"
      exit="exit"
      className={`pt-24 ${className}`}
    >
      {children}
    </motion.div>
  )
}
