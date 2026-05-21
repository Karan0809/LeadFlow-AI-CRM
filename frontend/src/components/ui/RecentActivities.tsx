export default function RecentActivities() {

  const activities = [
    "Rahul Sharma converted to customer",
    "Proposal sent to TechNova",
    "Meeting scheduled with Infosys",
    "Reminder completed for client follow-up",
  ];

  return (

    <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

      <h2 className="text-2xl font-bold mb-6">
        Recent Activities
      </h2>

      <div className="space-y-5">

        {activities.map((activity, index) => (

          <div
            key={index}
            className="border-b border-slate-100 pb-4"
          >

            <p className="font-medium">
              {activity}
            </p>

            <span className="text-sm text-slate-400">
              2 hours ago
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}