import { Bell, Moon, ChevronDown } from "lucide-react";

export default function Topbar() {
  return (
    <div className="flex justify-between items-center px-6 py-3 bg-white border-b">
      <h1 className="text-xl font-semibold">Teacher Dashboard</h1>
      <div className="flex items-center gap-4">
        <button className="border px-3 py-1 rounded-md flex items-center gap-1 text-sm">
          Work Activity <ChevronDown size={16} />
        </button>
        <Moon className="text-gray-600 cursor-pointer" />
        <Bell className="text-gray-600 cursor-pointer" />
        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-semibold">JD</div>
      </div>
    </div>
  );
}
