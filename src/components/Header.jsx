import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Header = () => {

    const currPath = useLocation().pathname;
    const navigate = useNavigate();

  return (
    <div className="h-full w-full bg-cottage-base border-b-2 border-b-cottage-border flex justify-between items-center px-3">
        <div className="flex  h-full w-fit text-cottage-text text-2xl">
            <div className={`p-5 cursor-pointer transition ${
                    currPath === '/' 
                    ? 'bg-cottage-pink text-white' 
                    : 'text-cottage-text hover:bg-cottage-hover'
                }`}
            onClick={() => {navigate('/')}}>Home</div>
            <div className={`p-5 cursor-pointer transitio ${
                    currPath === '/processes' 
                    ? 'bg-cottage-pink text-white' 
                    : 'text-cottage-text hover:bg-cottage-hover'
                }`}
            onClick={() => {navigate('/processes')}}>Processes</div>
        </div>

    {
        currPath === "/" &&
        <div className="flex h-full w-fit justify-end text-white text-l p-3">
            <button className="h-full w-fit justify-end text-white text-l p-3 bg-cottage-pink rounded-md hover:opacity-90 transition">
                + Add Feature
            </button>
        </div>
        
    }
        
    </div>
  )
}

export default Header