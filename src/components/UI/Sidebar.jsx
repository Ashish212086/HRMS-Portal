// src/components/UI/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { RiDashboardLine } from "react-icons/ri";
import { FaTasks, FaUserShield } from "react-icons/fa";
import { BsPerson, BsChatDots } from "react-icons/bs";
import { FiSettings, FiMessageCircle, FiLogOut } from "react-icons/fi";

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: <RiDashboardLine />, path: '/dashboard' },
    { name: 'Tasks', icon: <FaTasks />, path: '/tasks' },
    { name: 'Profiles', icon: <BsPerson />, path: '/profiles' },
    { name: 'Roll And Permission', icon: <FaUserShield />, path: '/permissions' },
    { name: 'Admin Settings', icon: <FiSettings />, path: '/admin' },
    { name: 'Chat', icon: <BsChatDots />, path: '/chat' },
    { name: 'Messages', icon: <FiMessageCircle />, path: '/messages' },
  ];

  const projects = [
    { name: 'Additional Calendar', color: 'bg-blue-600' },
    { name: 'User Research', color: 'bg-red-500' },
    { name: 'New Project Template', color: 'bg-yellow-400' },
    { name: 'Add Project', color: 'bg-green-500' },
  ];

  return (
    <div className="w-64 h-screen bg-white border-r flex flex-col justify-between px-6 py-8 shadow">
      {/* Top Logo */}
      <div>
        <div className="flex items-center gap-2 mb-10">
          <img src="/vite.svg" alt="Logo" className="w-8 h-8" />
          <h1 className="text-xl font-bold text-gray-900">HUB</h1>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive
                    ? 'text-purple-600 font-semibold bg-purple-100'
                    : 'text-gray-500 hover:text-black hover:bg-gray-100'
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Projects */}
        <div className="mt-10">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Projects
          </h3>
          <ul className="space-y-2">
            {projects.map((project, index) => (
              <li key={index} className="flex items-center gap-3 text-sm text-gray-600">
                <span className={`w-3 h-3 rounded-full ${project.color}`}></span>
                {project.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Profile Section */}
      <div className="flex items-center gap-3 mt-6">
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="User"
          className="w-10 h-10 rounded-full object-cover shadow"
        />
        <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 transition">
          <FiLogOut className="text-lg" />
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
