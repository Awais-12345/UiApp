import React from 'react'
import { Container } from '../reusable-container'


const Process = () => {
    return (
        <div className='flex flex-col items-center justify-center gap-24 mb-20' style={{
            backgroundImage: "url('/images/leftback.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
        }}>
            <Container>
                <div>
                    <div className='flex flex-col items-center justify-center gap-10'>
                        <div className="text-center mx-auto max-w-[90%] sm:max-w-[80%] md:max-w-[70%]">
                            {/* Subheading */}
                            <span className="font-[Caveat] font-bold italic text-[12px] sm:text-[15px] md:text-[22px] lg:text-[30px] xl:text-[34px] 2xl:text-[38px] text-[#50A72C] block mb-2">
                                Our Process
                            </span>
                            {/* Heading */}
                            <h1 className="font-[Manrope] font-bold text-[30px] sm:text-[28px] md:text-[36px] lg:text-[60px] xl:text-[70px] 2xl:text-[80px] text-[#2A491D] leading-[22px] sm:leading-[26px] md:leading-[42px] lg:leading-[70px] xl:leading-[80px] 2xl:leading-[90px] mb-4">
                                How We Vet Our Farmers
                            </h1>

                            {/* Paragraph */}
                            <p className="font-[Manrope] font-medium text-[9px] sm:text-[11px] md:text-[12px] lg:text-[16px] xl:text-[18px] 2xl:text-[23px] text-[#7D8978] leading-[14px] sm:leading-[18px] md:leading-[22px] lg:leading-[28px] xl:leading-[32px] 2xl:leading-[36px]">
                                There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even.
                            </p>

                        </div>
                        {/* ✅ Images responsive (only this part updated) */}
                        <div className="flex flex-wrap justify-center gap-10 max-w-[1375px] lg:pl-12 xl:pl-9 2xl:pl-20">

                            {/* Step 01 */}
                            <div className="flex flex-col items-center justify-center gap-5 w-full sm:w-[45%] lg:w-[30%]">
                                <img
                                    src="/images/tomato.png"
                                    alt=""
                                    className="w-[120px] sm:w-[150px] md:w-[180px] lg:w-[200px] xl:w-[220px] 2xl:w-[240px]"
                                />
                                <div className="text-center">
                                    <span className="font-DMSans font-semibold text-[16px] sm:text-[18px] md:text-[18px] lg:text-[18px] text-[#50A72C] uppercase">
                                        Step - 01
                                    </span>
                                    <h1 className="font-[Lexend] font-bold text-[20px] sm:text-[24px] md:text-[26px] lg:text-[24px] xl:text-[29px] 2xl:text-[36px] text-[#080809]">
                                        List Product by Farmers
                                    </h1>
                                    <p className="font-DMSans font-normal text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] 2xl:text-[24px] leading-[22px] sm:leading-[26px] md:leading-[28px] lg:leading-[32px] xl:leading-[34px] 2xl:leading-[36px] text-[#54595F]">
                                        Farmers showcase their products in the marketplace. Make your harvest available to customers.
                                    </p>
                                </div>
                            </div>

                            {/* Step 02 */}
                            <div className="flex flex-col items-center justify-center gap-5 w-full sm:w-[45%] lg:w-[30%]">
                                <img
                                    src="/images/copy.png"
                                    alt=""
                                    className="w-[120px] sm:w-[150px] md:w-[180px] lg:w-[200px] xl:w-[220px] 2xl:w-[240px]"
                                />
                                <div className="text-center">
                                    <span className="font-DMSans font-semibold text-[16px] sm:text-[18px] md:text-[18px] lg:text-[18px] text-[#50A72C] uppercase">
                                        Step - 02
                                    </span>
                                    <h1 className="font-[Lexend] font-bold text-[20px] sm:text-[24px] md:text-[26px] lg:text-[24px] xl:text-[31px] 2xl:text-[36px] text-[#080809]">
                                        Order from Customer
                                    </h1>
                                    <p className="font-DMSans font-normal text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] 2xl:text-[24px] leading-[22px] sm:leading-[26px] md:leading-[28px] lg:leading-[32px] xl:leading-[34px] 2xl:leading-[36px] text-[#54595F]">
                                        Customers browse and purchase fresh products. Enjoy fresh fruits and vegetables produced from the farmers.
                                    </p>
                                </div>
                            </div>

                            {/* Step 03 */}
                            <div className="flex flex-col items-center justify-center gap-5 w-full sm:w-[45%] lg:w-[30%]">
                                <img
                                    src="/images/tokery.png"
                                    alt=""
                                    className="w-[120px] sm:w-[150px] md:w-[180px] lg:w-[200px] xl:w-[220px] 2xl:w-[240px]"
                                />
                                <div className="text-center">
                                    <span className="font-DMSans font-semibold text-[16px] sm:text-[18px] md:text-[18px] lg:text-[18px] text-[#50A72C] uppercase">
                                        Step - 03
                                    </span>
                                    <h1 className="font-[Lexend] font-bold text-[20px] sm:text-[24px] md:text-[26px] lg:text-[24px] xl:text-[31px] 2xl:text-[36px] text-[#080809]">
                                        Deliver to Customer
                                    </h1>
                                    <p className="font-DMSans font-normal text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] 2xl:text-[24px] leading-[22px] sm:leading-[26px] md:leading-[28px] lg:leading-[32px] xl:leading-[34px] 2xl:leading-[36px] text-[#54595F]">
                                        We will make sure timely delivery to your doorstep. Freshness delivered with care to your table.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
            <Container>
                <div>
                    <button
                        className="bg-[#50A72C] text-white font-inter font-semibold px-16 py-4 rounded-full hover:bg-[#459626] transition"
                    >
                        Enter Marketplace
                    </button>
                </div>
            </Container>
        </div>
    )
}

export { Process }
