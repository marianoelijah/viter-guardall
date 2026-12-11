
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
import {
  ShieldCheck,
  Building2,
  ExternalLink,
} from "lucide-react";

import SocialShare from "../OurProducts/Reusable/SocialShare";

// API Base URL
export const IMAGE_BASE_URL = import.meta.env.VITE_API_URL;

const companyLinks = [
  { name: "Home", path: "/" },
  { name: "Who We Are", path: "/who-we-are" },
  { name: "Our Products", path: "/our-products" },
  { name: "Our Clients", path: "/our-clients" },
  { name: "Contact Us", path: "/contacts" },
];

const Footer = () => {
  const [contactInfo, setContactInfo] = useState([]);
  const [offices, setOffices] = useState([]);

  // Fetch Footer Data
  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        const [contactRes, officeRes] = await Promise.all([
          fetch(`${IMAGE_BASE_URL}/api/footer-contact`),
          fetch(`${IMAGE_BASE_URL}/api/footer-offices`),
        ]);

        if (!contactRes.ok || !officeRes.ok) {
          throw new Error("Failed to fetch footer information.");
        }

        const [contactData, officeData] = await Promise.all([
          contactRes.json(),
          officeRes.json(),
        ]);

        setContactInfo(Array.isArray(contactData) ? contactData : []);
        setOffices(Array.isArray(officeData) ? officeData : []);
      } catch (error) {
        console.error("Footer data error:", error);
        setContactInfo([]);
        setOffices([]);
      }
    };

    fetchFooterData();
  }, []);

  return (
    <footer className="relative bg-white dark:bg-[#0d1d36] text-gray-300 font-poppins">

      {/* Top Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-800 via-[#ff5f31] to-blue-800" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 pt-14 pb-10">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">

          {/* Company Information */}
          <div className="lg:col-span-4 space-y-6">

            <Link to="/" className="inline-flex items-center">
              <img
                src="/assets/image/Client Logo/logo.png"
                alt="Guard-All Electronic Security Systems Inc."
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="text-sm leading-7 text-black dark:text-white max-w-md">
              Guard-All is a leading electronic security systems integrator
              in the Philippines, providing world-class, cost-effective
              solutions for commercial, industrial, governmental, and
              residential clients.
            </p>

            <div className="flex items-center gap-3 text-sm text-blue-500">
              <ShieldCheck className="text-[#ff5f31]" size={20} />
              <span className="font-medium">
                Your Trusted Security Solutions Partner
              </span>
            </div>

            {/* Social Sharing */}
            {/* <div className="pt-2">
              <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">
                Share Our Website
              </h4>

              <SocialShare title="Discover Guard-All Electronic Security Systems" />
            </div> */}

          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">

            <h3 className="text-black dark:text-white transition-colors font-bold text-base uppercase tracking-wider mb-6">
              Company
            </h3>

            <ul className="space-y-4">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-sm text-black dark:text-white hover:text-[#ff5f31] transition-colors duration-300"
                    >
                    <FaArrowRight
                      size={10}
                      className="text-[#ff5f31] opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">

            <h3 className="text-black dark:text-white transition-colors font-bold text-base uppercase tracking-wider mb-6">
              Contact Us
            </h3>

            {contactInfo.length > 0 ? (
              <ul className="space-y-5">
                {contactInfo.map((info) => {
                  const isPhone = info.type === "phone";

                  const href = isPhone
                    ? `tel:${String(info.value).replace(/[^\d+]/g, "")}`
                    : `mailto:${info.value}`;

                  return (
                    <li key={info.id}>
                      <a
                        href={href}
                        className="group flex items-start gap-4 text-sm text-black dark:text-white hover:text-white transition-colors duration-300"
                      >
                        <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-white/5 text-[#ff5f31] group-hover:bg-[#ff5f31] group-hover:text-white transition-all duration-300">
                          {isPhone ? (
                            <FaPhone size={15} 
                            />
                          ) : (
                            <FaEnvelope size={15}
                            />
                          )}
                        </div>

                        <span className="pt-2 break-all">
                          {info.value}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">
                Contact information currently unavailable.
              </p>
            )}

          </div>

          {/* Office Locations */}
          <div className="lg:col-span-3">

            <h3 className="text-black dark:text-white transition-colors font-bold text-base uppercase tracking-wider mb-6">
              Our Offices
            </h3>

            {offices.length > 0 ? (
              <ul className="space-y-5">
                {offices.map((office) => (
                  <li key={office.id} className="flex items-start gap-4">

                    <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-white/5 text-[#ff5f31]">
                      <FaMapMarkerAlt size={16} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-black dark:text-white transition-colors mb-1">
                        {office.city}
                      </h4>

                      <a
                        href={office.map_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-start gap-2 text-sm leading-6 text-black dark:text-white hover:text-[#ff5f31] transition-colors duration-300"
                      >
                        <span>{office.address}</span>
                        <ExternalLink
                          size={15}
                          className="shrink-0 mt-1"
                        />
                      </a>
                    </div>

                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">
                Office information currently unavailable.
              </p>
            )}

          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-14 pt-7">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">

            <p className="text-xs md:text-sm text-gray-500">
              © {new Date().getFullYear()}{" "}
              <span className="text-gray-400 font-semibold">
                Guard-All Electronic Security Systems Inc.
              </span>
              {" "}All Rights Reserved.
            </p>

            <p className="text-xs text-gray-600 flex items-center gap-2">
              <Building2 size={14} className="text-[#ff5f31]" />
             Guard-All Electronic Security Systems Integrator
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
