import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/authSlice";
import {
  ChevronDown,
  ChevronLeft,
  LayoutDashboard,
  Package,
  FileText,
  Settings,
  Users,
  Bell,
  MessageSquare,
  HelpCircle,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

const Sidebar = ({ activeMenu = "dashboard" }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [expandedMenu, setExpandedMenu] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const toggleMenu = (menu) => {
    setExpandedMenu(expandedMenu === menu ? null : menu);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const menuItems = [
    {
      id: "dashboard",
      label: "Trang Chủ",
      icon: LayoutDashboard,
      path: "/dashboard",
      subItems: [],
    },
    {
      id: "prescriptions",
      label: "Đơn Thuốc",
      icon: FileText,
      path: "/prescription",
      subItems: [],
    },
    {
      id: "patients",
      label: "Bệnh Nhân",
      icon: Users,
      path: "/patient",
      subItems: [],
    },
    // Only show Doctors menu for ADMIN
    ...(user?.role === "ADMIN" ? [{
      id: "doctors",
      label: "Bác Sĩ",
      icon: Users,
      path: "/doctors",
      subItems: [],
    }] : []),
    {
      id: "medicines",
      label: "Quản Lý Thuốc",
      icon: Package,
      path: "/medicines",
      subItems: [],
    },
    {
      id: "inventory",
      label: "Kho Thuốc",
      icon: Package,
      subItems: [
        { id: "list-medicines", label: "Danh Sách Thuốc" },
        { id: "medicine-groups", label: "Nhóm Thuốc" },
      ],
    },
    {
      id: "reports",
      label: "Báo Cáo",
      icon: FileText,
      path: "/reports",
      subItems: [],
    },
    {
      id: "notifications",
      label: "Thông Báo",
      icon: Bell,
      path: "/notifications",
      subItems: [],
    },
  ];

  return (
    <>
      {/* Toggle Button for Mobile */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-white text-gray-900 p-2 rounded-lg shadow-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </div>

      {/* Overlay for Mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30 cursor-pointer"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 h-screen z-40 transition-all duration-300 ease-in-out ${isOpen ? "w-64" : "w-20"
          } bg-white text-gray-900 flex flex-col border-r border-gray-200 shadow-lg`}
      >
        {/* Logo Section with Toggle Button */}
        <div className="px-6 py-6 border-b border-gray-200 flex items-center justify-between">
          {isOpen && (
            <div className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <div className="min-w-0">
                <p className="font-bold text-gray-900 text-sm truncate">
                  Pharma One
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user?.fullName || "Pharmacy Manager"}
                </p>
              </div>
            </div>
          )}

          {/* Toggle Button - Top Right */}
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="hidden lg:flex items-center justify-center p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0 cursor-pointer"
            title={isOpen ? "Collapse" : "Expand"}
          >
            {isOpen ? (
              <ChevronLeft className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </div>
        </div>

        {/* Main Menu */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto">
          {isOpen && (
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 mb-4">
              Danh Mục Chính
            </p>
          )}

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isExpanded = expandedMenu === item.id;
            const hasSubItems = item.subItems.length > 0;

            return (
              <div key={item.id}>
                <div
                  onClick={() => {
                    if (hasSubItems) {
                      toggleMenu(item.id);
                    } else if (item.path) {
                      navigate(item.path);
                    }
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg mb-2 transition-colors cursor-pointer ${activeMenu === item.id
                    ? "bg-[#7df2e8] text-gray-900 shadow-md font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                    }`}
                  title={!isOpen ? item.label : ""}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {isOpen && (
                      <span className="text-sm font-medium truncate">
                        {item.label}
                      </span>
                    )}
                  </div>
                  {isOpen && hasSubItems && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform flex-shrink-0 ${isExpanded ? "rotate-180" : ""
                        }`}
                    />
                  )}
                </div>

                {/* Submenu Items */}
                {isOpen && hasSubItems && isExpanded && (
                  <div className="ml-4 space-y-2 mb-2">
                    {item.subItems.map((subItem) => (
                      <div
                        key={subItem.id}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:text-teal-600 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4 flex-shrink-0 text-gray-400" />
                        <span className="truncate">{subItem.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="px-4 py-4 border-t border-gray-200">
          <div
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors mb-2 cursor-pointer"
            title={!isOpen ? "Get Technical Help" : ""}
          >
            <HelpCircle className="w-5 h-5 flex-shrink-0" />
            {isOpen && (
              <span className="text-sm font-medium">Hỗ Trợ Kỹ Thuật</span>
            )}
          </div>

          <div
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
            title={!isOpen ? "Logout" : ""}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span className="text-sm font-medium">Đăng Xuất</span>}
          </div>
        </div>

        {/* Footer */}
        {isOpen && (
          <div className="px-4 py-3 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Powered by Subash IT 2025
            </p>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;