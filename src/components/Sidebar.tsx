import { LayoutDashboard, Users, Clock, CreditCard, BarChart3, UserCog, Megaphone, Settings, HelpCircle, ChevronDown, Mail, FileText, Shield } from "lucide-react";
import { cn } from "./ui/utils";
import { useState } from "react";

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "members", label: "Members", icon: Users },
  { id: "attendance", label: "Attendance", icon: Clock },
  { id: "payments", label: "Payments & Plans", icon: CreditCard },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "trainers", label: "Trainers", icon: UserCog },
  { id: "marketing", label: "Marketing", icon: Megaphone },
  { id: "settings", label: "Settings", icon: Settings },
];

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 8L18.8398 9.85008C19.6133 10.6279 20 11.0168 20 11.5C20 11.9832 19.6133 12.3721 18.8398 13.1499L17 15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <path d="M7 8L5.16019 9.85008C4.38673 10.6279 4 11.0168 4 11.5C4 11.9832 4.38673 12.3721 5.16019 13.1499L7 15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <path d="M14.5 4L9.5 20" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <h1 className="text-gray-900">GymFlow</h1>
            <p className="text-gray-500 text-xs">Pro Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* Support Section */}
        <div className="pt-2 border-t border-gray-200 mt-2">
          <button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            onClick={() => setIsSupportOpen(!isSupportOpen)}
          >
            <HelpCircle className="w-5 h-5" />
            <span className="flex-1 text-left">Support</span>
            <ChevronDown className={cn(
              "w-4 h-4 transition-transform duration-200",
              isSupportOpen && "rotate-180"
            )} />
          </button>
          
          {isSupportOpen && (
            <div className="mt-1 ml-4 space-y-1">
              <button
                className="w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 text-sm"
                onClick={() => onPageChange('contact')}
              >
                <Mail className="w-4 h-4" />
                <span>Contact Us</span>
              </button>
              <button
                className="w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 text-sm"
                onClick={() => onPageChange('terms')}
              >
                <FileText className="w-4 h-4" />
                <span>Terms & Conditions</span>
              </button>
              <button
                className="w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 text-sm"
                onClick={() => onPageChange('privacy')}
              >
                <Shield className="w-4 h-4" />
                <span>Privacy Policy</span>
              </button>
            </div>
          )}
        </div>
      </nav>

      
    </aside>
  );
}