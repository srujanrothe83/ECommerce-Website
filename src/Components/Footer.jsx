import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='flex justify-center items-center w-full flex-col mb-8'>
        <h2>Made with ❤ by <Link className='text-xl underline hover:text-blue-800 hover:dotted' to='https://www.linkedin.com/in/srujan-rothe-59301a350/' target='_blank'>Srujan Rothe</Link></h2>
        <Link to='https://github.com/srujanrothe83' target='_blank'>
        <img className='h-9 w-9' src="https://www.pngmart.com/files/22/GitHub-PNG-Isolated-Transparent-Image.png" alt="" />
        </Link>
    </div>
  )
}

export default Footer