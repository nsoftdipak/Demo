export default function DashboardContent() {
  return (
    <div className="p-6 bg-gray-50 h-full overflow-y-auto">
      <h2 className="text-2xl font-bold mb-1">Overview</h2>
      <p className="text-gray-600 mb-6">Welcome back! Here's what's happening today.</p>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-gray-500 text-sm">Total Students</p>
          <h3 className="text-3xl font-semibold mt-2">245</h3>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-gray-500 text-sm">Classes Today</p>
          <h3 className="text-3xl font-semibold mt-2">6</h3>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-gray-500 text-sm">Pending Tasks</p>
          <h3 className="text-3xl font-semibold mt-2">12</h3>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-gray-500 text-sm">Attendance Rate</p>
          <h3 className="text-3xl font-semibold mt-2">94%</h3>
        </div>
      </div>

      {/* Upcoming Classes */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h3 className="font-semibold mb-4">Upcoming Classes</h3>
          {[
            { subject: "Mathematics", grade: "10-A", room: "101", time: "09:00 AM" },
            { subject: "Physics", grade: "11-B", room: "Lab 2", time: "11:00 AM" },
            { subject: "Chemistry", grade: "10-C", room: "Lab 1", time: "02:00 PM" },
          ].map((cls, i) => (
            <div key={i} className="flex justify-between items-center border p-3 mb-2 rounded-md bg-orange-50">
              <div>
                <p className="font-semibold">{cls.subject}</p>
                <p className="text-sm text-gray-600">Grade {cls.grade} • Room {cls.room}</p>
              </div>
              <p className="text-orange-600 font-semibold">{cls.time}</p>
            </div>
          ))}
        </div>

        {/* Recent Activities */}
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h3 className="font-semibold mb-4">Recent Activities</h3>
          <ul className="space-y-3 text-gray-700 text-sm">
            <li>Submitted lesson plan for Mathematics <span className="block text-gray-400 text-xs">2 hours ago</span></li>
            <li>Marked attendance for Grade 10-A <span className="block text-gray-400 text-xs">4 hours ago</span></li>
            <li>Graded assignments for Physics <span className="block text-gray-400 text-xs">1 day ago</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
