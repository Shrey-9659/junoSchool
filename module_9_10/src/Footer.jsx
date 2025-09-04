import { Github, Linkedin, Settings, Twitch, Twitter } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <footer className=" bg-gray-900 border-t border-gray-800">
      <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className=" py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Logo and Copyright */}
            <div className="flex items-center mb-4 md:mb-0">
              <div className=" w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center">
                <Settings className=" text-white w-4 h-4" />
              </div>
              <span className=" ml-2 text-white font-medium">Juno School</span>
              <span className=" ml-4 text-white text-sm">2025</span>
            </div>
            {/* Social Links */}
            <div className=" flex space-x-4">
                <a href="#" className=" text-gray-400 hover:text-white transition-colors duration-200">
                    <Github className=" w-5 h-5"/>
                </a>
                <a href="#" className=" text-gray-400 hover:text-white transition-colors duration-200">
                    <Twitch className=" w-5 h-5"/>
                </a>
                <a href="#" className=" text-gray-400 hover:text-white transition-colors duration-200">
                    <Linkedin className=" w-5 h-5"/>
                </a>
                <a href="#" className=" text-gray-400 hover:text-white transition-colors duration-200">
                    <Twitter className=" w-5 h-5"/>
                </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
