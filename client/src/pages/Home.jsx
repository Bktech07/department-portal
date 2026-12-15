
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Megaphone,
  ClipboardList,
  Search,
  GraduationCap,
  BookOpenCheck,
  LogIn,
  UserPlus
} from "lucide-react";

export default function Home() {
  const portals = [
    {
      icon: GraduationCap,
      badge: "Students",
      title: "Student Portal",
      description:
        "Sign in to access your academic profile and track service requests, or create a new student account.",
      loginTo: "/student/login",
      loginLabel: "Student Login",
      registerTo: "/student/register",
      registerLabel: "Register Account"
    },
    {
      icon: BookOpenCheck,
      badge: "Academic Staff",
      title: "Lecturer Portal",
      description:
        "Access your lecturer dashboard, staff details, and official departmental announcements.",
      loginTo: "/lecturer/login",
      loginLabel: "Lecturer Login"
    }
  ];

  const features = [
    {
      icon: Megaphone,
      title: "Department Announcements",
      description: "Access important academic updates and departmental news.",
      link: "/announcements"
    },
    {
      icon: ClipboardList,
      title: "Student Services",
      description: "Submit academic enquiries and other service requests.",
      link: "/submit-request"
    },
    {
      icon: Search,
      title: "Track Your Requests",
      description: "Monitor the progress of your submitted requests.",
      link: "/track-request"
    }
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-brand-900 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-blue-200 mb-6">
              <GraduationCap size={25} />
              <span className="text-sm font-semibold tracking-wider">
                UNIVERSITY DEPARTMENT SERVICES
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Welcome to the Department Portal
            </h1>

            <p className="text-blue-100 mt-6 text-lg leading-8">
              Your centralized platform for departmental information,
              announcements and student support services.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <Link
                to="/submit-request"
                className="bg-white text-brand-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50"
              >
                Submit a Request
                <ArrowRight className="inline ml-2" size={18} />
              </Link>

              <Link
                to="/announcements"
                className="border border-white/50 px-6 py-3 rounded-lg hover:bg-white/10"
              >
                View Announcements
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="portal-access-heading"
        className="bg-slate-100 border-b border-slate-200 py-16 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
              Role-Based Access
            </span>

            <h2
              id="portal-access-heading"
              className="text-3xl font-bold text-slate-900 mt-4"
            >
              Portal Login Selection
            </h2>

            <p className="text-slate-600 mt-3">
              Select the portal corresponding to your university role to sign in
              or create a student account.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-7">
            {portals.map((portal) => {
              const Icon = portal.icon;

              return (
                <div
                  key={portal.title}
                  className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="bg-blue-50 text-blue-600 w-14 h-14 rounded-xl flex items-center justify-center">
                        <Icon size={28} />
                      </div>

                      <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                        {portal.badge}
                      </span>
                    </div>

                    <h3 className="font-bold text-xl text-slate-900 mt-6">
                      {portal.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-6 mt-3">
                      {portal.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-slate-100 flex flex-col gap-3">
                    <Link
                      to={portal.loginTo}
                      className="w-full inline-flex items-center justify-center gap-2 bg-brand-900 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold text-sm transition"
                    >
                      <LogIn size={17} />
                      {portal.loginLabel}
                    </Link>

                    {portal.registerTo && (
                      <Link
                        to={portal.registerTo}
                        className="w-full inline-flex items-center justify-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-lg font-medium text-sm transition"
                      >
                        <UserPlus size={17} />
                        {portal.registerLabel}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            Our Online Services
          </h2>

          <p className="text-slate-500 mt-3">
            Access essential departmental services from anywhere.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.link}
                className="bg-white p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition group"
              >
                <div className="bg-blue-50 text-blue-600 w-14 h-14 rounded-xl flex items-center justify-center">
                  <Icon size={28} />
                </div>

                <h3 className="font-bold text-xl mt-6">
                  {item.title}
                </h3>

                <p className="text-slate-500 leading-7 mt-3">
                  {item.description}
                </p>

                <span className="text-blue-600 font-semibold inline-flex items-center gap-2 mt-6">
                  Explore <ArrowRight size={17} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
