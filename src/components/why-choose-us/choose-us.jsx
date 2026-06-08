import React from "react";
import { Container } from "../reusable-container";


const ChooseUs = () => {
  return (
    <div>
      <Container>
        <div className="flex flex-col md:flex-row gap-20 items-center mb-24 xl:pl-10 2xl:pl-60">
          {/* Left Section */}
          <div className="flex flex-col md:flex-row items-center gap-9">
            <img src="/images/leaf.png" alt="Leaf" />
            <div className="max-w-[500px]">
              <img
                src="/images/img9.png"
                alt="Farm"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
          {/* Right Section */}
          <div className="max-w-[500px] text-center md:text-left">

            {/* Subheading */}
            <p className="font-caveat font-bold italic text-[#50A72C] text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] 2xl:text-[24px] leading-[14px] sm:leading-[18px] md:leading-[20px] lg:leading-[22px] xl:leading-[24px] 2xl:leading-[24px] mb-1">
              Why Choose Us!
            </p>

            {/* Heading */}
            <h1 className="font-manrope font-extrabold text-[24px] sm:text-[28px] md:text-[40px] lg:text-[44px] xl:text-[42px] 2xl:text-[44px] leading-[28px] sm:leading-[34px] md:leading-[40px] lg:leading-[46px] xl:leading-[50px] 2xl:leading-[54px] text-[#2A491D] mb-3">
              The Marketplace You Can Trust
            </h1>

            {/* Paragraph */}
            <p className="font-manrope font-medium text-[12px] sm:text-[14px] md:text-[15px] lg:text-[16px] xl:text-[16px] 2xl:text-[16px] leading-[18px] sm:leading-[22px] md:leading-[24px] lg:leading-[26px] xl:leading-[30px] 2xl:leading-[30px] text-[#7D8978] mb-6">
              There are many variations of passages of Lorem Ipsum available, but the majority
              have suffered alteration in some form, by injected humour, or randomised words
              which don't look even.
              <br />
              <br />
              There are many variations of passages of Lorem Ipsum available, but the majority
              have suffered alteration in some form.
            </p>

            {/* Button */}
            <button className="bg-[#50A72C] text-white font-manrope font-bold text-[12px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[14px] 2xl:text-[14px] px-6 sm:px-8 md:px-10 lg:px-12 xl:px-12 2xl:px-14 py-2 rounded-full hover:bg-[#459626] transition-colors duration-300">
              Join Today!
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export { ChooseUs };
