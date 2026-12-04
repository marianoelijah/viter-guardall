import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';


const CP802 = () => {

  return (
    <>
    <Header />
     <div className="bg-gray-100 dark:bg-[#121214] min-h-screen font-sans text-slate-800 dark:text-gray-200 transition-colors duration-300">
      {/* Header Banner */}
      <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-4 text-center transition-colors duration-300">
        <h1 className="text-5xl md:text-5xl font-bold max-w-4xl mx-auto leading-tight">
          Long Range RFID Reader CP-802
        </h1>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto bg-gray-200 dark:bg-[#1e1e22] border border-transparent dark:border-gray-800 transition-colors shadow-lg my-10 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Left Column: Product Info */}
          <div className="lg:col-span-3">
            <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Long range UHF RFID reader for contactless vehicle identification, automated access control, and seamless parking management.
            </p>


            <section className="mb-8">
              <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                Product Description:
              </h2>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                The CP-802 is a long range Radio Frequency Identification (RFID) reader designed to provide contactless vehicle 
                identification and automated access control in parking facilities.
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Utilizing Ultra high frequency (UHF) technology, it can detect RFID tags installed on vehicle windshields from a 
                distance, allowing authorized vehicles to enter and exit without requiring drivers to stop and 
                manually present their access cards, Integrated with parking management and access control systems, it enables fast 
                vehicle recognition, automated barrier activitation, and efficient access monitoring.
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Its long range detection capability helps reduce waiting times, minimize manual intervention, and improve overall 
                parking facility security and traffic flow.
              </p>

               <h2 className="bg-gray-300 dark:bg-[#1e1e22] mt-5 p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl mb-3 text-black dark:text-blue-400 transition-colors">
                Product Features:
               </h2>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Self-intellectual property
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Support ISO 18000-6B, ISO 18000-6C (EPC C162) protocol tag
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                UHF Frequency Band: 865-867 MHz
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                FHSS or Fix Frequency transmission
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                RF output power up to 30dbm (adjustable)
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Read range up to 15 meters
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Support auto runnig, interactive and trigger activating work
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Low power dissipation with single +9dc power supply
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Support RS232, RS485, Wiegand interface
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Provide DL and demonstration software source code to facilitate further development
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
                      CP-802
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Technology:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      UHF RFID
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Operating Frequency:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      865-867 MHz
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Reading Range:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                     Up to 15 meters, depending on configuration
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Supported RFID Protocols:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      ISO 18000-68, ISO 18000-6C (EPC C1G2)
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Transmission Mode:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      FHSS or Fixed Frequency
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Communication Interfaces:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      RS-232, RS-485, Wiegand
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Operating Modes:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                     Auto running, Interactive, Trigger activating
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                     RFID Tag Type:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Compatible UHF RFID tags
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Application:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Vehicle identification and access control
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                     Power Supply
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Not specified in verified CP-802 documentation
                    </td>
                  </tr>
                </tbody>
              </table>

              <h2 className="bg-gray-300 dark:bg-[#1e1e22] mt-10 p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-5 transition-colors">
                  Absolute Maximum Rating
              </h2>
              <table className="w-full text-[15px] text-left border-collapse">
                <tbody className="text-gray-800 dark:text-gray-300">
                   <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <th className="text-center p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Item
                    </th>
                    <th className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-center">
                      Symbol
                    </th>
                    <th className="text-center p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Value
                    </th>
                    <th className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-center">
                      Unit
                    </th>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="text-center p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Power Supply
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-center">
                      VCC
                    </td>
                    <td className="text-center p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      16
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-center">
                      V
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="text-center p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Operating Temperature
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-center">
                      TOPR
                    </td>
                    <td className="text-center p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      -10 - +60
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-center">
                      *C
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="text-center p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Storage Temperature
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-center">
                      TSTR
                    </td>
                    <td className="text-center p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      -25 - +80
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-center">
                      *C
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="text-center p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Ingress Protection
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-center">
                      IP Rating
                    </td>
                    <td className="text-center p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      IP66
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-center">
                      IP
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
                <NavLink to="/our-products/detnov/addressable-CP802" className='block'>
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

export default CP802;