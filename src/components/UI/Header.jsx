import React from "react";
import { FiBell } from "react-icons/fi";

const Header = () => {
    return (
        <div className="flex item-center justify-between px-6 py-4 bg-white shadow-sm">
            { /* Left: Greeting + Search */ }
            <div className="flex flex-col gap-1">
               <input type="text" placeholder="Search for stats" className="w-50% px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--bascjba )]-500" />
            </div>

            {/* Center: Search */}
            { /* <div className="flex-1 mx-8">
                <input type="text" placeholder="Search for stats" className="w-50% px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
             </div> 

            { /* Right: Notification + Avatar */ }
            <div className="flex item-center gap-4">
                <button className="text-gray-600 hover:text-purple-600 text-xl">
                    <FiBell />
                </button>
                <img src = "https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="w-10 h-10 rounded-full object-cover border" />
            </div>
        </div>
    );
};

export default Header;
