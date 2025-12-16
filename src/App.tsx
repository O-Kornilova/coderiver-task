import { Hero } from './components/Hero/Hero'

function App () {
  return (
    <div className='min-h-screen bg-black'>
      <Hero />
      <section className='min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center'>
        <div className='text-center'>
          <h2 className='text-white text-5xl font-light mb-4'>Next Section</h2>
          <p className='text-white/60'>Scroll up to see the clip effect</p>
        </div>
      </section>
    </div>
  )
}

export default App
