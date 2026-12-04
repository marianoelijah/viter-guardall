import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';


const TokenAcceptor = () => {

  return (
    <>
    <Header />
     <div className="bg-gray-100 dark:bg-[#121214] min-h-screen font-sans text-slate-800 dark:text-gray-200 transition-colors duration-300">
      {/* Header Banner */}
      <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-4 text-center transition-colors duration-300">
        <h1 className="text-5xl md:text-5xl font-bold max-w-4xl mx-auto leading-tight">
          CP-555 Gen 2 Entry Station / CP-655 Gen 2 Exit Station
        </h1>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto bg-gray-200 dark:bg-[#1e1e22] border border-transparent dark:border-gray-800 transition-colors shadow-lg my-10 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Left Column: Product Info */}
          <div className="lg:col-span-3">
            <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Automated chipcoin-based parking entry and exit system for secure vehicle identification, token management, 
               and efficient parkinf access control.
            </p>
            
            <section className="mb-8">
              <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                Product Description:
              </h2>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                The CP-555 Gen 2 is an automated parking entry station designed to issue reusable electronic chip coins to motorists entering a 
               parking facility. It provides a coonvenient and efficient vehicle entry entry process through an integrated token dispending 
               mechanism. When a driver requests entry, the station dispenses a chip coin that serves as an identification medium 
               for the parking transaction. Integrated with the Parking Management System, it records vehicle entry information and supports 
               controlled access through connected automatic gate barriers.
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               The CP-655 Gen 2 is an automated parking exit station designed to receive and validate reusable electronic chip coins 
               issued by the CP-555 Gen 2 entry station. It allows motorists to present their parking tokens for identifications 
               and verification before leaving the parking facility. Integrated with the Parking Management System, it helps validate 
               parking transactions and coordinate vehicle exit authorization through the connected gate barrier. Its automated token 
               acceptance mechanism helps streamline exit operations, reduce manual intervention, and improve parking facility security
               and traffic flow.
              </p>

               <h2 className="bg-gray-300 dark:bg-[#1e1e22] mt-5 p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl mb-3 text-black dark:text-blue-400 transition-colors">
                Product Features:
               </h2>
               <h3 className='bg-gray-300 dark:bg-[#1e1e22] mt-5 p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl mb-3 text-black dark:text-blue-400 transition-colors'>
                CP-555 Gen 2 - Entry Station
               </h3>

              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Automated electronic chip coin dispensing
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                High resolution 7 inch color LED display
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Multilingual user interface
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Customizable multimedia display for video advertisement
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Integrated voice prommpts
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Supports chip coin identification and validations
              </p>
               <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Designed for integration with parking management systems
              </p>

              <h3 className='bg-gray-300 dark:bg-[#1e1e22] mt-5 p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl mb-3 text-black dark:text-blue-400 transition-colors'>
                CP-655 Gen 2 - Exit Station
              </h3>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Automated electronic chip coin acceptance
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                High resolution 7 inch color LED display
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Multilingual user interface
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Customizable multimedia display for video advertisements
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Integrated voice prompts
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Supports chip coin identification and validations
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Designated for integration with parking management systems
              </p>
              <p className="text-[15px] text-gray-800 dark:text-gray-300 mb-4 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Supports automated vehicle exit authorizations
              </p>
            </section>


            {/* Technical Specifications Table */}
            <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-5 transition-colors">
              Technical Specification:
            </h2>
            <div className="border border-gray-500 dark:border-gray-700 rounded-sm overflow-x-auto mb-8">
              <table className="w-full text-[15px] text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 dark:bg-gray-800 font-bold uppercase text-black dark:text-blue-400">
                    <th colSpan="1" className="border-b border-r border-gray-500 dark:border-gray-700 p-2 text-lg text-left w-1/4">
                       Specification
                    </th>
                    <th colSpan="2" className="border-b border-r border-gray-500 dark:border-gray-700 p-2 text-lg text-left w-1/4">
                       CP-555 Gen 2 (Entry)
                    </th>
                    <th colSpan="2" className="border-b border-r border-gray-500 dark:border-gray-700 p-2 text-lg text-left w-1/4">
                       CP-655 Gen 2 (Exit)
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-800 dark:text-gray-300">
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      Product Type
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Entry Station / Token Dispenser
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Entry Station / Token Dispenser
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      Technology
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Chipcoin-Based Parking System
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Chipcoin-Based Parking System
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      Display
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      7-inch Color LED
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      7-inch Color LED
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      Display Function
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Multimedia graphics
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Multimedia graphics
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      Token Operation
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Dispenses chip coins
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Accepts chip coins
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      User Interface
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Multilingual
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Multilingual
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      Audio
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Voice prompts
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Voice prompts
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      Multimedia
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Customizable video advertisements
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Customizable video advertisements
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      Primary Function
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Vehicle entry identification
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Vehicle exit identification
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      PMS Integration
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Supported
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Supported
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      Barrier Integration
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Supported
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Supported
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                      Operating Temperature
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Not specified
                    </td>
                    <td colSpan="2" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Not specified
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
                <NavLink to="/our-products/detnov/addressable-TokenAcceptor" className='block'>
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

export default TokenAcceptor;