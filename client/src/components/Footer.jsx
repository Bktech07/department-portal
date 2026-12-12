
import { GraduationCap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-5 py-8 text-center">
        <div className="flex justify-center items-center gap-2 mb-3">
          <GraduationCap />
          <span className="font-semibold">
            University Department Portal
          </span>
        </div>

        <p className="text-sm text-blue-200">
          Student Information & Helpdesk System
        </p>

        <p className="text-xs text-slate-400 mt-4">
          © {new Date().getFullYear()} Department Portal.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}
