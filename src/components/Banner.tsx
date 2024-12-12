"use client";
import Image from "next/image";
import { BannerProps } from "@/types/type";
import SliderSwip from "./SliderSwip";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import Container from "./Container";
import Form from "./Form";

interface Props {
  data: BannerProps[];
}
const Banner: React.FC<Props> = ({ data }) => {
  return (
    <section className="lg:pb-10 pb-5">
      <div className="max-w-[1600px] mx-auto">
        {/* <SliderSwip
          data={data}
          modules={[Pagination, Autoplay, Navigation]}
          // navigation={true}
          pagination={{
            clickable: true,
            el: ".pagination_banner",
            type: "bullets",
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true}
          speed={900}
          slidesPerView={1}
          classNameSwiper="mySwiper accommodation btn-position"
        >
          {(item) => (
            <div className="relative w-full lg:aspect-[4/1.2] aspect-square">
              <Image
                src={item.src}
                alt="banner-image"
                fill
                className="object-cover"
              />
              <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-black-primary/40 lg:px-[3.37rem] px-4 py-6">
                <div className="text-center flex flex-col justify-center max-w-4xl max-sm:px-2">
                  <h1 className="text-2xl max-md:tracking-wider lg:text-[2.5rem]/[3.125rem] lg:px-5 font-normal text-white capitalize ">
                    {item.title}
                  </h1>
                  <p className="text-white mt-4 lg:text-lg">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          )}
        </SliderSwip>
        <div className="pagination pagination_banner flex justify-center items-center gap-1 mt-5"></div> */}
        <div className="lg:aspect-[4/1.5] aspect-[4/8.5] relative w-full">
          <Image
            src={data[0].src}
            alt="banner-image"
            fill
            className="object-cover"
          />
          <div className="absolute top-0 left-0 flex items-center justify-center w-full h-full bg-black-primary/40 lg:px-[3.37rem]  lg:py-6">
            <Container>
              <div className="w-full h-full grid lg:grid-cols-2 grid-cols-1 items-center justify-center gap-5">
                <div className=" flex flex-col justify-center gap-4">
                  <h1 className="text-2xl max-md:tracking-wider lg:text-[2.5rem]/[3.125rem] font-normal text-white capitalize " dangerouslySetInnerHTML={{ __html: data[0]?.title ? data[0]?.title : "" }} />
                  <p className="text-white mt-4 lg:text-lg text-base">
                    {data[0].description}
                  </p>
                </div>
                <div className="w-full flex lg:justify-end justify-center">
                  <Form />
                </div>
              </div>
            </Container>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
