import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';


const PGS = () => {

  return (
    <>
    <Header />
     <div className="bg-gray-100 dark:bg-[#121214] min-h-screen font-sans text-slate-800 dark:text-gray-200 transition-colors duration-300">
      {/* Header Banner */}
      <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-4 text-center transition-colors duration-300">
        <h1 className="text-5xl md:text-5xl font-bold max-w-4xl mx-auto leading-tight">
          PGS Software
        </h1>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto bg-gray-200 dark:bg-[#1e1e22] border border-transparent dark:border-gray-800 transition-colors shadow-lg my-10 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Left Column: Product Info */}
          <div className="lg:col-span-3">
            <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               PGS Software is a centralized parking management application designed to monitor, manage and display real time parking space 
               availability within parking facilities. It collects occupancy data from connected parking sensors and controllers, process the 
               information, and updates parking guidance displays to help motorists locate vacant parking spaces quickly.
            </p>
            <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               The software provides parking operators with a centralized interface for monitoring parking occupancy, managing parking zones, 
               and overseeing system operators. By automating parking space monitoring and guidance, it helps reduce traffic congestion, minimize 
               vehicle search time, and improve overall parking facility efficiency.
            </p>


            <section className="mb-8">
              <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                Product Description:
              </h2>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Parking Guidance software controls LED display, guide driver find empty space quickly, improve the utilization rate of parking 
               lots, optimize the parking environment and improve customer satisfaction.
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               The software can display every sensor and LED display state, shows the occupation of the parking spaces in real-time, count the 
               occupied parking spaces, the empty spaces. Statistics within the period of vehicle into the number of vehicles entering or 
               leaving, to facilitate management of the yard monitoring and management.
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                It calculate the usage of parking space every hour, day and month etc. Calculate the parking time after the car parked on the 
                parking space. It has a multi-level permission control functions to facilitate the manage and confidentiality of relevant 
                information. 
              </p>

               <h2 className="bg-gray-300 dark:bg-[#1e1e22] mt-5 p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl mb-3 text-black dark:text-blue-400 transition-colors">
                Product Features:
               </h2>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Real-Time Parking Management: Displays current parking space occupancy and availability
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Centralized System Management: Monitors connected parking sensors, node controllers, and display devices.
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Parking Space Management: Organizes parking spaces into designated zones and areas
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Dynamic Parking Guidance: Updates electronic displays based on real-time parking availability
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Occupancy Monitoring: Tracks vacant and occupoid parking spaces
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Multi-Zone Management: Suppports monitoring of different parking areas and levels
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                System Status Monitoring: Helps operators identify communication and equipment issues
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Parking Data Management: Provides parking occupancy information for operational monitoring
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Hardware Integration: Works with compatible parking sensors, controllers, and indoor or outdoor displays.
              </p>
            </section>


            {/* Technical Specifications Table */}
            <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-5 transition-colors">
              Technical Specification:
            </h2>
            <div className="border border-gray-500 dark:border-gray-700 rounded-sm overflow-x-auto mb-8">
              <table className="w-full text-[15px] text-left border-collapse ">
                
                <tbody className="text-gray-800 dark:text-gray-300">
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Product Name:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      PGS Software
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Product Type:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Parking Guidance and Monitoring System
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                     Platform:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      PC-Based Software
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Primary Function:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                     Parking space monitoring and guidance
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Parking Monitoring:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Real-time occupancy monitoring
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Device Integration:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Ultrasonic sensors and node controllers
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Display Integration:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Indoor and Outdoot parking guidance displays
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Data Processing:  
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Parking occupancy information
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                     Deployment:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Parking management server / workstation
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            
             
            {/* Tags & Social */}
           <div className="flex flex-wrap gap-3 mb-8 mt-10">
              <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">
                CASS
              </span>
              
              <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">
                Parking Management Systems
              </span>
            </div>

            {/* SHARE SECTION */}
            <SocialShare title="Check out this product!" />

          </div>

          {/* Right Column: Sidebar */}
          <div className="lg:col-span-1 space-y-8">
              <div className="bg-gray-300 dark:bg-[#1e1e22] p-6 rounded shadow-sm border border-gray-400 dark:border-gray-800 transition-colors duration-300">
            <h3 className="font-bold text-black dark:text-blue-400 text-xl mb-4 border-b border-black dark:border-gray-700 pb-2 transition-colors">
              More By CASS
            </h3>
            <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                <NavLink to="/our-products/onity/directkey-with-serene" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>
                    Onity DirectKey with Serene
                  </li>
                </NavLink>
                <NavLink to="/our-products/detnov/addressable-PGS" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>
                    MAD-401 and MAD-402 Series Modules
                  </li>
                </NavLink>
                <NavLink to="/our-products/acti/bay-raid-backmount-standalone" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>
                    INR 415 256-Channel RAID Standalone
                  </li>
                </NavLink>
                <NavLink to="/our-products/acti/channel-tower-strandalone" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>
                    GNR 340 100-Channel Tower NVR
                  </li>
                </NavLink>
                <NavLink to="/our-products/acti/bay-raid-backmount-standalone" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>
                    INR 415 256-Channel RAID Standalone
                  </li>
                </NavLink>
                <NavLink to="/our-products/acti/channel-tower-strandalone" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>
                    GNR 340 100-Channel Tower NVR
                  </li>
                </NavLink>
              </ul>
          </div>

             {/* Contact Card */}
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
                  className="inline-block w-full rounded-xl bg-[#0f3e90] px-2 py-3 text-center text-sm font-semibold tracking-wider text-white transition-colors hover:bg-[#ff5f31] sm:w-auto"
                >
                  CONTACT US TODAY
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    <Footer />
    </>
   
  );
};

export default PGS;