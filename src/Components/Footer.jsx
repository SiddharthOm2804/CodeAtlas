import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
    return(
        <>
            <footer className="flex flex-col bg-black/15 items-center justify-around w-full py-16 text-sm text-gray-800/70">
                <div className="flex items-center gap-8">
                    <a href="#" className="font-medium text-gray-500 hover:text-black transition-all">
                        Home
                    </a>
                    <a href="#" className="font-medium text-gray-500 hover:text-black transition-all">
                        About
                    </a>
                    <a href="#" className="font-medium text-gray-500 hover:text-black transition-all">
                        Services
                    </a>
                    <a href="#" className="font-medium text-gray-500 hover:text-black transition-all">
                        Contact
                    </a>
                    <a href="#" className="font-medium text-gray-500 hover:text-black transition-all">
                        Help
                    </a>
                </div>
                <div className="flex items-center gap-4 mt-8 text-indigo-500">
                    <a href="#" className="hover:-translate-y-0.5 transition-all duration-300">
                        <img src={assets.facebookIcon} alt="facebook-icon" className="w-6" />
                    </a>
                    <a href="#" className="hover:-translate-y-0.5 transition-all duration-300">
                        <img src={assets.instagramIcon} alt="instaIcon-icon" className="w-6" />
                    </a>
                    <a href="#" className="hover:-translate-y-0.5 transition-all duration-300">
                        <img src={assets.twitterIcon} alt="Twitter-icon" className="w-6" />
                    </a>
                    <a href="#" className="hover:-translate-y-0.5 transition-all duration-300">
                        <img src={assets.linkendinIcon} alt="Linkdin-icon" className="w-6" />
                    </a>
                </div>
                <p className="mt-8 text-center">Copyright © 2025 <a href="/">CodeAtlas</a>. All rights reservered.</p>
            </footer>
        </>
    )
}

export default Footer