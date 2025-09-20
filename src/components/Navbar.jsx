import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-green-300 '>
      <div className="mycontainer flex justify-between items-center px-4 py-5 h-14">
        <div className="logo font-bold text-xl">
          <span className='text-emerald-900'>&lt;</span>
          Pass<span className='text-emerald-900'>OP/&gt;</span>

        </div>
        <ul>
            <li className='flex gap-4 text-xl'>
                <a className='font-bold' >Safe</a>
                <a className='font-bold'>Simple</a>
                <a className='font-bold'>Strong</a>
                
            </li>
        </ul>
        </div>
      
    </nav>
  )
}

export default Navbar
