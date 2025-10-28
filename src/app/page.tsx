export default function Home() {
  return (
    <div className="container mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard title="Total Students" value="1,254" change="+12%" icon="people" color="blue" />
        <StatCard title="Total Teachers" value="48" change="+5%" icon="person" color="green" />
        <StatCard title="Classes" value="24" change="+2" icon="class" color="purple" />
        <StatCard title="Attendance" value="94%" change="+3%" icon="event_available" color="orange" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Recent Activity</h3>
            <button className="text-sm text-orange-600 hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            <ActivityItem title="New student enrolled" time="2 hours ago" icon="person_add" />
            <ActivityItem title="New assignment added" time="5 hours ago" icon="assignment" />
            <ActivityItem title="Exam results published" time="1 day ago" icon="assignment_turned_in" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Upcoming Events</h3>
          <div className="space-y-4">
            <EventItem title="Parent-Teacher Meeting" date="Tomorrow, 10:00 AM" location="Auditorium" />
            <EventItem title="Sports Day" date="Friday, 9:00 AM" location="School Ground" />
            <EventItem title="Monthly Test" date="Next Monday, 11:00 AM" location="Classrooms" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, icon, color }: any) {
  const colorMap: any = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    orange: 'bg-orange-100 text-orange-600',
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
      <div className="flex justify-between">
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-1">{value}</h3>
          <p className={`text-sm mt-2 ${change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
            {change} from last month
          </p>
        </div>
        <div className={`w-12 h-12 rounded-full ${colorMap[color]} flex items-center justify-center`}>
          <span className="material-icons">{icon}</span>
        </div>
      </div>
    </div>
  );
}

function ActivityItem({ title, time, icon }: any) {
  return (
    <div className="flex items-start">
      <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-full mr-3">
        <span className="material-icons text-gray-600 dark:text-gray-300 text-lg">{icon}</span>
      </div>
      <div>
        <p className="font-medium text-gray-800 dark:text-gray-200">{title}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{time}</p>
      </div>
    </div>
  );
}

function EventItem({ title, date, location }: any) {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700 pb-3 last:border-0">
      <h4 className="font-medium text-gray-800 dark:text-gray-200">{title}</h4>
      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
        <span className="material-icons text-sm mr-1">schedule</span>
        <span className="mr-3">{date}</span>
        <span className="material-icons text-sm mr-1">location_on</span>
        <span>{location}</span>
      </div>
    </div>
  );
}
