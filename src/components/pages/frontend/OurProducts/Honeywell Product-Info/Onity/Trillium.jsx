import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';



const Trillium = () => {
  const productData = {
    title: "Trillium RFID",
    subtitle: "Designed with a one-piece module, this hotel lock can be accessed with RFID and DirectKey mobile access. ",
    description: "Designed for today’s modern aesthetics, Onity’s Trillium lock is available in a stylish one-piece module design with a low profile reader, RFID and optional Bluetooth® Low Energy (BLE) configurations. Trillium locks can be operated using Onity’s DirectKeyTM technology enabling guests to use an approved smartphone app to securely download their assigned key for easy access to controlled areas.",
    features: [
      "Simple to use",
      "Ideal for retrofit and new installation applications",
      "Compatible with Onity OnPortalTM system software",
      "Lock LEDs indicate lock status, including low battery level",
      "Powered by four AA batteries with a two year normal life",
      "Mobile access compatible",
      "Provides a wide range of design options for finish and levers",
      "DirectKey-ready: Optional on-board DirectKey module provides secure wireless communication of credentials from a user’s smartphone to a locking device via Bluetooth Smart communications",
      "Supports MIFARE Classic®, MIFARE Plus®, MIFARE Ultralight®, and MIFARE Ultralight C cards",
      "Reading technology: contactless RFID (ISO14443A, NFC)",
      "Multiple opening devices available: cards, wristbands, keychains, etc.",
      "Non-volatile memory: records last 500 openings including date, time and card used",
      "Programmable to customer needs (meeting rooms, offices, housekeeping, etc.)",
      "Corrosion-treated for normal atmospheric conditions",
      "Special weather kits for outdoors",
      "NXP CRYPTO1 or AES-128 card encryption"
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
        {/* Banner Header */}
        <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-6 text-center transition-colors duration-300">
          <h1 className="text-4xl md:text-5xl font-bold max-w-5xl mx-auto uppercase tracking-wider">
            {productData.title}
          </h1>
        </header>

         {/* Content Container */}
        <main className="max-w-6xl mx-auto shadow-xl my-10 p-6 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            
            {/* Main Product Info  */}
            <div className="lg:col-span-3 bg-gray-100 dark:bg-[#1e1e22] p-6 md:p-8 rounded-xl border border-transparent dark:border-gray-800 shadow-md transition-colors duration-300">
              
              <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-6 font-medium transition-colors">
                {productData.subtitle}
              </p>
              
              <section className="mb-8">
                <h2 className="font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">
                  Product Description:
                </h2>
                <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-6 font-medium transition-colors">
                  {productData.description}
                </p>
              </section>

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
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Lockcase
                      </td>
                      <td colSpan="3" className="p-3 border-r border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        ANSI Standard, Auto Dead-bolt, Latch Only, EURO, DIN, CIT (H-LOCK), BLA (CYLINDRICAL)
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Panic Release
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Yes
                      </td>
                    </tr>
                     <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Mechanical Key Override
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        EURO only
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Reader
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       MIFARE Classic®, MIFARE Plus®, MIFARE Ultralight® and MIFARE Ultralight C Supports keycards, wristbands and keyfobs.
                      </td>
                    </tr>

                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Mobile Access
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        DirectKey Mobile Access – upgrade/optional
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Encryption
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        128-AES
                      </td>
                    </tr>
                     <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Programming
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       PPCOM (Wired)
                      </td>
                    </tr>
                  <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       System Software Capability
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        OnPortalTM Portable Programmer Required (Wired)
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Encoder
                      </td>
                      <td colSpan="3" className="p-3 border-r border  border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Compact RFID
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Audit Trail
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        500, includes date, time and credential used
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Guest Privacy Function
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Yes
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Reader Color
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Black
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Metal Finishes
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Satin Nickel, Satin Chrome, Polished Chrome, Flat Black, Satin Brass, Polished Brass, Antique Brass
                      </td>
                    </tr>

                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Lever Options
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Wing, Granada, Toledo, Jerez, Barcelona, Sevilla*
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Approved Outdoor Finish
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       626 / Satin Chrome
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Supported Door Types
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Metal or wood doors. Cover plates available.
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Door Requirements
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Door Stile: 5” minimum Door Thickness: 1 3/8” narrow (35mm), 1-3/4” standard (45mm)
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        ADA Compliant
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Yes
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Power
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       1.5 VDC 4x AA alkaline batteries (for interior applications) or lithium batteries (for non-fire rated exterior applications)
                      </td>
                    </tr>
                     <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Battery location
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Controlled side of door in electronics module
                      </td>
                    </tr>
                      <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Battery life
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        2 years
                      </td>
                    </tr>

                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Low Battery Indicator
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        LED at lock
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        Certifications
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       FCC, CE, NOM, ANATEL, RoHS, REACH, ISO 14443 A, NFC
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Warranty
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                        2-year
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                      Extended Warranty Available
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Yes
                      </td>
                    </tr>

                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       UL
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       UL10C, 3 hours
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Storage Temperature
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       -40°F to 185°F (-40°C to 85°C)
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Operating Temperature
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Alkaline batteries: 0° F to 130° F (-18° C to 55° C),Lithium batteries: -40° F to 167° F (-40° C to 75° C)
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       Humidity
                      </td>
                      <td colSpan="3" className="p-3 border-r border border-gray-500 dark:border-gray-700 font-bold w-1/3 text-[17px] text-black dark:text-gray-200 bg-gray-200 dark:bg-gray-800/80">
                       0% to 95% non-condensing humidity at 140° F (60° C)

                      </td>
                    </tr>
                   
                </table>
              </section>

              {/* Tags & Social */}
           <div className="flex flex-wrap gap-3 mb-8 mt-10 border-b py-5 border-b-gray-400">
              <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">
               ONITY
              </span>
              
              <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">
                Hotel Locking Systems and Hotel Safes
              </span>
            </div>

            {/* SHARE SECTION */}
            <SocialShare title="Check out this product!" />

            </div>

            {/* Right Column: Sidebar */}
                <div className="lg:col-span-1 space-y-8">
                  <div className="bg-gray-300 dark:bg-[#1e1e22] p-6 rounded-xl shadow-sm border border-gray-400 dark:border-gray-800 transition-colors duration-300">
                    <h3 className="font-bold text-black dark:text-blue-400 text-xl mb-4 border-b border-black dark:border-gray-700 pb-2 transition-colors">More By ONITY</h3>
                       <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                          <NavLink to="/our-products/onity/directkey-with-serene" className='block'>
                              <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>Onity DirectKey with Serene</li>
                          </NavLink>
                          <NavLink to="/our-products/detnov/addressable-sounder" className='block'>
                              <li className='cursor-pointer hover:text-[#ff5f31] transition-colors break-words'>MAD-401 and MAD-402 Series Modules</li>
                          </NavLink>0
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

export default Trillium;