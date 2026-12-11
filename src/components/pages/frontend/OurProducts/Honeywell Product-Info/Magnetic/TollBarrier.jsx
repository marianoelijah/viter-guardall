import React from 'react';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';
import { NavLink } from 'react-router-dom';


const TollBarrier = () => {
  const specs = [
    { label: "Barrier width", values: ["max. 3.0 m", "max. 3.0 m", "max. 3.0 m", "max. 3.0 m", "max. 3.2 m (with 2 barriers)"] },
    { label: "Opening/closing time", values: ["1.3 s", "0.9 s", "0.7 s", "0.6 s", "0.3 s"] },
    { label: "Power consumption", values: ["max. 55 W", "max. 95 W", "max. 225 W", "max. 320 W", "max. 450 W"] },
    { label: "Weight", values: ["approx. 42 kg", "approx. 42 kg", "approx. 43 kg", "approx. 44 kg", "approx. 44 kg"] },
    { label: "Standard Colour", values: ["RAL 2000", "RAL 2000", "RAL 2000", "RAL 2000", "RAL 2000"] },
    { label: "Barrier Boom", values: ["3 models available", "3 models available", "3 models available", "3 models available", "2 models available"] },
    { label: "Control System", values: ["3 models available", "3 models available", "3 models available", "2 models available", "2 model available"] },
  ];

  return (
    <>
    <Header />
    <div className="bg-gray-100 dark:bg-[#121214] min-h-screen font-sans text-slate-800 dark:text-gray-200 transition-colors duration-300">
      <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-4 text-center transition-colors duration-300">
        <h1 className="text-5xl md:text-5xl font-bold max-w-5xl mx-auto leading-tight">
           Toll Barrier
        </h1>
      </header>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
        {/* Main Content Area */}
        <main className="flex-1  p-6 md:p-10 shadow-sm rounded-sm mt-20">
          <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-1-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
            Designed for toll areas, these gate barriers are fast and efficient.
          </p>
          
          <section className="mb-8">
            <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
              Product Description:
            </h2>
            <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-1-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
              Rapid, reliable, and economical processing of road users is essential when collecting toll charges at bridges, tunnels and on roads. 
              Toll barriers from Magnetic have been specially designed for this situation. The innovative MHTM™ drive at the heart of the barriers 
              is characterized by its speed, lack of maintenance and energy efficiency...
            </p>
            <span className=''>
            </span>
          </section>

          <section className="mb-8">
            <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
              Product Features:
            </h2>
            <ul className="list-disc pl-6 text-gray-800 dark:text-gray-300 text-[17px] space-y-1 mb-8">
              <li>Opening and closing times down to 0.3 s</li>
              <li>Very low operating costs thanks to efficient and long-lived MHTM™ drive</li>
              <li>Highly user-friendly and with optimum accessibility</li>
              <li>Prizewinning design: German Design Award 2014 and Red Dot Design Award 2012</li>
              <li>Designed for 10 million opening and closing cycles</li>
            </ul>
          </section>

          {/* Technical Specifications Table */}
          <section className="overflow-x-auto">
            <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
              Technical Specifications:
            </h2>
            <table className="w-full border-collapse border border-black dark:border-gray-200  text-xs md:text-sm">
              <thead className="bg-gray-00">
                <tr>
                  <th className="border border-black dark:border-gray-200 text-black  p-2 "></th>
                  {["Toll", "Toll Pro", "Toll Pro 2", "Toll HighSpeed", "Toll HighSpeed 2"].map(model => (
                    <th key={model} className="border border-black dark:border-gray-200 text-black dark:text-blue-500 text-center text-[15px] p-2 font-bold">{model}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {specs.map((row, idx) => (
                  <tr key={idx}>
                    <td className="border border-black dark:border-gray-200 text-black dark:text-blue-500 text-[15px]  p-2 font-bold">
                      {row.label}
                    </td>
                    {row.values.map((val, vIdx) => (
                      <td key={vIdx} className="border border-black dark:border-gray-200 text-[15px] text-black dark:text-white text-center p-2">
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
                {/* Span rows */}
                <tr>
                  <td className="border border-black dark:border-gray-200 text-[15px] p-2 font-bold text-black dark:text-blue-500">
                    Drive technology
                  </td>
                  <td colSpan="5" className="border border-black dark:border-gray-200  p-2 text-center">
                    MHTM™
                  </td>
                </tr>
                <tr>
                  <td className="border border-black dark:border-gray-200  p-2 text-[15px] text-black dark:text-blue-500 font-bold">
                    Voltage
                  </td>
                  <td colSpan="5" className="border border-black dark:border-gray-200  p-2 text-[15px] text-center">
                    85 – 264 VAC, 50/60 Hz
                  </td>
                </tr>
                 <tr>
                  <td className="border border-black dark:border-gray-200  p-2 text-[15px] text-black font-bold dark:text-blue-500">
                    Duty cycle
                  </td>
                  <td colSpan="5" className="border border-black dark:border-gray-200  p-2 text-[15px] text-center">
                    100 %
                  </td>
                </tr>
                 <tr>
                  <td className="border border-black dark:border-gray-200  p-2 text-[15px] text-black font-bold dark:text-blue-500">
                    Housing dimensions (W x D x H)
                  </td>
                  <td colSpan="5" className="border border-black dark:border-gray-200  p-2 text-[15px] text-center">
                    315 x 360 x 1115 mm
                  </td>
                </tr>
                 <tr>
                  <td className="border border-black dark:border-gray-200  p-2 text-[15px] text-black dark:text-blue-500 font-bold">
                    Enclosure rating
                  </td>
                  <td colSpan="5" className="border border-black dark:border-gray-200  p-2 text-[15px] text-center">
                    IP 54
                  </td>
                </tr>
                 <tr>
                  <td className="border border-black dark:border-gray-200  p-2 text-[15px] text-black dark:text-blue-500 font-bold">
                    Temperature range
                  </td>
                  <td colSpan="5" className="border border-black dark:border-gray-200  p-2 text-[15px] text-center">
                    −30 to +55 °C
                  </td>
                </tr>
                 <tr>
                  <td className="border border-black dark:border-gray-200  p-2 text-[15px] text-black dark:text-blue-500 font-bold">
                    MCBF
                  </td>
                  <td colSpan="5" className="border border-black dark:border-gray-200  p-2 text-[15px] text-center">
                    10 Mil
                  </td>
                </tr>
                 <tr>
                  <td colSpan="6" className="border border-black dark:border-gray-200 font-bold dark:text-blue-700 p-2 text-[17px] text-center">
                    FEATURES
                  </td>
                </tr>
                 <tr>
                  <td className="border border-black dark:border-gray-200  p-2 text-[15px] text-black dark:text-blue-500 font-bold">
                    Number of digital inputs
                  </td>
                  <td colSpan="5" className="border border-black dark:border-gray-200  p-2 text-[15px] text-center">
                    8
                  </td>
                </tr>
                <tr>
                  <td className="border border-black dark:border-gray-200  p-2 text-[15px] text-black dark:text-blue-500 font-bold">
                    Input with test for safety light barrier / laser scanner
                  </td>
                  <td colSpan="5" className="border border-black dark:border-gray-200  p-2 text-[15px] text-center">
                    1
                  </td>
                </tr>
                <tr>
                  <td className="border border-black dark:border-gray-200  p-2 text-[15px] text-black dark:text-blue-500 font-bold">
                    Number of relay / digital outputs
                  </td>
                  <td colSpan="5" className="border border-black dark:border-gray-200  p-2 text-[15px] text-center">
                    6/4
                  </td>
                </tr>
                <tr>
                  <td className="border border-black dark:border-gray-200  p-2 text-[15px] text-black dark:text-blue-500 font-bold">
                    Closing speed
                  </td>
                  <td colSpan="5" className="border border-black dark:border-gray-200  p-2 text-[15px] text-center">
                    Adjustable
                  </td>
                </tr>
              </tbody>
              
            </table>
          </section>

          <div className="mt-10 pt-6 border-t border-gray-200">
             <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">MAGNETIC</span>
          </div>

          {/* Social Share Footer */}
          <SocialShare title="Check out this product!" />
          
        </main>

        {/* Sidebar */}
        <aside className="w-full lg:w-72 space-y-6 mt-20">
          <div className="bg-gray-300 dark:bg-[#1e1e22] p-6 rounded shadow-sm border border-gray-400 dark:border-gray-800 transition-colors duration-300">
            <h3 className="font-bold text-black dark:text-blue-400 text-x mb-4 border-b border-black  dark:border-gray-700 pb-2 transition-colors">
              More By MAGNETIC
            </h3>
            <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                 <NavLink to="/our-products/onity/directkey-with-serene" className='block'>
                    <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>Onity DirectKey with Serene</li>
                </NavLink>
                 <NavLink to="/our-products/detnov/addressable-sounder" className='block'>
                    <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>MAD-401 and MAD-402 Series Modules</li>
                </NavLink>
                 <NavLink to="/our-products/acti/bay-raid-backmount-standalone" className='block'>
                    <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>INR 415 256-Channel RAID Standalone</li>
                </NavLink>
                 <NavLink to="/our-products/acti/channel-tower-strandalone" className='block'>
                    <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>GNR 340 100-Channel Tower NVR</li>
                </NavLink>
                 <NavLink to="/our-products/acti/bay-raid-backmount-standalone" className='block'>
                    <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>INR 415 256-Channel RAID Standalone</li>
                </NavLink>
                 <NavLink to="/our-products/acti/channel-tower-strandalone" className='block'>
                    <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>GNR 340 100-Channel Tower NVR</li>
                </NavLink>
             </ul>
          </div>

{/* Blue CTA Card */}
          <div 
              className="relative min-h-[240px] overflow-hidden rounded-2xl p-8 text-white shadow-md bg-cover bg-center bg-blend-multiply bg-blue-900/85"
              style={{ backgroundImage: "url('/assets/image/Our%20Products/quickalert.jpg')" }}
            >
              <div className="relative z-10 max-w-3xl">
                <h3 className="mb-4 text-2xl font-bold leading-tight tracking-wide">
                  Secure Your Peace Of Mind Today
                </h3>
                
                <p className="mb-6 text-sm md:text-base text-gray-200 font-medium leading-relaxed">
                  Contact Guard-All now for a customized security solution that protects what matters most.
                </p>

                <NavLink 
                  to="/contacts" 
                  className="inline-block w-full rounded-xl bg-[#0f3e90] px-6 py-3 text-center text-sm font-semibold tracking-wider text-white transition-colors hover:bg-[#ff5f31] sm:w-auto"
                >
                  CONTACT US TODAY
                </NavLink>
              </div>
            </div>
        </aside>

      </div>
    </div>
    <Footer />
    </>
  );
};

export default TollBarrier;