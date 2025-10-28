"use client";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTachometerAlt,
  faBookOpen,
  faClipboardList,
  faChartLine,
  faFileAlt,
  faUsers,
  faClipboardCheck,
  faCalendarAlt,
  faQuestionCircle,
  faCog,
  faLifeRing,
} from "@fortawesome/free-solid-svg-icons";

const iconMap: Record<string, any> = {
  LayoutDashboard: faTachometerAlt,
  BookOpen: faBookOpen,
  ClipboardList: faClipboardList,
  Activity: faChartLine,
  FileText: faFileAlt,
  Users: faUsers,
  ClipboardCheck: faClipboardCheck,
  Calendar: faCalendarAlt,
  HelpCircle: faQuestionCircle,
  Settings: faCog,
  LifeBuoy: faLifeRing,
};

export default function Sidebar() {
  const [menu, setMenu] = useState<{ name: string; icon: string }[]>([]);

  useEffect(() => {
    fetch("/data/menu.json")
      .then((res) => res.json())
      .then(setMenu)
      .catch((err) => console.error("Error loading menu.json:", err));
  }, []);

  return (
    <div className="w-64 bg-white border-r h-screen flex flex-col justify-between p-4">
      <div>
        <div className="flex items-center mb-8">
          <div className="bg-orange-500 text-white rounded-full p-3 mr-2">
            <FontAwesomeIcon icon={faBookOpen} size="lg" />
          </div>
          <h2 className="font-semibold text-lg">Teacher Portal</h2>
        </div>

        <ul className="space-y-2">
          {menu.map((item, i) => {
            const icon = iconMap[item.icon] || faQuestionCircle;
            return (
              <li
                key={i}
                className="flex items-center p-2 text-gray-700 hover:bg-orange-100 rounded-lg cursor-pointer"
              >
                <FontAwesomeIcon
                  icon={icon}
                  className="mr-3 text-gray-600"
                  size="sm"
                />
                <span>{item.name}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="text-sm text-gray-400 text-center">© 2025</p>
    </div>
  );
}
