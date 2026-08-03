import React from 'react'
import { Bell, Search, LogOut } from "lucide-react";


const Navbar = () => {
  return (
    <nav className="bg-white shadow-md h-16 flex items-center justify-between px-8">

            {/* Left Side */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">U</span>
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-800">
                        University Portal
                    </h1>
                    <p className="text-xs text-gray-500">
                        Student Management System
                    </p>
                </div>
            </div>
            {/*Search*/}
            <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2 w-96">
                <Search size={18} className="text-gray-500" />

                <input type = "text"
                placeholder="Search..."
                className="bg-transparent outline-none ml-2 w-full text-sm"

                />
            </div>

               {/* Right Side */}
               <div className= "flex items-center gap-5">
                {/* Notification */}
              <button className="relative">
                <Bell
                size={22}
                className="text-gray-700 hover:text-blue-600 transition"
                
                />
                <span className="absolute top-2 -right-2 bg-red-500 text-white text-[10px] px-1.5 rounded-full">
                    3
                </span>
              </button>
              {/* Profile */}
              <div className = "flex items-center gap-3">
                <img
                src="https://i.pravatar.cc/100"
                alt="profile"
                className="w-10 h-10 rounded-full border"
                />
                <div className = "hidden md:block">
                    <h2 className="text-sm font-semibold text-gray-700">
                        John Doe
                    </h2>
                    <p className="text-xs text-gray-500">
                        Student
                    </p>
                </div>
              </div>

              {/* Logout*/}
              <button className='flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition'>
                <LogOut size={18} />
                <span className='hidden md:block'>Logout</span>
              </button>
               </div>
    </nav>
  );
}

export default Navbar