import React from 'react'

const Footer = () => {
    return (
        <div className='bg-slate-800 text-white flex flex-col justify-center items-center fixed bottom-0 w-full'>
            <div className="logo font-bold">
                <span className='text-emerald-600'>&lt;</span>
                Pass<span className='text-emerald-600'>OP/&gt;</span>

            </div>
            <div className='flex justify-center items-center '>
                Created with <lord-icon
                    src="https://cdn.lordicon.com/jpuldrhu.json"
                    trigger="hover"
                    colors="primary:#e83a30,secondary:#e83a30"
                    >
                </lord-icon> by Shiva
            </div>
        </div>
    )
}

export default Footer
