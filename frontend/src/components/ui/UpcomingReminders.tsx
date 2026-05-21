export default function UpcomingReminders() {

  const reminders = [
    "Follow-up with TCS",
    "Send proposal to HCL",
    "Demo meeting with startup founder",
  ];

  return (

    <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

      <h2 className="text-2xl font-bold mb-6">
        Upcoming Reminders
      </h2>

      <div className="space-y-5">

        {reminders.map((reminder, index) => (

          <div
            key={index}
            className="flex items-center justify-between border-b border-slate-100 pb-4"
          >

            <div>

              <p className="font-semibold">
                {reminder}
              </p>

              <p className="text-sm text-slate-400">
                Tomorrow
              </p>

            </div>

            <span className="badge badge-warning">
              Pending
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}