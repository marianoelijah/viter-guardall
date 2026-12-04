import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';


const CP150 = () => {

  return (
    <>
    <Header />
     <div className="bg-gray-100 dark:bg-[#121214] min-h-screen font-sans text-slate-800 dark:text-gray-200 transition-colors duration-300">
      {/* Header Banner */}
      <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-4 text-center transition-colors duration-300">
        <h1 className="text-5xl md:text-5xl font-bold max-w-4xl mx-auto leading-tight">
          Sector Controller CP-150
        </h1>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto bg-gray-200 dark:bg-[#1e1e22] border border-transparent dark:border-gray-800 transition-colors shadow-lg my-10 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Left Column: Product Info */}
          <div className="lg:col-span-3">
            <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               TCP/IP access controller is one of TCP/IP access controllers which use standard industrial TCP/IP access controllers which use 
               standard industrial TCP/IP network. There is no limitation of device qty. It connects 1 card reader to realize card swipping for 
               door entry or exit and anti-pass back. And it has built-in WEB management and it can manage it directly.
            </p>


            <section className="mb-8">
              <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                Product Description:
              </h2>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                The CP-150 is a sector controller designed to manage and coordinate parking guidance operations within a designated parking 
                area or sector.
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               It serves as an intermidiae control unit between node controllers, parking detection devices, and the cental Parking Guidance 
               System (PGS). It helps collect and coordinate parking occupancy information from connected devices and communicates the data 
               to the central system for monitoring and updating parking availability displays.
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                By organizing parking guidance equipment into manageable sectors, the CP-150 supports efficient systemcommunication, centralized 
                monitoring, and accurate parking space availability management across multi-level and large scale parking facilities.
              </p>

               <h2 className="bg-gray-300 dark:bg-[#1e1e22] mt-5 p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl mb-3 text-black dark:text-blue-400 transition-colors">
                Product Features:
               </h2>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Integrate 100M TCP/IP communication with excellent transmission performance
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Default flash capacity up to 250 cards (Optional: up to 10 million cads)
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                4 Input interfaces have optocoupler protection and system is more stable
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Support multi verifications: Card, card+WPS, PSW, double cards, first card opening
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Door timer, timed alarm
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Support remotely open or close door, alarm, fire alarm
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                All of our access controllers support 485, TCP/IP controller's mixing installation
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Support real time management monitor by multi users and multi devices
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Organizes parking guidance equipment according to designated parking areas or sectors
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Facilitates communicates between local parking controllers and the central PGS
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Helps coordinate parking occupacy information from connected devices
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Supports monitoring of vacant and occupied parking spaces
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Designed for integration with parking guidance infrastructure
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Helps manage parking guidance operations across multiple parking zones
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Supports coordinated parking facility management.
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
                      Model:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      CP-150
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                     Product Type:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                     Barrier Controller
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Primary Function:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Automatic barrier control
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Controller Enclosure:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                       Included
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                     Loop Detector:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      1-channel loop detector
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                     Loop Detection:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                     Vehicle presence detection
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Barrier Integration
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Automatic boom barrier
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Installation:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                     Parking barrier control system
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
                <NavLink to="/our-products/detnov/addressable-CP150" className='block'>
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

export default CP150;