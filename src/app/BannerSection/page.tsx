import React from 'react';
import Image from 'next/image';
import BannerImage from '/public/banner.png';
const page = () => {
    return (
        <section className='flex justify-between mt-9 items-center px-10 py-5 bg-[#222630] text-white  w-full max-w-[1850px] mx-auto rounded-3xl'>
            <div className='flex flex-col gap-5 w-full p-12'>
                <p className='text-[#C2F800] text-[12px]'>WORKOUT LIBRARY</p>
                <h1 className='text-5xl font-bold'>TRAIN WITH INTENT. LOG <br /> EVERY SET.</h1>
                <p className='text-gray-200'>FitLog is a dark, no-nonsense gym companion: pick a lift,  lock it <br /> into today is plan, and watch the week is work add up.</p>
                <div><button className='bg-[#C2F800] text-[#0b0c0f] font-bold py-3 px-5 rounded-2xl hover:bg-[#a8d900] transition-colors duration-300 mt-5'>
                        BROWSE WORKOUTS
                </button>
                </div>
            </div>
            
            <div>
                <Image src={BannerImage} alt="Banner Image" width={500} height={350} />

                
            </div>



            
        </section>
    );
};

export default page;