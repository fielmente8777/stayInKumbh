"use client";
import {
  Card,
  CommonSection,
  Container,
  Section,
  SliderSwip,
} from "@/components";
import { MelaPackagesDataProps } from "@/types/type";
import { useState } from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const MelaAccommodation: React.FC<MelaPackagesDataProps> = ({
  title,
  items,
  link,
  span,
  strong,
  bold,
}) => {
  return (
    <CommonSection
      title={title}
      href={link?.href}
      label={link?.linkText}
      strong={strong}
      span={span}
      bold={bold}
      container={false}
      containerClassName="max-w-5xl max-md:px-5 mx-auto"
    >
      <SliderSwip
        data={items}
        modules={[Pagination, Autoplay, Navigation]}
        navigation={true}
        pagination={{
          clickable: true,
          el: ".pagination_accommodation",
          type: "bullets",
        }}
        // autoplay={{
        //   delay: 3000,
        //   disableOnInteraction: false,
        // }}
        // loop={true}
        speed={900}
        spaceBetween={10}
        className="mySwiper"
        breakpoints={{
          768: {
            slidesPerView: 3,
            spaceBetween: 15,
          },
        }}
        classNameSwiper="mySwiper mt-8 accommodation btn-position"
      >
        {(item) => <Card data={item.data} image={item.image} center border={false} />}
      </SliderSwip>
    </CommonSection>
  );
};

export default MelaAccommodation;
