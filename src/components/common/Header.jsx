import React, { useState } from "react";
import { Search, ChevronDown, User, Bell, Settings } from "lucide-react";

const Navbar = ({
  userGreeting = "Good Morning",
  userName = "Subash",
  userRole = "Super Admin",
  date = "18 January 2025",
  time = "22:40:04",
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-2">
      <div className="flex items-center justify-between">
        {/* Left Section - Greeting and Search */}
        <div className="flex items-center gap-6 flex-1">
          <div>
            <p className="text-sm text-gray-500">{userGreeting}</p>
            <p className="text-lg font-semibold text-gray-900">
              {date} · {time}
            </p>
          </div>

          {/* Search Bar */}
          {/* <div className="flex-1 max-w-md">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for anything here..."
                className="w-full px-4 py-2 pl-10 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
          </div> */}
        </div>

        {/* Right Section - User Profile and Actions */}
        <div className="flex items-center gap-6">
          {/* Language Selector */}
          {/* <div className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
            <span className="text-xs font-medium text-gray-700">
              English (IN)
            </span>
            <ChevronDown className="w-3 h-3 text-gray-600" />
          </div> */}

          {/* Notification Icon */}
          {/* <button className="relative text-gray-600 hover:text-gray-900">
            <Bell className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button> */}

          {/* Settings Icon */}
          {/* <button className="text-gray-600 hover:text-gray-900">
            <Settings className="w-5 h-5" />
          </button> */}

          {/* User Profile */}
          <div className="relative">
            {/* <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">S</span>
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-sm font-medium text-gray-900">{userName}</p>
                <p className="text-xs text-gray-500">{userRole}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </button> */}

            {/* User Menu Dropdown */}
            {/* {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">
                  My Profile
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">
                  Settings
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">
                  Logout
                </button>
              </div>
            )} */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
