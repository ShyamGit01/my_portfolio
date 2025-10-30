import { useState } from 'react'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='relative size-32 bg-amber-600 h-screen w-full'>
      <Navbar />
      <main className='pt-16 bg-white h-full'>
test
      </main>
    </div>
  )
}

export default App
