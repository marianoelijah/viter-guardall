import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';

const DG85 = () => {
  const productData = {
    title: "DG85 Outdoor High-Security Digital Motion Detector Module",
    subtitle: "An impact and temperature-resistant motion detector that is best fit for outdoor installation.",
    description: "The Digigard DG85 overcomes environmental challenges by combining a special weatherproof design with the proven technology of our world-renowned DG75+. Its impact and temperature-resistant casing is lined with an injected rubber gasket and its electronic circuit is protected with a plastic cover to withstand water, snow, wind and dust. Like the DG75+, this detector identifies humans and ignores animals weighing up to 40 kg (90 lb).",
    features: [
      "Impact and temperature resistant casing (-35°C to 50°C / -31°F to 122°F)",
      "Patented Digital Motion Detection",
      "Extremely reliable and false-alarm free",
      "Dual Optical Filtering System",
      "UV protected lens",
      "Dual optics (2 dual opposed element sensors)",
      "Digital Dual Opposed Detection",
      "Multi-level sensitivity adjustment",
      "Two operational modes (Bus or Relay operation)",
      "Can be used with the Heavy Duty Outdoor Swivel Bracket (SB85)"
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
      <div className="bg-gray-300 min-h-screen font-sans text-slate-800bg-gray-200 dark:bg-[#121214] text-[#333] dark:text-gray-200 transition-colors duration-300">
        <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-6 text-center transition-colors duration-300">
          <h1 className="text-5xl md:text-5xl font-bold max-w-5xl mx-auto leading-tight">
            {productData.title}
          </h1>
        </header>

        <main className="max-w-6xl mx-auto shadow-xl my-10 p-6 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            
            {/* Left Content */}
            <div className="lg:col-span-3 bg-gray-100 dark:bg-[#1e1e22] p-6 md:p-8 rounded-xl border border-transparent dark:border-gray-800 shadow-md transition-colors duration-300lg:col-span-3">
              <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-6 transition-colors">
                {productData.subtitle}
              </p>

              <section className="mb-10">
                <h2 className="font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                  Product Features:
                </h2>
                <ul className="list-disc ml-5 text-[17px] text-gray-680 space-y-1">
                  {productData.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </section>

                {/* Technical Spec Table */}
              <section className="overflow-x-auto">
                <h2 className="font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                  Technical Specification:
                </h2>
                <table className="w-full text-[15px] text-black border-collapse border border-black">
                  
                   <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Sensor type
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                           Dual Element Infrared X 2
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          RFI / EMI rejection
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          10V/m up to 2000 MHz
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Optical geometry
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Double opposed dual rectangular
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Voltage input
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         9 to 16Vdc
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Current consumption
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        30mA Standby; 40mA Alarm
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Anti-tamper switch
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         150mA/28Vdc, N.C
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         Lens
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          2nd generation Fresnel lens, LODIFF®, segments
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Alarm output
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         DG85 = Form A relay 100mA/28Vdc, N.C. DG85C = Form C relay 200mA/28Vdc, N.C./N.O.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Detection speed
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        0.2m/s to 3.5m/s (0.6ft/s to 11.5 ft/s) Ingress
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Operating temperature
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          	-35°C to +50°C (-31°F to +122°F)
                      </td>
                    </tr>

                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         Standards
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700  w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         EN 50131-2-2 Grade 2 Class IV
                      </td>
                    </tr>
                   
                </table>
              </section>

              {/* Tags & Social */}
           <div className="flex flex-wrap gap-3 mb-8 mt-10 border-b py-5 border-b-gray-400">
              <span className="bg-[#ff5f31] text-white px-4 py-2 rounded">
                PARADOX
              </span>
              
              <span className="bg-[#ff5f31] text-white px-4 py-2 rounded">
                Intrusion/ Burglary Alarm Systems
              </span>
            </div>

            {/* SHARE SECTION */}
            <SocialShare title="Check out this product!" />

            </div>

            {/* Right Column: Sidebar */}
                     <div className="lg:col-span-1 space-y-8">
                         <div className="bg-gray-300 dark:bg-[#1e1e22] p-6 rounded-xl shadow-sm border border-gray-400 dark:border-gray-800 transition-colors duration-300">
                       <h3 className="font-bold text-black dark:text-blue-400 text-x mb-4 border-b border-black dark:border-gray-700 pb-2 transition-colors">More By PARADOX</h3>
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

export default DG85;