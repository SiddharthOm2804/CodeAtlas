import React from "react";
import Title from "./Title";
import { assets } from "../assets/assets";

const About = ()=>{
    return(
        <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20">
            <Title title='About Us' subTitle="Whether you're just starting out or sharpening your skills for interviews, this platform helps you practice Data Structures & Algorithms the smart way. Filter questions by Topic, Pattern, or Difficulty — and focus on what matters most. No clutter, no confusion — just clean, structured practice to help you crack any coding interview."/>
            <div className="flex flex-col gap-3 p-8 sm:flex-row sm:gap-6 sm:py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 pt-[20px]...">
                <img src={assets.Logo} alt="CodeAtLas" className="h-35"/>
                <img src={assets.leetcode} alt="LeetCode" className="h-35 pl-[100px]" />
                <img src={assets.GFG} alt="" className="h-35 pl-[50px]"/>
            </div>
        </div>
    )
}

export default About