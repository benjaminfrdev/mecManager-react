import React from "react";
import Sidebar from "../components/common/SideBar";
import Navbar from "../components/common/Header";

export default function MainLayout({ children, activeMenu = "dashboard" }) {
  return (
    <>
      <div className="h-screen flex bg-gray-50">
        {/* SideBar */}
        <Sidebar activeMenu={activeMenu} />

        {/* Main Content */}

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Navbar */}
          <Navbar
            userGreeting="Good Morning"
            userName="Subash"
            userRole="Super Admin"
            date="18 January 2025"
            time="22:40:04"
          />

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto p-6">
            {children || (
              <div className="bg-white rounded-lg p-8 shadow-sm">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">
                  Welcome to My HomePage Pharmacy
                </h1>
                <p className="text-gray-600">The Idea Presented in React</p>
              </div>
            )}
          </main>
        </div>
      </div>
      ;
    </>
  );
}
