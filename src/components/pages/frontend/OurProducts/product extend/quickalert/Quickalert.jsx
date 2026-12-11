
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  ShieldCheck,
  Clock,
  Ambulance,
  Video,
  ArrowRight,
  Phone,
  ChevronRight,
  Radio,
} from 'lucide-react';

const otherServices = [
  { name: 'Vehicle Barrier System and Pedestrian Barriers', path: '/products/magnetic' },
  { name: 'Intrusion / Burglary Alarm Systems', path: '/products/paradox' },
  { name: 'CCTVs', path: '/products/dahua' },
  { name: 'Detection Systems', path: '/products/gilardoni' },
  { name: 'Fire Alarm', path: '/products/detnov' },
  { name: 'Audio-Video Intercom & PA-BGM', path: '/products/honeywell' },
  { name: 'Vesda System (Aspirating Smoke Detection)', path: '/our-products/vesda/vesda-eves' },
  { name: 'Forensic Examination', path: '/products/foster-freeman' },
  { name: 'Guard Tour Systems', path: '/products/ebs' },
  { name: 'Hotel Locking Systems and Hotel Safes', path: '/products/onity' },
  { name: 'Parking Management / Parking Guidance System', path: '/products/cass' },
  { name: 'Quick Alert', path: '/products/quick-alert' },
];

const services = [
  {
    title: 'Central Monitoring Station',
    image: '/assets/image/QUICK IMG/central.jpg',
    desc: 'We ensure your safety and security through 24/7/365 alarm monitoring.',
    icon: Clock,
  },
  {
    title: 'Lifeline Ambulance',
    image: '/assets/image/QUICK IMG/ambulance.jpg',
    desc: 'Dedicated emergency medical assistance and ambulance services.',
    icon: Ambulance,
  },
  {
    title: 'CMS Remote Video Monitoring',
    image: '/assets/image/QUICK IMG/cms_remote.jpg',
    desc: 'Remote video surveillance to help protect your premises around the clock.',
    icon: Video,
  },
];

const QuickAlert = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#121214] font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">

      {/* Hero Banner */}
      <section className="relative min-h-[320px] md:min-h-[420px] flex items-center overflow-hidden bg-[#102d56]">
        <img
          src="/assets/image/QUICK IMG/247365.jpg"
          alt="QuickAlert 24/7 Central Monitoring Station"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071b35] via-[#102d56]/90 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 py-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-5 text-blue-200">
              <Radio size={20} />
              <span className="text-sm font-semibold uppercase tracking-[0.25em]">
                A Guard-All Company
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
              QUICK<span className="text-orange-500">ALERT</span>
            </h1>

            <h2 className="mt-5 text-xl md:text-3xl font-bold text-white leading-snug">
              24/7/365 Central Monitoring Station
            </h2>

            <p className="mt-4 text-gray-200 text-base md:text-lg leading-relaxed max-w-xl">
              Around-the-clock monitoring and emergency response solutions
              designed to protect your people, property, and business.
            </p>

            <NavLink
              to="/contacts"
              className="inline-flex items-center gap-3 mt-8 px-7 py-3.5 bg-[#ff5f31] hover:bg-orange-600 text-white font-bold rounded-md transition-all duration-300"
            >
              Get in Touch <ArrowRight size={18} />
            </NavLink>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-5 md:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">

          {/* Main Column */}
          <div className="lg:col-span-8 space-y-12">

            {/* Introduction */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1.5 h-9 bg-[#ff5f31] rounded-full" />
                <div>
                  <p className="text-sm font-bold text-[#ff5f31] uppercase tracking-widest">
                    About QuickAlert
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    Your Security, Our Priority
                  </h2>
                </div>
              </div>

              <div className="bg-white dark:bg-[#1e1e22] rounded-xl p-6 md:p-8 shadow-sm border border-gray-400 dark:border-gray-800">
                <p className="text-gray-600 dark:text-gray-300 leading-8 text-xl md:text-lg">
                  Quick Alert is a full-service Central Monitoring Station
                  (CMS) devoted to monitoring a range of alarms, including
                  intrusion, fire, and panic alarms. Quick Alert is a wholly
                  owned subsidiary of Guard-All Electronic Security Systems,
                  Inc. QuickAlert uses state-of-the-art equipment to monitor
                  our clients’ premises 24 hours a day nationwide from our
                  headquarters in Makati.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 ">
                  {[
                    'Central Monitoring Station',
                    'Lifeline Ambulance Service',
                    'CMS Remote Video Monitoring',
                    'Troubleshooting System',
                    'Manage the System Alarm',
                    'The Security, Our Priority',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/70 rounded-lg"
                    >
                      <ShieldCheck className="text-[#ff5f31] shrink-0 mt-1" size={20} />
                      <span className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Catalog */}
            <section className="bg-white dark:bg-[#1e1e22] rounded-xl p-5 md:p-8 shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="text-center mb-6">
                <p className="text-sm text-[#ff5f31] hover:text-[#0f48b9] font-bold uppercase tracking-widest">
                  Product Information
                </p>
                <h2 className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">
                  Quick Alert Catalog
                </h2>
              </div>

              <img
                src="/assets/image/QUICK IMG/quickie.jpg"
                alt="QuickAlert Service Catalog"
                className="w-full max-w-3xl mx-auto h-auto object-contain rounded-lg"
              />
            </section>

            {/* Services */}
            <section>
              <div className="mb-7">
                <p className="text-xl text-[#ff5f31] font-bold uppercase tracking-widest">
                  What We Offer
                </p>
                <h2 className="text-2xl md:text-4xl font-bold mt-2 text-gray-900 dark:text-white">
                  QuickAlert Services
                </h2>
                <p className="mt-3 text-gray-500 dark:text-gray-400">
                  Comprehensive monitoring and emergency response solutions
                  for your security needs. <br/>

                  
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.title}
                      className="group relative h-64 rounded-xl overflow-hidden shadow-md"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#ff5f31] text-white mb-3">
                          <Icon size={21} />
                        </div>

                        <h3 className="text-white text-lg font-bold uppercase">
                          {service.title}
                        </h3>

                        <p className="text-gray-200 text-sm mt-2 leading-relaxed">
                          {service.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Bottom CTA */}
            <section className="rounded-xl bg-[#103071dc] p-7 md:p-10 text-white">
              <h2 className="text-2xl md:text-3xl font-bold">
                Protect What Matters Most.
              </h2>
              <p className="mt-3 text-blue-100 leading-relaxed max-w-2xl">
                Let Guard-All help you find the right security and monitoring
                solution for your property or business.
              </p>

              <NavLink
                to="/contacts"
                className="inline-flex items-center gap-2 mt-6 bg-[#a59e7b44] hover:bg-[#ff5f31] hover:bg-orange-600 px-6 py-3 rounded-md font-bold transition-colors"
              >
                Contact Our Team <ArrowRight size={18} />
              </NavLink>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-7">

            {/* Other Services */}
            <div className="bg-[#aed1f3] dark:bg-[#1e1e22] rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="p-6 border-b border-gray-100 dark:border-gray-800">
                <p className="text-xl text-[#ff5f31] font-bold uppercase tracking-widest">
                  Explore
                </p>
                <h3 className="text-2xl font-bold mt-1 text-gray-900 dark:text-white">
                  Other Services
                </h3>
              </div>

              <nav className="p-3">
                {otherServices.map((service) => (
                  <NavLink
                    key={service.path}
                    to={service.path}
                    className={({ isActive }) =>
                      `flex items-center justify-between gap-3 px-4 py-3 rounded-lg text-x transition-all duration-200 group ${
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 font-bold'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-[#ff5f31]'
                      }`
                    }
                  >
                    <span>{service.name}</span>
                    <ChevronRight
                      size={16}
                      className="shrink-0 opacity-40 group-hover:opacity-100"
                    />
                  </NavLink>
                ))}
              </nav>
            </div>

            {/* Contact Card */}
            <div
              className="relative min-h-[300px] overflow-hidden rounded-xl shadow-lg bg-cover bg-center"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, rgba(7,27,53,.94), rgba(16,45,86,.85)), url('/dist/assets/image/Our Products/quickalert.jpg')",
              }}
            >
              <div className="relative z-10 p-7 flex flex-col justify-between min-h-[300px]">
                <div>
                  <div className="w-12 h-12 flex items-center justify-center bg-[#ff5f31] rounded-lg mb-5">
                    <Phone size={23} className="text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white leading-tight">
                    Secure Your Peace of Mind Today
                  </h3>

                  <p className="mt-4 text-x text-gray-200 leading-relaxed">
                    Contact Guard-All for a customized security solution
                    that protects what matters most.
                  </p>
                </div>

                <NavLink
                  to="/contacts"
                  className="flex items-center justify-center gap-2 mt-8 w-full rounded-lg bg-[#a59e7b44] hover:bg-[#ff5f31] hover:bg-orange-600 px-5 py-3.5 text-sm font-bold text-white transition-colors"
                >
                  CONTACT US TODAY <ArrowRight size={17} />
                </NavLink>
              </div>
            </div>

          </aside>
        </div>
      </main>

      {/* Footer Tags */}
      <footer className="border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-8">
          <div className="flex flex-wrap gap-3 ">
            {[
              'Access Control',
              'Intrusion Control',
              'Object Inspection',
              'Thermal Camera',
              'Vehicle Security',
            ].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full text-xs hover:text-[#ff5f31] md:text-sm font-semibold bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </footer>

    </div>
  );
};

export default QuickAlert;