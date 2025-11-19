import { Bell } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const notifications = [
    { id: 1, message: "New member joined: Rahul" },
    { id: 2, message: "Payment received: ₹999" },
    { id: 3, message: "Trainer marked attendance" },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-full hover:bg-gray-100 transition"
      >
        <Bell className="w-6 h-6 text-gray-700" />
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-[380px] bg-white border shadow-xl rounded-xl p-4 max-h-[500px] overflow-y-auto z-50">
          <h4 className="font-semibold text-gray-900 mb-3">Notifications</h4>

          {notifications.map((n) => (
            <div key={n.id} className="p-3 bg-gray-50 rounded-lg mb-3">
              <p className="text-gray-900 font-medium">{n.message}</p>
              <p className="text-xs text-gray-500">2 min ago</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
