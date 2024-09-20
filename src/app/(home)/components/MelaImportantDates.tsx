"use client";
import { Card, Container, Section, SliderSwip } from "@/components";
import { MelaPackagesDataProps } from "@/types/type";
import { Autoplay, Pagination } from "swiper/modules";

const MelaImportantDates: React.FC<MelaPackagesDataProps> = ({
  title,
  items,
}) => {
  return (
    <Section>
      <Container>
        <div className="lg:pt-[2.6rem] lg:px-[2.6rem] lg:pb-6 px-2 py-4 border rounded-lg shadow-inner max-md:mt-6 max-md:relative">
          <div className="relative border rounded-lg border-blue-primary max-md:mt-9 shadow-inner">
            <h2 className="lg:text-[2rem]/[2.5rem] text-xl text-blue-primary lg:w-max w-[15rem] font-bold absolute lg:-top-[3%] -top-[.4rem] max-sm:py-1 bg-white z-20 px-4 left-1/2 -translate-x-1/2 -translate-y-1/2 max-md:text-center ">
              {title}
            </h2>
            <SliderSwip
              data={items}
              modules={[Pagination, Autoplay]}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              loop={true}
              speed={900}
              pagination={{
                clickable: true,
                type: "bullets",
                el: ".pagination_MelaImportantDates",
              }}
              spaceBetween={10}
              className="mySwiper"
              breakpoints={{
                768: {
                  slidesPerView: 4,
                  spaceBetween: 10,
                },
              }}
              classNameSwiper="mySwiper lg:mt-8 mt-4"
            >
              {(item) => (
                <div className="flex items-center justify-center">
                  {/* {index > 0 && ( */}
                  <div className="hidden lg:block  w-px bg-gray-primary h-[3.5rem] -ms-1 me-7" />
                  {/* )} */}
                  <Card data={item.data} center border={false} />
                </div>
              )}
            </SliderSwip>
          </div>
          <div className="pagination_MelaImportantDates pagination flex justify-center items-center mt-5 gap-1 max-md:mb-4" />
        </div>
      </Container>
    </Section>
  );
};

export default MelaImportantDates;
