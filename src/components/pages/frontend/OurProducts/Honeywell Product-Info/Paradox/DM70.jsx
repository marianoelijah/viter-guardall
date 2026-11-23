import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';

const DM70 = () => {
  const productData = {
    title: "DM70 High-Security Motion Detector Module with Pet Immunity",
    subtitle: "A high-security detector that offers protection against intruders while ignoring pets up to 40kg. ",
    description: "Paradox DM70 is a high-security dual optic motion detector module compatible with Paradox Digiplex EVO panels. It is immune to pets weighing up to 40kg (90lbs). It connects to the EVO combus, and features 2 dual opposed element sensors, and Paradox’s Digital Shield algorithm software to improve reliability and reduce false alarms.",
    features: [
      "Dual optics (2 dual opposed element sensors)",
      "Provides superior pet immunity using a patented combination of advanced optics and digital processing technologies",
      "Immune to pets weighing up to 40kg (90lbs)",
      "Patented Digital Motion Detection (no analogue circuitry)",
      "Digital Auto Pulse Signal Processing",
      "Digital Shield algorithm software",
      "Metal shield maximizes protection from EMI and RFI signals",
      "Optical and digital range adjustments",
      "Dual LED and buzzer indicators",
      "10.5m (35ft) X 10.5m (35ft) range with 90° viewing angle"
    ],

    moreByBrand: [
      "Onity DirectKey with Serene",
      "MAD-401 and MAD-402 Series Addressable Modules",
      "INR 415 256-Channel 12 Bay RAID",
      "GNR 340 100-Channel Tower Standalone",
      "ENR 130 16-Channel Desktop Standalone NVR",
      "Z86 Outdoor Network Dome Camera"
    ]
  };

  return (
    <>
      <Header />
      <div className="bg-gray-200 dark:bg-[#121214] min-h-screen font-sans text-[#333] dark:text-gray-200 transition-colors duration-300">
        <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-6 text-center transition-colors duration-300">
          <h1 className="text-5xl md:text-5xl font-bold max-w-5xl mx-auto leading-tight">
            {productData.title}
          </h1>
        </header>

        <main className="max-w-6xl mx-auto shadow-xl my-10 p-6 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            
            {/* Left Content */}
            <div className="lg:col-span-3 bg-gray-100 dark:bg-[#1e1e22] p-6 md:p-8 rounded-xl border border-transparent dark:border-gray-800 shadow-md transition-colors duration-300">
              <p className="text-[17px] text-black dark:text-gray-300 mb-6 transition-colors">
                {productData.subtitle}
              </p>

              <section className="mb-5">
                <h2 className="font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                  Product Features:
                </h2>
                <ul className="list-disc ml-5 text-[17px] text-gray-800 dark:text-gray-300 space-y-1 transition-colors">
                  {productData.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </section>

                {/* Technical Spec Table */}
              <section className="overflow-x-auto">
                <h2 className="font-bold text-xl text-black dark:text-blue-400 mb-4 transition-colors">
                  Technical Specification:
                </h2>
                <table className="w-full text-[15px] text-black border-collapse border border-black">
                  
                   <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Infrared Sensor type
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700  w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          2 Dual elements
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Sensor geometry
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700  w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Rectangular
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Detection speed
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700  w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          0.2m to 3.5 m/s (0.6 ft to 11.5 ft/s)
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Operating temperature
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700  w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          -20°C to +50°C(-4°F to +122°F)
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         Voltage input
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700  w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         9-16 Vdc.
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         Current Consumption
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700  w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          16 mA (typical); 30 mA (maximum)
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          RFI/EMI rejection
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700  w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          10 V/m
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Lens
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          2nd Generation Fresnel lens*
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Coverage – 90° viewing angle
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         11m X 11m (35ft X 35ft)
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Installation height
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          2m to 2.7m (7ft to 9ft)
                      </td>
                    </tr>

                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Alarm indication
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Red LED, constant light for 5 sec.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         Movement signal indication
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Red LED, 0.25 sec.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Non-movement signal indication
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Green LED, 0.25 sec. (lights when RFI / EMI rejected)
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Alarm output/ Tamper switch
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Via Communication Network
                      </td>
                    </tr>
                   
                </table>
              </section>

              {/* Tags & Social */}
           <div className="flex flex-wrap gap-3 mb-8 mt-10 border-b py-5 border-b-gray-400">
              <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">
                PARADOX
              </span>
              
              <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">
                Intrusion/ Burglary Alarm Systems
              </span>
            </div>

            {/* SHARE SECTION */}
            <SocialShare title="Check out this product!" />

            </div>

            {/* Right Column: Sidebar */}
                     <div className="lg:col-span-1 space-y-8">
                         <div className="bg-gray-300 dark:bg-[#1e1e22] p-6 rounded-xl shadow-sm border border-gray-400 dark:border-gray-800 transition-colors duration-300">
                       <h3 className="font-semibold text-black dark:text-blue-400 text-xl mb-4 border-b border-black dark:border-gray-700 pb-2 transition-colors">
                        More By PARADOX
                        </h3>
                       <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                          <NavLink to="/our-products/onity/directkey-with-serene" className='block'>
                            <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>
                              Onity DirectKey with Serene
                            </li>
                         </NavLink>
                          <NavLink to="/our-products/detnov/addressable-sounder" className='block'>
                            <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>
                              MAD-401 and MAD-402 Series Modules
                            </li>
                         </NavLink>
                          <NavLink to="/our-products/acti/bay-raid-backmount-standalone" className='block'>
                            <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>
                              INR 415 256-Channel RAID Standalone
                            </li>
                         </NavLink>
                          <NavLink to="/our-products/acti/channel-tower-strandalone" className='block'>
                            <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>
                              GNR 340 100-Channel Tower NVR
                            </li>
                         </NavLink>
                          <NavLink to="/our-products/acti/bay-raid-backmount-standalone" className='block'>
                            <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>
                              INR 415 256-Channel RAID Standalone
                            </li>
                         </NavLink>
                          <NavLink to="/our-products/acti/channel-tower-strandalone" className='block'>
                            <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>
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
                  className="inline-block w-full rounded-xl bg-[#0f3e90] px-2 py-3 text-center text-sm  tracking-wider text-white transition-colors hover:bg-[#ff5f31] sm:w-auto"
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

export default DM70;