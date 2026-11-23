import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';


const HTHD = () => {

  const productFeatures = [
    "Elegant design and low profile",
    "78C static alarm function",
    "Two-wire connection without polarity",
    "Remote Indicator port",
    "Compatible with Detnov's addressable control panel",
    "EN-54-5 and EN 54-17 approved",
    "Addresses from 1 to 250 in the loop",
    "DTD-215A-I with isolator. Connection with polarity"
  ];

  return (
    <>
    <Header />
     <div className="bg-gray-100 dark:bg-[#121214] min-h-screen font-sans text-slate-800 dark:text-gray-200 transition-colors duration-300">
      {/* Header Banner */}
      <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-4 text-center transition-colors duration-300">
        <h1 className="text-5xl md:text-5xl font-bold max-w-4xl mx-auto leading-tight">
          DTD-215A <br/>
          DTD-215A-I
        </h1>
        <span className="text-4xl md:text-5xl font-bold max-w-4xl mx-auto leading-tight">
          Addressable High-Temperature Heat Detector
        </span>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto bg-gray-200 dark:bg-[#1e1e22] border border-transparent dark:border-gray-800 transition-colors shadow-lg my-10 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Left Column: Product Info */}
          <div className="lg:col-span-3">
            <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               The 200 series of addressable detectors has been developed using the most innovative technical advances. 
               Its completely new design makes the 200 series one of the most elegant on the market, ideal for facilities in which
               the balance between functionality and aesthetics is necessary.
            </p>

            <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Detnov's 200 range of addressable detectors is made up of 4 detector types, all of them available with and without 
               isolator. There are a 58C rise of rate detector, a 78C heat detector, an optical detector and an optical heat detector. 
               All of them are compatible with Detnov's CAD-150 and CAD-250 families of addressable controls panels. 
            </p>

             <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               The 200 series of addressable detectors' addresses are assigned through the PGD-200 programmer (Isolator version support auto addressing). 
               The use of this tool saves double address mistakes, because the programmer automatically handles the address to be assignes.
             </p>

             <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Connections between the addressable system's detectors and modules must be made with a 2 x 1.5mm2 twisted 
               and shielded cable with a maximum lengthof 2 Km (changing the seccion of the cable, number of element 
               and using calculation software loop can reach up to 3500m). To meet the EN-54 requirements, the wiring must 
               be done in a closed loop. Precise short circuit isolators must be installed to facilitate the location of 
               possible faults. The loop accepts up to 250 addresses.
             </p>

            <section className="mb-8">
              <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                Product Description:
              </h2>
              <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                The DTD-215A high heat detector detects a temperature higher than 78C. In this case the heat detector will go into 
                alarm status, and the detector's integrated LED will light up. <br/>

                The 200 series detectors require the Z-200 base in order to connect. This connection base in orer to connect. This connection base includes a blocking 
                option which avoids it being tempered with. A tool is neede to removed the detector from the base.
              </p>
              <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Detectors in this series have non-polarity technology, facilitating system wiring and saving a huhe amount of 
                time in commisioning the system.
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
                      Operating Voltage: <br/>
                      Quiescent current consumption: <br/>
                      Alarm current consumption:
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      From 22 to 38VDC <br/>
                      * 300 uA <br/>
                      * 11 mA
                    </td>
                  </tr>
                  
                  <tr className="bg-gray-100 dark:bg-gray-800 font-bold uppercase text-black dark:text-blue-400">
                    <th colSpan="5" className="border-b border-r border-gray-500 dark:border-gray-700 p-2 text-lg text-left w-1/4">
                      Connections
                    </th>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className=" dark:border-gray-700 p-2 text-center w-1/4">
                    </td>
                     <td className="p-2 border-b border-gray-500 dark:border-gray-700 break-all">
                        2 x 1.5 mm2 twisted and shielded cable to Z-200 base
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
                      Operating temperature: <br/>
                      Relative humidity: <br/>
                      IP Index:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      From -10C to +70C <br/>
                      95% without condensation <br/>
                      IP20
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
                       Head (height x Ø): <br/>
                       Base (height x Ø): <br/>
                       Material:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                       40 mm x 100 mm <br/>
                       5 mm x 100 mm <br/>
                       ABS
                    </td>
                  </tr>
                  

                   <tr className="bg-gray-100 dark:bg-gray-800 font-bold uppercase text-black dark:text-blue-400">
                    <th colSpan="5" className="border-b border-r border-gray-500 dark:border-gray-700 p-2 text-lg text-left w-1/4">
                       Approvals
                    </th>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className=" dark:border-gray-700 p-2 text-center w-1/4">
                    </td>
                    <td className="p-2 border-gray-500 dark:border-gray-700 break-all">
                      EN 54-5 and EN 54-17 (DTD-215A only EN 54-5)
                    </td>
                    
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      DTD-215A Certificate number: <br/>
                      DTD-215A-I Certificate number:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      0370-CPR-2020 <br/>
                      0370-CPR-1861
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

export default HTHD;