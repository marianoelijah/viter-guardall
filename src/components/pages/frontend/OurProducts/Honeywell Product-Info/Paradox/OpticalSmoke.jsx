import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';



const OpticalSmoke = () => {

  const productFeatures = [
    "Elegant design and low profile",
    "Dirtiness compensation",
    "Dirtiness and insects protection",
    "Two-wire connection without polarity",
    "Remote indicator port",
    "Compatible with Detnov's addressable fire control panel",
    "EN 54-7 and EN 54-17 approved",
    "Addressable from 1 to 250 in the loop",
    "DOD-2I0A-I with Isolator. Connection with polarity"

  ];

  return (
    <>
    <Header />
     <div className="bg-gray-100 dark:bg-[#121214] min-h-screen font-sans text-slate-800 dark:text-gray-200 transition-colors duration-300">
      {/* Header Banner */}
      <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-4 text-center transition-colors duration-300">
        <h1 className="text-5xl md:text-5xl font-bold max-w-4xl mx-auto leading-tight">
          DOD-220A <br/>
          DOD-220A-I
        </h1>
        <span className="text-4xl md:text-5xl font-bold max-w-4xl mx-auto leading-tight">
          Addressable Optical Smoke Detector
        </span>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto bg-gray-200 dark:bg-[#1e1e22] border border-transparent dark:border-gray-800 transition-colors shadow-lg my-10 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Left Column: Product Info */}
          <div className="lg:col-span-3">
            <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               The 200 series of addressable detectors has been developed using the most innovative technical advances. 
               Its the completely new design makes the 200 series one of the most elegant on the market, ideal for facilities 
               in which the balance between functionality and aesthetics is necessary 
            </p>

            <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Detnov's 200 series of addressable detectors is made up of 4 detector types, all of them available with and without
               isolator. There are a 58C rise of rate detector, a 78C heat detector, an optical detector and an optical heat detector.
               All of them are compatible with Detnov's CAD-150 and CAD-250 families pf addressable control panels.
            </p>

             <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               The detectors addresses are assigned throught the PGD-200 programmer (Isolator version support auto addressing). 
               The used of this tool saves double address mistakes. because the programmer automatically handles the addressto be assigned. 
             </p>

             <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Connections between the addressable systems detectors and modules must be made with a 2 x 1.5 mm2 twisted 
               and shielded cable with a maximum lenght of 2 km (changing the section of the cable, number of elements and 
               using system calculator tiil, can reach up to 3500 m). To meet the EN-54 requirements, the wiring must be done 
               in a closed loop. Precise short circuit isolators must be installed to facilitate the location of possible faults. 
               The loop allow up to 250 to be assigned.
             </p>

            <section className="mb-8">
              <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                Product Description:
              </h2>
              <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                The DOD-220A smoke detector is based in an optical dark chamber, which, thanks to its design, avoids unwanted air flows 
                and facilities the guidance of the smoke to the optical sensor. The detection principle is based on the Tyndall effect; 
                the detector goes into alarm status due to the scattered light caused by the smoke particles being received by the optical sensor. 
                The camera is protected to avoid the entrance of dirt and insects. This detector also incorporated compensations algorithms which 
                avoid false alarms due to the dirtiness of the optical chamber, postponing equipment maintenance.
              </p>

               <h2 className="bg-gray-300 dark:bg-[#1e1e22] mt-5 p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl mb-3 text-black dark:text-blue-400 transition-colors">
                Product Features:
               </h2>
            <ul className="list-disc pl-6 text-gray-800 dark:text-gray-300 text-[17px] space-y-1 mb-8">
              {productFeatures.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
            </section>


            {/* Technical Specifications Table */}
            <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-5 transition-colors">
              Technical Specification:
            </h2>
            <div className="border border-gray-500 dark:border-gray-700 rounded-sm overflow-x-auto mb-8">
              <table className="w-full text-[15px] text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 dark:bg-gray-800 font-bold uppercase text-black dark:text-blue-400">
                    <th colSpan="5" className="border-b border-r border-gray-500 dark:border-gray-700 p-2 text-lg text-left w-1/4">
                      Detector
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-800 dark:text-gray-300">
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Loop Features: <br/>
                      Operating voltage: <br/>
                      Quiescent current consumption: <br/>
                      Alarm current consumption:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      From 22 to 38VDC <br/>
                      * 300 μA <br/>
                      * 11 mA
                    </td>
                  </tr>
                  
                  <tr className="bg-gray-100 dark:bg-gray-800 font-bold uppercase text-black dark:text-blue-400">
                    <th colSpan="5" className="border-b border-r border-gray-500 dark:border-gray-700 p-2 text-lg text-left w-1/4">
                      Connections
                    </th>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-b border-gray-500 dark:border-gray-700 break-all">
                      2 x 1.5 mm2 twisted and shielded cable to a Z-200 base
                    </td>
                    <td className="p-2 border-b border-gray-500 dark:border-gray-700 break-all">
                    </td>
                  </tr>
                  
                  <tr className="bg-gray-100 dark:bg-gray-800 font-bold uppercase text-black dark:text-blue-400">
                    <th colSpan="5" className="border-b border-r border-gray-500 dark:border-gray-700 p-2 text-lg text-left w-1/4">
                      Environment
                    </th>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Operating Temperature:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      From -10% -10C to +70C
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Relatively humidity:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                     95% without condensation
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      IP Index:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      IP40
                    </td>
                  </tr>
                  
                   <tr className="bg-gray-100 dark:bg-gray-800 font-bold uppercase text-black dark:text-blue-400">
                    <th colSpan="5" className="border-b border-r border-gray-500 dark:border-gray-700 p-2 text-lg text-left w-1/4">
                      Physical Features
                    </th>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Head (height x Ø):
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      42 mmx 100 mm
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Base (height x Ø):
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      5 mm x 100 mm
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Material:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      ABS
                    </td>
                  </tr>

                   <tr className="bg-gray-100 dark:bg-gray-800 font-bold uppercase text-black dark:text-blue-400">
                    <th colSpan="5" className="border-b border-r border-gray-500 dark:border-gray-700 p-2 text-lg text-left w-1/4">
                      Approvals
                    </th>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2  border-gray-500 dark:border-gray-700 break-all">
                      EN 54-7 and EN 54-17 (DOD-220A only EN 54-7)
                    </td>
                    
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      DOD-220A Certificate number: <br/>
                      DOD-220A-I Certificate number: 
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                       0370-CPR-0881 <br/>
                       0370-CPR-1859
                    </td>
                  </tr>

                </tbody>
              </table>
            </div>
            
             
            {/* Tags & Social */}
           <div className="flex flex-wrap gap-3 mb-8 mt-10">
              <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">
                PARADOX
              </span>
              
              <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">
                Intrusion / Burglary Alarm System
              </span>
            </div>

            {/* SHARE SECTION */}
            <SocialShare title="Check out this product!" />

          </div>

          {/* Right Column: Sidebar */}
          <div className="lg:col-span-1 space-y-8">
              <div className="bg-gray-300 dark:bg-[#1e1e22] p-6 rounded shadow-sm border border-gray-400 dark:border-gray-800 transition-colors duration-300">
            <h3 className="font-bold text-black dark:text-blue-400 text-x mb-4 border-b border-black dark:border-gray-700 pb-2 transition-colors">
              More By PARADOX
            </h3>
            <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                <NavLink to="/our-products/onity/directkey-with-serene" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>
                    Onity DirectKey with Serene
                  </li>
                </NavLink>
                <NavLink to="/our-products/detnov/addressable-sounder" className='block'>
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

export default OpticalSmoke;