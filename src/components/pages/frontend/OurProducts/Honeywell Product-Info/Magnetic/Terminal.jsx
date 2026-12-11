import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';


const Terminal = () => {

  const productFeatures = [
    "Large barrier width of up to 10.0 m",
    "High security with optional barrier boom skirt",
    "Ease-of-use and optimum accessibility thanks to well thought-out design",
    "Legal security with Declarations of Conformity and Performance",
    "Designed for 2 million opening and closing actions",
    "Universal platform for wide variety of equipment",
    "Shape and colours based on prize winning design of Access barriers",
    "Slide ou front cover for simple commissioning and maintenance",
    "Maximum protection against corrossion"
  ];

  return (
    <>
    <Header />
     <div className="bg-gray-100 dark:bg-[#121214] min-h-screen font-sans text-slate-800 dark:text-gray-200 transition-colors duration-300">
      {/* Header Banner */}
      <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-4 text-center transition-colors duration-300">
        <h1 className="text-5xl md:text-5xl font-bold max-w-5xl mx-auto leading-tight">
           Terminal -MS, -MH -ML
        </h1>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto shadow-lg my-10 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Left Column: Product Info */}
          <div className="lg:col-span-3">
            <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-1-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Secure your properties or business through smart cards and keyfobs designed to work with Alarm.com readers.
            </p>

            <section className="mb-8">
              <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                Product Description:
              </h2>
              <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-1-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
              MS, MH and ML Terminals are the optimum functional and de- sign supplements for all Magnetic barriers. They offer a universal platform for customer-specific equipment – for intercom systems and video monitoring or for complex access and exit control systems. The Terminals are made of aluminum and stainless steel, and are thus designed for long service lives. The front con- sists of a front cover that can be slid out on telescope rails and a slot-in door which can only be opened with a single key.
              </p>

               <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                Product Features:
               </h2>
            <ul className="list-disc pl-6 text-gray-800 dark:text-gray-300 text-[17px] space-y-1 mb-8">
              {productFeatures.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
            </section>

            {/* Technical Specifications Table */}
            <section>
              <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                Technical Specification:
              </h2>
              <div className="overflow-x-auto border border-gray-500">

                <table className="w-full text-[15px] text-left border-collapse">
                 <tbody className="text-gray-800 dark:text-gray-300">
                  <th>

                  </th>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td colSpan="1" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                       Technical data
                    </td>
                    <td colSpan="1" className="text-black dark:text-blue-500 font-bold p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Terminal -MS
                    </td>
                    <td colSpan="2" className="text-black dark:text-blue-500 font-bold p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Terminal -MH
                    </td>
                    <td colSpan="1" className="text-black dark:text-blue-500 font-bold p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Terminal -ML
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td colSpan="1" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Application
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Cars
                    </td>
                    <td colSpan="2" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Cars
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Cars and Trucks
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td colSpan="1" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Housing Dimension <br/> 
                      (W x H x D)
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      296 x 1202 x 266 mm
                    </td>
                    <td colSpan="2" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      296 x 1202 x 266 mm
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      296 x 1202 x 266 mm
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td colSpan="1" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Installation Space <br/> 
                       (W x H)
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      209 x 337 mm
                    </td>
                    <td colSpan="2" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      209 x 337 mm
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      209 x 337 mm
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td colSpan="1" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Weight
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      15 kg
                    </td>
                    <td colSpan="2" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      15 kg
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      15 kg 13.56 MHz
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td colSpan="1" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Front Cover Design
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Slide out on telescopic rails
                    </td>
                    <td colSpan="2" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Slide out on telescopic rails
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Slide out on telescopic rails
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td colSpan="1" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Housing Design
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Powder-coated aluminum
                    </td>
                    <td colSpan="2" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Powder-coated aluminum
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Powder-coated aluminum
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td colSpan="1" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Base Design
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Stainless Steel
                    </td>
                    <td colSpan="2" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Stainless Steel
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      Stainless Steel
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td colSpan="1" className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Enclosure Rating
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      IP 54
                    </td>
                    <td colSpan="2" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      IP 54
                    </td>
                    <td colSpan="1" className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      IP 54
                    </td>
                  </tr>
                  
                </tbody>
              </table>
              </div>
            </section>

            
            
             
            {/* Tags & Social */}
            <div className="flex flex-wrap gap-3 mb-8 mt-10">
              <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">
               MAGNETIC
              </span>
            </div>

            {/* SHARE SECTION */}
            <SocialShare title="Check out this product!" />

          </div>

          {/* Right Column: Sidebar */}
          <div className="lg:col-span-1 space-y-8">
              <div className="bg-gray-300 dark:bg-[#1e1e22] p-6 rounded shadow-sm border border-gray-400 dark:border-gray-800 transition-colors duration-300">
            <h3 className="font-bold text-black dark:text-blue-400 text-x mb-4 border-b border-black dark:border-gray-700 pb-2 transition-colors">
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

export default Terminal;