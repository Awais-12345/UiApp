import React from "react";
import { Container } from "../reusable-container";


const Footer = () => {
  return (
    <div className="bg-[#30854E]">
      <Container>
        {/* TOP SECTION */}
        <div className="max-w-[1375px] flex flex-col gap-5 py-3 md:flex-row justify-evenly items-center text-white md:py-8 lg:px-6 2xl:pl-64">

          {/* Logo + Text */}
          <div>
            <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
              <img src="/images/img10.png" alt="logo" className="w-10" />

              {/* Title */}
              <h2 className="
                  font-semibold
                  text-[18px] leading-[24px]                 /* mobile */
                  sm:text-[19px] sm:leading-[26px]          
                  md:text-[20px] md:leading-[28px]          
                  lg:text-[20px] lg:leading-[28px]          
                  xl:text-[20px] xl:leading-[30px]          
                  2xl:text-[20px] 2xl:leading-[32px]        /* already set */
                ">
                FarmStand
              </h2>
            </div>

            {/* Paragraph */}
            <p className="
                font-inter font-normal
                text-[14px] leading-[22px]                 /* mobile */
                sm:text-[14px] sm:leading-[24px]
                md:text-[12px] md:leading-[20px]
                lg:text-[15px] lg:leading-[26px]
                xl:text-[15px] xl:leading-[26px]
                2xl:text-[15px] 2xl:leading-[28px]         /* already added */
              ">
              Enjoy the freshest produce, grown<br />sustainably and delivered with care.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="
                font-inter font-semibold
                text-[18px] leading-[30px]                /* mobile */
                sm:text-[19px] sm:leading-[32px]
                md:text-[16px] md:leading-[30px]
                lg:text-[20px] lg:leading-[34px]
                xl:text-[20px] xl:leading-[36px]
                2xl:text-[20px] 2xl:leading-[36px]
                mb-3
              ">
              Quick Links
            </h3>

            <div className="flex flex-col md:flex-row gap-16">
              <p className="
                  font-inter font-normal
                  text-[15px] leading-[22px]
                  sm:text-[16px] sm:leading-[22px]
                  md:text-[12px] md:leading-[20px]
                  lg:text-[17px] lg:leading-[24px]
                  xl:text-[17px] xl:leading-[24px]
                  2xl:text-[17px] 2xl:leading-[24px]
                ">Home</p>

              <p className="
                  font-inter font-normal
                  text-[15px] leading-[22px]
                  sm:text-[16px] sm:leading-[22px]
                  md:text-[12px] md:leading-[20px]
                  lg:text-[17px] lg:leading-[24px]
                  xl:text-[17px] xl:leading-[24px]
                  2xl:text-[17px] 2xl:leading-[24px]
                ">Farmers</p>

              <p className="
                  font-inter font-normal
                  text-[15px] leading-[22px]
                  sm:text-[16px] sm:leading-[22px]
                  md:text-[12px] md:leading-[20px]
                  lg:text-[17px] lg:leading-[24px]
                  xl:text-[17px] xl:leading-[24px]
                  2xl:text-[17px] 2xl:leading-[24px]
                ">Marketplace</p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-2">

            {/* Address */}
            <div className="flex items-center justify-center md:justify-start gap-3">
              <img src="/images/icon.png" alt="address" className="w-3" />
              <p className="
                  font-inter font-normal
                  text-[14px] leading-[22px]
                  sm:text-[15px] sm:leading-[24px]
                  md:text-[15px] md:leading-[24px]
                  lg:text-[15px] lg:leading-[24px]
                  xl:text-[15px] xl:leading-[24px]
                  2xl:text-[15px] 2xl:leading-[24px]
                ">
                23/A Road, Newyork City
              </p>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-center md:justify-start gap-3">
              <img src="/images/icon2.png" alt="phone" className="w-3" />
              <p className="
                  font-inter font-normal
                  text-[14px] leading-[22px]
                  sm:text-[15px] sm:leading-[24px]
                  md:text-[12px] md:leading-[20px]
                  lg:text-[15px] lg:leading-[24px]
                  xl:text-[15px] xl:leading-[24px]
                  2xl:text-[15px] 2xl:leading-[24px]
                ">
                +9888-256-666
              </p>
            </div>
          </div>
        </div>

        <hr className="border-white/30" />

        {/* Bottom bar */}
        <div className="max-w-[1375px] flex flex-col md:flex-row justify-between items-center text-white md:px-14 lg:px-36 py-4 2xl:pl-80">
          <p className="text-sm">© 2024 All Rights Reserved by FarmStand.</p>
          <div className="flex items-center gap-2">
            <span>English</span>
            <img src="/images/img11.png" alt="lang" className="w-5" />
            <span>Español</span>
          </div>
        </div>
      </Container>
    </div>
  );
};

export { Footer };
