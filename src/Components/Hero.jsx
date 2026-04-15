import React from "react";

const Hero = ()=>{
    return(
        <div className="flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url('../src/assets/Background.png')] bg-no-repeat bg-cover bg-center h-screen">
            <div className="flex flex-col items-center justify-center w-full text-black">
                <h1 class="text-10xl md:text-[45px]">
                    Think in Patterns. Code with Purpose.
                </h1>
                <p class="text-base mt-10">A smarter way to approach DSA through intentional, pattern-based practice.</p>
                <div class="flex items-center gap-2 mt-8 text-l">
                    <button class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 cursor-pointer transition rounded-full">Let's Explore</button>
                </div>
            </div>
        </div>
    )
}

export default Hero;