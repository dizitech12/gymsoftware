import { useState } from "react";
import { Search, Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { NotificationDropdown } from "./notifications/NotificationDropdown";

export function TopNav() {
  const [openNotif, setOpenNotif] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 relative">

      <div className="flex items-center justify-between px-8 py-4">

        {/* SEARCH BAR */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search members or payments..."
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl 
              focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-3 ml-4 relative">

          {/* 🔔 Bell Icon */}
          <button
            onClick={() => setOpenNotif(!openNotif)}
            className="relative p-2 rounded-xl hover:bg-gray-100 transition"
          >
            <Bell className="w-6 h-6 text-gray-700" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Notification Panel */}
          {openNotif && (
            <div className="absolute right-0 top-12 z-[9999]">
              <NotificationDropdown />
            </div>
          )}

          {/* USER PROFILE */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <Avatar>
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" />
              <AvatarFallback>GR</AvatarFallback>
            </Avatar>
            <div className="hidden md:block">
              <p className="text-gray-900">Girish</p>
              <p className="text-gray-500 text-xs">Gym Owner</p>
            </div>
          </div>

        </div> {/* ← THIS WAS THE MISSING FIX */}

      </div>
    </header>
  );
}
