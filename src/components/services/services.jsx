import React from 'react';
import { Container } from '../reusable-container';


const Services = () => {
  return (
    <div className="mb-20 pt-10 pb-20" style={{
      backgroundImage: "url('/images/back.png')", backgroundColor: "#F5F7EB", backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
    >
      <Container>
        <div className="flex flex-col items-center gap-8">
          <div className='flex flex-col items-center gap-3'>
            <img src="/images/leaf2.png" alt="" />
            <p className="font-manrope font-bold text-[20px] md:text-[48px] leading-[60px] text-[#080809] capitalize w-[100%] md:w-[80%] text-center">
              Our Organic Framing Service For You!
            </p>
          </div>
          <div className='flex items-center justify-center gap-4'>
            <img src="/images/container1.png" alt="" className="w-[30%] h-[22%]" />
            <img src="/images/container2.png" alt="" className="w-[30%] h-[22%]" />
            <img src="/images/container3.png" alt="" className="w-[30%] h-[22%]" />
          </div>
        </div>
      </Container>
    </div>
  );
};

export { Services };
