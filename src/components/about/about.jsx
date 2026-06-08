
const About = () => {
    return (
            <div className="flex flex-col md:flex-row justify-center gap-10 mb-20 pl-8 2xl:pl-20">
                {/* Left Section */}
                <div className="flex flex-col md:flex-row items-center gap-20">
                    <div>
                        <img src="/images/leaf.png" alt="Leaf" />
                    </div>
                    {/* Text Content */}
                    <div className="text-center md:text-left md:max-w-[500px]">

                        {/* Tagline */}
                        <span
                            className="
      font-caveat font-bold text-[#50A72C]
      text-[20px] sm:text-[24px] md:text-[16px] lg:text-[18px] xl:text-[20px] 2xl:text-[24px] leading-[24px]
    "
                        >
                            Get to Know us
                        </span>

                        {/* Heading */}
                        <h1
                            className="
      font-manrope font-extrabold text-[#2A491D]
      text-[28px] sm:text-[32px] md:text-[15px] lg:text-[25px] xl:text-[40px] 2xl:text-[40px]
      leading-[34px] sm:leading-[38px] md:leading-[30px] lg:leading-[35px] xl:leading-[46px] 2xl:leading-[50px]
      mb-[31px]
    "
                        >
                            Provider of only organic & healthy food
                        </h1>

                        {/* Paragraph */}
                        <p
                            className="
      font-manrope font-medium text-[#7D8978]
      text-[14px] sm:text-[15px] md:text-[7px] lg:text-[12px] xl:text-[14px] 2xl:text-[16px]
      leading-[22px] sm:leading-[24px] md:leading-[13px] lg:leading-[20px] xl:leading-[25px] 2xl:leading-[30px]
      mb-[39px]
    "
                        >
                            There are many variations of passages of Lorem Ipsum available,
                            but the majority have suffered alteration in some form, by
                            injected humour, or randomised words which don't look even.
                        </p>

                        {/* Feature Boxes */}
                        <div className="flex gap-5 mb-[60px]">

                            {/* Box 1 */}
                            <div>
                                {/* ICON + TITLE */}
                                <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
                                    <img src="/images/good.png" alt="Local Growth" className="w-5 md:w-4" />

                                    <span
                                        className="
        font-manrope font-extrabold text-[#2A491D]
        text-[16px] sm:text-[17px] md:text-[10px] lg:text-[14px] xl:text-[18px] 2xl:text-[18px]
        leading-[22px] sm:leading-[24px] md:leading-[16px] lg:leading-[20px] xl:leading-[28px] 2xl:leading-[28px]
      "
                                    >
                                        Local Growth
                                    </span>
                                </div>

                                {/* PARAGRAPH */}
                                <p
                                    className="
      font-manrope font-medium text-[#7D8978]
      text-[14px] sm:text-[15px] md:text-[7px] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]
      leading-[22px] sm:leading-[24px] md:leading-[10px] lg:leading-[24px] xl:leading-[28px] 2xl:leading-[30px]
    "
                                >
                                    Lorem ipsum dolor sit amet, consectetur notted.
                                </p>
                            </div>


                            {/* Box 2 */}
                            <div>
                                {/* ICON + TITLE */}
                                <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
                                    <img src="/images/good.png" alt="Healthy Food" className="w-5 md:w-4" />

                                    <span
                                        className="
        font-manrope font-extrabold text-[#2A491D]
        text-[16px] sm:text-[17px] md:text-[10px] lg:text-[14px] xl:text-[18px] 2xl:text-[18px]
        leading-[22px] sm:leading-[24px] md:leading-[16px] lg:leading-[20px] xl:leading-[28px] 2xl:leading-[28px]
      "
                                    >
                                        Healthy Food
                                    </span>
                                </div>

                                {/* PARAGRAPH */}
                                <p
                                    className="
      font-manrope font-medium text-[#7D8978]
      text-[14px] sm:text-[15px] md:text-[7px] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]
      leading-[22px] sm:leading-[24px] md:leading-[10px] lg:leading-[24px] xl:leading-[28px] 2xl:leading-[30px]
    "
                                >
                                    Lorem ipsum dolor sit amet, consectetur notted.
                                </p>
                            </div>


                        </div>

                        {/* Button */}
                        <button
                            className="
      bg-[#50A72C] text-white font-manrope font-extrabold rounded-full
      text-[14px] sm:text-[15px] md:text-[12px] lg:text-[12px] xl:text-[14px] 2xl:text-[14px]
      leading-[24px] sm:leading-[26px] md:leading-[25px] lg:leading-[28px] xl:leading-[30px] 2xl:leading-[30px]
      pt-[14px] pb-[17px] px-[40px]
    "
                        >
                            Discover more
                        </button>

                    </div>
                </div>
                {/* Right Image */}
                <div className="md:pr-[100px] max-w-[700px]">
                    <img
                        src="/images/img4.png"
                        alt="Farm"
                        className="max-w-full h-auto object-contain"
                    />
                </div>
            </div>
    );
};

export { About };
