import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../../partials/Header';
import Footer from '../../../partials/Footer';
import SocialShare from '../../Reusable/SocialShare';



const Gen5 = () => {
//   const specs = [
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//     { label: "", value: "" },
//   ];

  const productFeatures = [
    "Input UID Provides an alphanumeric keypad for users to enter their user ID.",
    "Multi Access Provides 2 or 3-user authentication for the withdrawal of critical keys.",
    "Read Card Provides administrators/users with the convenience of reading card IDs, especially when a lost card is found.",
    "View Status  Provides administrators with a one-glance overview of all key statuses.",
    "User Info  Allows users to change their PIN and view which keys they are authorized to withdraw, as well as their key status.",
    "Admin Setting Allows administrators to: Carry out system management, View/export transaction records with photo footage, Manage user profiles (add/edit/delete).",
    "Forget Card  Allows users, once a month, to access the key system without their access card in a 2FA setup.",
    "Send OTP  Allows ad hoc users to access the key system via an OTP remotely issued by an administrator through an optional GSM modem.",
    "Login Pin  Provides a numeric keypad for users to enter their PIN.",
    "Facial Recognition (FR)  Allows for access via FR plus the convenient facial enrolment of users in the presence of an administrator.",
  ];

  return (
    <>
    <Header />
     <div className="bg-gray-100 dark:bg-[#121214] min-h-screen font-sans text-slate-800 dark:text-gray-200 transition-colors duration-300">
      {/* Header Banner */}
      <header className="bg-[#7f95b8] dark:bg-blue-950/70 text-white py-14 px-4 text-center transition-colors duration-300">
        <h1 className="text-5xl md:text-5xl font-bold max-w-4xl mx-auto leading-tight">
          iKLAS Gen 5 Touchscreen
        </h1>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto bg-gray-200 dark:bg-[#1e1e22] border border-transparent dark:border-gray-800 transition-colors shadow-lg my-10 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Left Column: Product Info */}
          <div className="lg:col-span-3">
            <p className="text-[17px] text-gray-800 dark:text-gray-300 mb-8 border-l-4 border-[#8ba4cc] dark:border-blue-500 pl-4">
               A contactless card reader and RFID key-tag reader designed to complement the iKLAS Key Management System.
            </p>

            <section className="mb-8">
              <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl text-black dark:text-blue-400 mb-2 transition-colors">Product Description:</h2>
              <p className="text-[17px] text-gray-800 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                 The 7″ Colour Touchscreen of the latest iKLAS GEN-5 incorporates a colour camera, card reader,
                 key-tag reader, and (optional) QR code reader, providing all-encompassing access control 
                 solutions within a single panel.
              </p>

               <h2 className="bg-gray-300 dark:bg-[#1e1e22] p-2 rounded shadow-sm border mt-5 border-gray-400 dark:border-gray-800 duration-300 font-bold text-xl mb-3 text-black dark:text-blue-400 transition-colors">Product Features:</h2>
            <ul className="list-disc pl-6 text-gray-800 dark:text-gray-300 text-[17px] space-y-1 mb-8">
              {productFeatures.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
            </section>


            {/* Technical Specifications Table */}
            {/* <section>
              <h2 className="font-bold text-xl text-black dark:text-blue-400 mb-4 transition-colors">Technical Specification:</h2>
              <div className="border border-gray-500 dark:border-gray-700 overflow-hidden rounded-sm">
                <table className="w-full border border-gray-800 text-gray-800 divine-x border-r text-[17px]">
                  
                  <tbody className="divide-y divide-gray-800 p-2.5 font-bold uppercase tracking-widest text-gray-800 dark:text-blue-400 text-[17px] border-b border-gray-500 dark:border-gray-700">
                    {specs.map((spec, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-00' : 'bg-gray-00'}>
                        <td className="p-3 text-gray-800 dark:text-gray-200 text-[15px] leading-normal">
                          {spec.label}
                        </td>
                        <td className="p-3 text-gray-800 dark:text-gray-200 text-[15px] leading-normal">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section> */}
            
             
            {/* Tags & Social */}
           <div className="flex flex-wrap gap-3 mb-8 mt-10">
              <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">
                UBERGARD
              </span>
              
              <span className="bg-[#ff5f31] text-white px-2 py-1 rounded">
                Access Control System
              </span>
            </div>

            {/* SHARE SECTION */}
            <SocialShare title="Check out this product!" />

          </div>

          {/* Right Column: Sidebar */}
          <div className="lg:col-span-1 space-y-8">
              <div className="bg-gray-300 dark:bg-[#1e1e22] p-6 rounded shadow-sm border border-gray-400 dark:border-gray-800 transition-colors duration-300">
            <h3 className="font-bold text-black dark:text-blue-400 text-xl mb-4 border-b border-black dark:border-gray-700 pb-2 transition-colors">More By UBERGARD</h3>
            <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                <NavLink to="/our-products/onity/directkey-with-serene" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>Onity DirectKey with Serene</li>
                </NavLink>
                <NavLink to="/our-products/detnov/addressable-sounder" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>MAD-401 and MAD-402 Series Modules</li>
                </NavLink>
                <NavLink to="/our-products/acti/bay-raid-backmount-standalone" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>INR 415 256-Channel RAID Standalone</li>
                </NavLink>
                <NavLink to="/our-products/acti/channel-tower-strandalone" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>GNR 340 100-Channel Tower NVR</li>
                </NavLink>
                <NavLink to="/our-products/acti/bay-raid-backmount-standalone" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>INR 415 256-Channel RAID Standalone</li>
                </NavLink>
                <NavLink to="/our-products/acti/channel-tower-strandalone" className='block'>
                  <li className='cursor-pointer hover:text-[#ff5f31] transition-colors'>GNR 340 100-Channel Tower NVR</li>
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

export default Gen5;