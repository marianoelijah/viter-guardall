import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';


const PS25 = () => {
  const productData = {
    title: "PS25 | 2.8A Supervised Power Supply",
    subtitle: "This divide provides reliable and consistent power to your security system, avoiding interruptions.",
    description: "The PS25 is a 2.8A supervised switching power supply that connects to Paradox control panel bus or may work as a standalone power supply. The PS25 provides a maximum of 2.5A (13.8 Vdc) continuous auxiliary power output and charges a battery with 300 mA, battery charging current may increase up to 1.2A if Auxiliary current is reduced accordingly.",
    features: [
      "2.8A supervised power supply",
      "2.5A auxiliary power output and up to 1.2A flexible battery charging",
      "On-board,auto-sensing anti-tamper switch",
      "Standalone Operation",
      "On-board,auto-sensing anti-tamper switch"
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
                          AC Power
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          16 Vac, 40 VA, 50-60 Hz
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         Auxiliary Power
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          2.5A maximum 13.8 Vdc when AC present 12.8 Vdc or battery 1V when battery supply Disconnect at 9.5V
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Battery
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          2 Vdc, 4 Ah to 14 Ah
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Charging
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          300 mA min to 1200 mA (redirect from auxiliary if less than 2.5A)
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Operating Temperature
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         -20 to 50° C (-4 to 122° F)
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Humidity
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          95% maximum
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         Operating Temperature
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          -20 to 50° C (-4 to 122° F)
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Humidity
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          95% maximum
                      </td>
                    </tr>
                   <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Bus Supervision
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          AC, Aux voltage
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Dimensions(H x W x D)
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          5.6 x 14 x 2.5 cm (2.2 x 5.5 x 0.9 in.)
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Certification
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         CE
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Compatibility
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          EVO192, EVOHD all versions, MG5050, SP5500, SP6000, SP7000 V7.14 and higher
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
                       <h3 className="font-bold text-black dark:text-blue-400 text-x mb-4 border-b border-black dark:border-gray-700 pb-2 transition-colors">
                        More By PARADOX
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

export default PS25;