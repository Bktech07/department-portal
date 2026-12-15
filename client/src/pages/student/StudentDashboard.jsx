
import {
  GraduationCap,
  Mail,
  BookOpen,
  CalendarDays,
  IdCard
} from "lucide-react";

export default function StudentDashboard() {
  const user = JSON.parse(
    sessionStorage.getItem("studentUser") || "{}"
  );

  const profileItems = [
    {
      label: "Registration Number",
      value: user.registration_number || "Not available",
      icon: IdCard
    },
    {
      label: "Course",
      value: user.course || "Not available",
      icon: BookOpen
    },
    {
      label: "Year of Study",
      value: user.year_of_study
        ? `Year ${user.year_of_study}`
        : "Not available",
      icon: CalendarDays
    },
    {
      label: "Email Address",
      value: user.email || "Not available",
      icon: Mail
    }
  ];

  return (
    <div className="space-y-6">

      <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-2xl p-7 text-white">
        <div className="flex items-center gap-3 mb-4">
          <GraduationCap size={35} />

          <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
            Student Portal
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold">
          Welcome, {user.name || "Student"}!
        </h1>

        <p className="text-blue-100 mt-2">
          Manage your department information and access student services.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-800">
          My Academic Profile
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Your registered student information.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {profileItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="bg-white border rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                  <Icon size={21} />
                </div>

                <p className="text-sm text-slate-500">
                  {item.label}
                </p>
              </div>

              <p className="font-semibold text-slate-800 break-words">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="bg-white border rounded-xl p-6 shadow-sm">
        <h2 className="font-bold text-slate-800 mb-2">
          Department Services
        </h2>

        <p className="text-sm text-slate-600">
          You can currently access public department announcements
          and submit service requests through the department homepage.
        </p>
      </div>

    </div>
  );
}
