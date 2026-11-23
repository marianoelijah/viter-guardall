import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';



const LoopControl = () => {

  const productFeatures = [
    "Self-search, self diagnosis and auto-addressing functions",
    "Double address detection",
    "Log up to 6,000 events",
    "Up to 250 detection zones",
    "40 zones indications",
    "250 polarity-free devices per loop (2)",
    "Up to 50 sounders per loop (1)",
    "Alarm and fault relays",
    "Two supervised sounder outputs",
    "24V auxiliary output",
    "Day and night configuration",
    "Compatible wih SGD-151 graphics software",
    "Free configuration and monitoring software",
    "Configuration USB plug",
    "Up to 32 control panels in a network (F-Network and S-Network)",
   
  ];

  return (
    <>
    <Header />
     <div className="bg-gray-100 dark:bg-[#121214] min-h-screen font-sans text-slate-800 dark:text-gray-200 transition-colors duration-300">
      {/* Header Banner */}
      <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-4 text-center transition-colors duration-300">
        <h1 className="text-5xl md:text-5xl font-bold max-w-4xl mx-auto leading-tight">
          CAD-150-4 <br/>
          CAD-150-8 <br/>
          CAD-150-8-Plus
        </h1>
        <span className="text-4xl md:text-4xl font-bold max-w-4xl mx-auto leading-tight">
          Four and Eight Loop Control Panels
        </span>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto bg-gray-200 dark:bg-[#1e1e22] border border-transparent dark:border-gray-800 transition-colors shadow-lg my-10 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Left Column: Product Info */}
          <div className="lg:col-span-3">
            <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               Detnov's range of Addressable control panels has been approved according to EN54-2, EN54-4 and EN54-13 
               regulations to cover all the requirements of small and medium installations. <br/>
            </p>

            <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               This range of fire control panels is made up 2 models and it offers 4 and 8 loop models. Each loop may control up ti 250 
               elements and a limitless number of detectors, manual call points, sounders and modules can be installed in the loop (1). <br/>
            </p>

             <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               The loop devices and control panel communicate and are powered via 2 wires, with the wire connection in the loop 
               supporting non-polarity when using the devices without a built-in isolator (2). <br/>
             </p>

             <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               There is a relay output for the alarm status and another for the fault status, 2 monitored sounder outputs and a 24V 
               auxiliary power output.
             </p>

            <section className="mb-8">
              <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                Product Description:
              </h2>
              <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                The CAD-150-4 and CAD-150-8 fire control panels can be connected to Detnov network using TRED- 150 and TMB- 151 (for F-Networks)
                or TMB-251 (for S-Networks) communication cards. The network can have up to 32 nodes (control panels or repeaters).
                Fibre optic connection is optional Optional Integration with other systes via the Modbus protocol. <br/>
              </p>

              <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
                Compatible with Detnov Cloud for remote control and monitoring via smart phones or a computer, cloudbbase platform. 
                Compatible with SDG-151 graphical software for control and monitoring from a computer.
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
                      Panels
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-800 dark:text-gray-300">
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Power Supply
                    </td>
                    <td className="p-2 border border-r border-b border-gray-500 dark:border-gray-700 text-left">
                      90-264VAC 50/60 Hz
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Quiescent current: <br/>
                      CAD-150-4: <br/>
                      CAD-150-8 / CAD-150-8-PLUS:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      310 mA <br/>
                      310 mA to 500 mA, according to loop qty
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                     Battery capacity: <br/>
                     CAD-150-4: <br/>
                     CAD-150-8: <br/>
                     CAD-150-8-PLUS:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      2 x 7.5Ah, 2 x 12Ah <br/>
                      2 x 7.5Ah, 2 x 12Ah, 2 x 18Ah <br/>
                      2 x 7.5Ah, 2 x 12Ah, 2 x 18Ah, 2 x 24Ah
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                     Loop: <br/>
                     Maximum quantity of devices: <br/>
                     Maximum load: <br/>
                     Maximum loop length: <br/>
                     Maximum cable resistance: <br/>
                     Maximum cable capacity:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      250 <br/>
                      400 mA <br/>
                      2 km <br/>
                      44 Ω <br/>
                      500 nF/km
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Sounder output: <br/>
                      Maximum load: <br/>
                      Delay configuration:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      500 mA per output <br/>
                      By software
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Free contact relay output: <br/>
                      24V auxiliary output
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      10A a 30VCC <br/>
                      500 mA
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
                      Operative temperature:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      From -5C a 40C
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Relative humidity:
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
                      IP30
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
                      Siza CAD-150-4:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      460 mm x 360 mm x 120 mm
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Size CAD-150-8:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      525 mm x 360 mm x 120 mm
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Size CAD-150-8-PLUS:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      525 mm x 450 mm x 200 mm
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Weight (without batteries) CAD-150-4:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      7.65 kg
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                     Weight (without batteries) CAD-150-8:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      9.65 kg
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Weight (without batteries) CAD-150-8-PLUS:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      11, 10 kg
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Customizable type:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Latin by default
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Display size:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      240x128 dots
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
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      EN 54.2, EN 54-4 and EN 54-13
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700/60 hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="border-r border-gray-500 dark:border-gray-700 p-2 text-left w-1/4">
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      Certificate number:
                    </td>
                    <td className="p-2 border-r border-b border border-gray-500 dark:border-gray-700 break-all">
                      0370-CPR-1416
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
                Intrusion / Burglary Alarm Systems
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

export default LoopControl;