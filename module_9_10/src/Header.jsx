import React from 'react'
import { Settings } from 'lucide-react';


const Header = () => {
  return (
    <header className=" bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
        <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
                {/* Logo and Name */}
                <div className=" flex items-center">
                    <div className=" flex-shrink-0 flex items-center">
                        <div className=" w-8 h-8 bg-blue-600 flex items-center justify-center rounded-lg">
                        <Settings className=' text-white h-5 w-5' />
                        </div>
                        <span className=' ml-3 text-xl font-bold text-white'>Juno School</span>
                    </div>
                </div>
                {/* Navigation */}
                <div className=" flex space-x-8">
                    <a href="#" className=' text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200'>Home</a>
                    <a href="#" className=' text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200'>About Us</a>
                    <a href="#" className=' text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200'>Contact Us</a>
                </div>
            </div>
        </div>
    </header>
  )
}

export default Header