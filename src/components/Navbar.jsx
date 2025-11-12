import React from 'react'

const Navbar = ({ active, onNavigate }) => {

  return (
 <header style={{position: 'sticky', top:0, background: 'white'}}>
  <nav style={{display: 'flex', gap: 12, padding: 12  }}>
     <button onClick={onNavigate.home} aria-current={active === 'home' ? 'true': 'false'}>Home</button>
     <button onClick={onNavigate.experience} aria-current={active === 'experience' ? 'true': 'false'}>Experience</button>
     <button onClick={onNavigate.projects} aria-current={active === 'projects' ? 'true': 'false'}>Projects</button>
     <button onClick={onNavigate.contact} aria-current={active === 'contact' ? 'true': 'false'}>Contact</button>
     </nav>
 </header>
  )
}

export default Navbar
