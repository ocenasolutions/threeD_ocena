import React from "react";
import { Link } from "react-router-dom";

const footerLinks = {
  Services: [
    { name: "Full Stack Delivery", path: "/3d-web-design" },
    { name: "AI Solutions", path: "/ai-solutions" },
    { name: "Blockchain Systems", path: "/services" },
  ],
  Company: [
    { name: "About", path: "/about" },
    { name: "Careers", path: "/careers" },
    { name: "Blog", path: "/blog" },
    { name: "Process", path: "/process" },
  ],
  Legal: [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms of Service", path: "/terms" },
    { name: "FAQ", path: "/faq" },
  ],
};

export function Footer() {
  return (
    <footer className="z-10 border-t border-white/10 bg-black/50 backdrop-blur-md pt-20 pb-10 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
        <div className="lg:col-span-2">
          <Link to="/" className="text-3xl font-display font-bold tracking-tighter text-white flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400" />
            OCENA
          </Link>
          <p className="text-gray-400 max-w-sm mb-8">
            Ocena Smart Solutions builds AI, full stack, blockchain, cloud, and automation systems for ambitious teams that need premium execution.
          </p>
        </div>

        {Object.entries(footerLinks).map(([category, links]) => (
          <div key={category}>
            <h3 className="font-semibold text-white mb-6 font-display">{category}</h3>
            <ul className="flex flex-col gap-4">
              {links.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Ocena Smart Solutions. All rights reserved.</p>
        <div className="flex items-center gap-4">
          {["LinkedIn", "Instagram", "GitHub", "Email"].map((social) => (
            <a key={social} href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
