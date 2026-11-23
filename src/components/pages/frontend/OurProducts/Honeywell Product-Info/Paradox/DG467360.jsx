import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';

const DG467360 = () => {
  const productData = {
    title: "DG467 360 Ceiling Mounted Digital Motion Detector",
    subtitle: "This compact, motion detector is best for high-ceiling installation and has a 360-degree range. ",
    description: "This ceiling mounted digital motion detector from Paradox has a 360-degree range. The DG467 features a multiplex mode for Digiplex & EVO systems as well as a conventional relay operation mode, making it highly versatile.",
    features: [
      "Two operational modes (addressable for the Digiplex and Digiplex EVO series or conventional relay operation)",
      "Dual opposed element sensor",
      "Digital Detection",
      "7m x 6m (24ft x 20ft) at 2.4m (8ft)",
      "11m x 6m (35ft x 20ft) at 3.7m (12ft)",
      "360° viewing angle"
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
                <h2 className="font-bold text-xl text-black dark:text-blue-400 transition-colors mb-2">
                  Product Features:
                </h2>
                <ul className="list-disc ml-5 text-gray-680 space-y-1">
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
                          Sensor type
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                           Dual Opposed Element Infrared
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Sensor geometry
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Rectangular
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Detection speed
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          0.2m to 3.5 m/s (0.6 ft to 11.5 ft/s)
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Coverage
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          360°, 7m x 6m (24 ft x 20 ft) at a height of 2.4m (8 ft)360°, 11m x 6m (35 ft x 20 ft) at a height of 3.7m (12 ft)
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         Installation height
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        2.1m to 4m (7 ft to 12 ft)*
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         Operating temperature
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         -20°C to +50°C (-4°F to +122°F)
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Power input
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          9 to 16 Vdc, 29 mA maximum at 12V
                      </td>
                    </tr>
                     <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Lens
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          LODIFF® segment Fresnel ceiling mount array
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        EMI/RFI rejection
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         10 V/m
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Alarm output
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          	N.C. 28 Vdc, 0.15A / via combus
                      </td>
                    </tr>

                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Anti-tamper output
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          N.C. 0.15A, 38 Vdc, opens when cover is removed / via combus
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Size 
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          10.8 cm dia. x 3.5 cm height (4.25 in. x 1.38 in. height)
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                          Compatibility
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 w-1/2 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                         Combus Mode      All EVO series control panelsRelay Mode          All major security system manufacturers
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
                            <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>I
                              NR 415 256-Channel RAID Standalone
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

export default DG467360;