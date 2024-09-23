"use client";
import {
  Card,
  CommonSection,
  Container,
  Section,
  SliderSwip,
} from "@/components";
import { MelaPackagesDataProps } from "@/types/type";
import Link from "next/link";
import { Autoplay, Pagination } from "swiper/modules";

const AttractionsCamp: React.FC<MelaPackagesDataProps> = ({
  title,
  items,
  link,
  strong,
}) => {
  return (
    <CommonSection
      title={title}
      href={link?.href}
      label={link?.linkText}
      strong={strong}
      container={false}
      containerClassName="max-w-5xl mx-auto py-7 mt-5"
    >
      <Container>
        <SliderSwip
          data={items}
          modules={[Pagination, Autoplay]}
          // autoplay={{
          //   delay: 4000,
          //   disableOnInteraction: false,
          // }}
          // loop={true}
          speed={1000}
          pagination={{
            clickable: true,
            type: "bullets",
            el: ".pagination-date",
          }}
          spaceBetween={10}
          breakpoints={{
            768: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
          }}
          classNameSwiper="mySwiper"
        >
          {(item) => <Card {...item} border={false} />}
        </SliderSwip>
      </Container>
    </CommonSection>
  );
};

export default AttractionsCamp;
