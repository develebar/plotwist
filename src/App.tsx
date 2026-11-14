import { motion } from 'motion/react'

function App() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-16">
      <motion.section
        className="max-w-2xl text-center"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
          Your next obsession starts here
        </p>
        <h1 className="text-6xl font-semibold tracking-tight text-stone-50 sm:text-8xl">
          plotwist<span className="text-amber-300">.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg leading-8 text-stone-400">
          A more personal way to find your next movie or series. The discovery experience is taking shape.
        </p>
      </motion.section>
    </main>
  )
}

export default App
