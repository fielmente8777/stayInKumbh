"use client";
import { SliderSwip } from "@/components";
import CommonSection from "@/components/CommonSection";
import { MelaPackagesDataProps } from "@/types/type";
import { Autoplay, Pagination } from "swiper/modules";

const Facilities: React.FC<MelaPackagesDataProps> = ({
  title,
  items,
  link,
  strong,
}) => {
  return (
    <CommonSection title={title} href={link?.href} label={link?.linkText} strong={strong}>
      <div className="lg:flex flex-wrap items-center justify-center gap-16 my-10 hidden w-full">
        {items.map((item, index) => (
          <div className="max-w-[250px] w-full border border-blue-primary hover:scale-y-110 shadow-xl aspect-[4/2.9] transition ease-in duration-700 py-6" key={index}>
            <div className="flex group flex-col items-center justify-center gap-8">
              <div className="mr-2 group-hover:-translate-y-1 group-hover:scale-110 transition duration-1000 ease-in-out w-max">
                {item.icon}
              </div>
              <h3 className="text-lg font-normal text-blue-primary max-w-[11.5rem] w-full text-center capitalize">
                {item.data?.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 max-md:block hidden">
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
            el: ".facilities",
            type: "bullets",
          }}
          spaceBetween={10}
          slidesPerView={2}
          classNameSwiper="mySwiper mt-8"
        >
          {(item) => (
            <div className="w-full">
              <div className="flex flex-col items-center justify-center gap-6">
                <div className="">{item.icon}</div>
                <h3 className="text-lg font-semibold text-gray-primary text-center capitalize">
                  {item.data?.title}
                </h3>
              </div>
            </div>
          )}
        </SliderSwip>

        <div className="facilities pagination flex justify-center items-center mt-6 gap-1 max-md:mb-4"></div>
      </div>
    </CommonSection>
  );
};

export default Facilities;
