import React from 'react';
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  Building2,
  ChartNoAxesCombined,
  FileBarChart,
  ShieldCheck,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  TrendingUp
} from 'lucide-react';

export default function LandingPage({ onLogin, onRegister }) {
  const features = [
    {
      icon: LayoutDashboard,
      title: 'Placement Dashboard',
      description: 'Explore an overview of placement activities and key performance indicators.'
    },
    {
      icon: Users,
      title: 'Student Insights',
      description: 'Explore student profiles, academic details, and placement-related information.'
    },
    {
      icon: Building2,
      title: 'Company & Drive Tracking',
      description: 'View recruiting companies, placement drives, and application information.'
    },
    {
      icon: ChartNoAxesCombined,
      title: 'Analytics & Trends',
      description: 'Understand placement patterns through department and company analytics.'
    },
    {
      icon: FileBarChart,
      title: 'Reports',
      description: 'Explore placement reports and summaries in one organized platform.'
    },
    {
      icon: ShieldCheck,
      title: 'Role-Based Access',
      description: 'Secure access for administrators, placement officers, and viewers.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F3F1E9] text-[#142B36]">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#F3F1E9]/95 backdrop-blur border-b border-[#DFE4DC]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-2">
            <div className="bg-[#16866A] p-2 rounded-xl">
              <GraduationCap className="text-white" size={25} />
            </div>

            <span className="text-xl font-extrabold tracking-tight">
              Placement<span className="text-[#16866A]">IQ</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onLogin}
              className="px-4 py-2 text-sm font-semibold hover:text-[#16866A] transition"
            >
              Login
            </button>

            <button
              onClick={onRegister}
              className="px-5 py-2.5 rounded-xl bg-[#16866A] text-white text-sm font-bold hover:bg-[#116B55] transition"
            >
              Sign Up
            </button>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E3F1EB] text-[#16866A] text-xs font-bold uppercase tracking-wider mb-7">
              <span className="w-2 h-2 rounded-full bg-[#16866A]" />
              Student Placement Analytics System
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Turning Placement Data Into
              <span className="text-[#16866A]"> Better Insights.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              PlacementIQ is a centralized platform designed to explore
              student placement information, understand recruitment trends,
              and make placement data easier to analyze.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <button
                onClick={onRegister}
                className="px-7 py-3.5 rounded-xl bg-[#16866A] text-white font-bold flex items-center gap-2 hover:bg-[#116B55] transition shadow-lg shadow-[#16866A]/15"
              >
                Get Started
                <ArrowRight size={18} />
              </button>

              <button
                onClick={onLogin}
                className="px-7 py-3.5 rounded-xl border border-[#142B36]/20 font-bold hover:bg-white transition"
              >
                Sign In
              </button>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-[#16866A]" />
                Role-based access
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp size={17} className="text-[#16866A]" />
                Data-driven insights
              </div>
            </div>
          </div>

          {/* Dashboard Illustration */}
          <div className="relative">
            <div className="absolute -top-8 -right-5 w-40 h-40 bg-[#D9A441]/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-8 -left-5 w-40 h-40 bg-[#16866A]/20 rounded-full blur-3xl" />

            <div className="relative bg-[#142B36] rounded-3xl p-6 sm:p-8 shadow-2xl">

              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">
                    PlacementIQ
                  </p>
                  <h2 className="text-white text-xl font-bold mt-1">
                    Analytics Overview
                  </h2>
                </div>

                <div className="p-3 rounded-xl bg-white/10">
                  <BarChart3 className="text-[#D9A441]" size={25} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/10 rounded-2xl p-4">
                  <Users className="text-[#D9A441] mb-3" size={22} />
                  <p className="text-xs text-slate-400">Student Records</p>
                  <p className="text-2xl text-white font-extrabold mt-1">1000+</p>
                </div>

                <div className="bg-white/10 rounded-2xl p-4">
                  <BriefcaseBusiness className="text-[#16866A] mb-3" size={22} />
                  <p className="text-xs text-slate-400">Placement Insights</p>
                  <p className="text-2xl text-white font-extrabold mt-1">Analytics</p>
                </div>
              </div>

              <div className="bg-white/10 rounded-2xl p-5">
                <div className="flex justify-between items-center mb-5">
                  <p className="text-sm text-white font-semibold">
                    Data Analysis
                  </p>
                  <span className="text-xs text-[#D9A441]">Visual Insights</span>
                </div>

                <div className="flex items-end gap-3 h-36">
                  {[45, 70, 55, 85, 65, 95, 75].map((height, index) => (
                    <div key={index} className="flex-1 flex flex-col justify-end h-full">
                      <div
                        className="w-full rounded-t-lg bg-[#16866A]"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ))}
                </div>

                <div className="flex justify-between text-[10px] text-slate-400 mt-3">
                  <span>Department</span>
                  <span>Placement Trends</span>
                </div>
              </div>

              <p className="text-center text-xs text-slate-400 mt-6">
                Explore placement data through one platform
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Introduction */}
      <section className="bg-white border-y border-[#DFE4DC] py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#16866A]">
            About PlacementIQ
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
            One Platform. Clearer Placement Insights.
          </h2>

          <p className="text-slate-600 leading-relaxed mt-5 max-w-3xl mx-auto">
            PlacementIQ brings placement-related information together
            to help users explore student records, company activity,
            recruitment progress, and analytical reports. It aims to
            make placement information more organized, accessible,
            and easier to understand.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#16866A]">
            Platform Features
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
            Explore What PlacementIQ Offers
          </h2>

          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Access different areas of placement information through
            a single organized system.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="bg-white border border-[#DFE4DC] rounded-2xl p-7 hover:border-[#16866A]/50 hover:shadow-lg transition"
              >
                <div className="w-12 h-12 rounded-xl bg-[#E3F1EB] flex items-center justify-center mb-5">
                  <Icon size={24} className="text-[#16866A]" />
                </div>

                <h3 className="text-lg font-bold mb-3">
                  {feature.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto bg-[#142B36] rounded-3xl px-7 py-12 sm:p-14 text-center">
          <p className="text-[#D9A441] text-xs font-bold uppercase tracking-[0.2em]">
            Start Exploring
          </p>

          <h2 className="text-3xl sm:text-4xl text-white font-extrabold mt-4">
            Make Placement Information More Meaningful.
          </h2>

          <p className="text-slate-300 mt-4 max-w-2xl mx-auto">
            Create an account to explore dashboards, placement analytics,
            and reports.
          </p>

          <button
            onClick={onRegister}
            className="mt-8 px-7 py-3.5 rounded-xl bg-[#D9A441] text-[#142B36] font-extrabold hover:bg-[#E8B957] transition inline-flex items-center gap-2"
          >
            Create Your Account
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#DFE4DC] py-7">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-extrabold">
            Placement<span className="text-[#16866A]">IQ</span>
          </p>

          <p className="text-xs text-slate-500 text-center">
            Student Placement Analytics System · Placement data made easier to explore.
          </p>
        </div>
      </footer>

    </div>
  );
}