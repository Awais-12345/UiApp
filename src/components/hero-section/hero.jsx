import { Container } from "../reusable-container"
const Hero = () => {
  return (
    <div className="mb-20 mt-[103px]"
      style={{
        backgroundImage: `linear-gradient(102.51deg, rgba(27, 128, 87, 0.8) 9.14%, rgba(27, 128, 87, 0.8) 42.83%,  rgba(27, 128, 87, 0.48) 95.1%), url('/images/img2.jpg')`,
        backgroundSize: 'cover',       // image container ko fully cover kare
        backgroundPosition: 'center',  // image ko center me rakhe
        backgroundRepeat: 'no-repeat', // repeat na ho
        height: 'auto',               // viewport height ke barabar, responsive
      }}
    >
      <Container>
        {/* Overlay content */}
        <div
          className="
          flex flex-col gap-12 
          w-full max-w-[880px] 
          py-[80px] sm:py-[100px] pl-[30px] sm:pl-[25px] md:pl-[50px] lg:pl-[100px] xl:pl-[144px] 2xl:pl-[339px]
  "
        >
          {/* Subtitle */}
          <div>
            <div>
              <span
                className="
               pt-[7px] pb-[8px] pl-[19px] pr-[35px]
               bg-[#F8C519] text-[#FFFFFF]
               font-[Leckerli_One] font-[400]
               leading-[36px] sm:leading-[40px] md:leading-[44px]
               tracking-[1.97px]
        "
              >
                Garden Fresh Fruits
              </span>
            </div>

            {/* Heading */}
            <h1
              className="
             text-white font-[Manrope] font-extrabold
             text-[50px] xs:text-[55px] sm:text-[70px] md:text-[85px] lg:text-[90px] xl:text-[80px] 2xl:text-[60px]
             leading-[50px] sm:leading-[60px] md:leading-[75px]
             mb-5
  "
            >

              Fresh From the Farm to Your Table
            </h1>

            {/* Paragraph */}
            <p
              className="
             text-white font-[Inter] font-[400]
             text-[14px] sm:text-[18px] md:text-[24px] lg:text-[20px] 2xl:text-[15px]
             leading-[26px] sm:leading-[30px] md:leading-[34.13px]
      "
            >
              Enjoy the freshest produce, grown sustainably and delivered with care.
              Together, we’re building a community that values quality, health, and connection.
            </p>
          </div>

          {/* Button */}
          <div>
            <button
              className="
             bg-[#FFFFFF] text-[#50A72C] rounded-full
             font-[Inter] font-[600]
             text-[16px] sm:text-[18px] md:text-[19px]
             leading-[18px]
             tracking-[0.61px]
             pt-[15px] sm:pt-[17px] md:pt-[24px]
             pb-[15px] sm:pb-[18px] md:pb-[25px]
             px-[28px] sm:px-[32px] md:px-[36px]
             max-w-[321px]
      "
            >
              Enter Marketplace
            </button>
          </div>
        </div>
      </Container>
    </div>
  )
}

export { Hero }
