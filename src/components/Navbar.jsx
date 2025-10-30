import React from 'react'

const Navbar = () => {
  return (
   <nav className='absolute inset-y-0 left-0 w-16 bg-amber-950'>
        <div className='text-white font-semibold'>Shyam</div>
        <div className='flex gap-4'>
            <a href="#" className='text-white hover:text-gray-300'>About</a>
            <a href="#" className='text-white hover:text-gray-300'>Projects</a>
            <a href="#" className='text-white hover:text-gray-300'>Contact</a>
        </div>
    
   </nav>
  )
}

export default Navbar
