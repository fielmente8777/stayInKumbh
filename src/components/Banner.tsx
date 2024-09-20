"use client";
import Image from "next/image";
import Container from "./Container";
import { BannerProps } from "@/types/type";
import Form from "./Form";
import SliderSwip from "./SliderSwip";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const Banner: React.FC<BannerProps> = ({ src, alt }) => {
  return (
    <section className="lg:pb-10 pb-5">
      <div className="max-w-[1600px] mx-auto">
        <SliderSwip
          data={[1, 2, 3]}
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
            <div className="relative w-full aspect-[4/1]">
              <Image
                src={"./images/bathing-banner.png"}
                alt="banner-image"
                fill
                className="object-cover"
              />
            </div>
          )}
        </SliderSwip>
        <div className="pagination pagination_banner flex justify-center items-center gap-1 mt-5"></div>
      </div>
    </section>
  );
};

export default Banner;
