
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Megaphone,
  ClipboardList,
  Search,
  GraduationCap
} from "lucide-react";

export default function Home() {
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
