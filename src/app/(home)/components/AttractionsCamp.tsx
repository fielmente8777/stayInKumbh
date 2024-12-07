"use client";
import {
  Card,
  CommonSection,
  Container,
  FullScreenImageViewPopUP,
  PopupForm,
  Section,
  SliderSwip,
} from "@/components";
import { MelaPackagesDataProps } from "@/types/type";
import Link from "next/link";
import { useState } from "react";
import { Autoplay, Pagination } from "swiper/modules";

const AttractionsCamp: React.FC<MelaPackagesDataProps> = ({
  title,
  items,
  link,
  strong,
}) => {
  const [open, setOpen] = useState(false);
  const [popupData, setPopupData] = useState<
    MelaPackagesDataProps["items"][number] | null
  >(null);
  const [showModal, setShowModal] = useState(false);


  return (
    <CommonSection
      title={title}
      strong={strong}
      container={false}
      containerClassName="max-w-5xl mx-auto mt-5"
    >
      <Container>
        <SliderSwip
          data={items}
          modules={[Pagination, Autoplay]}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          loop={true}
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
          {(item) => (
            <Card
              {...item}
              border={false}
              setOpen={setOpen}
              setData={setPopupData}
              setShowModal={setShowModal}
            />
          )}
        </SliderSwip>
      </Container>
      {open && popupData && (
        <FullScreenImageViewPopUP
          setShowModalpopup={setOpen}
          src={popupData.image?.src || ""}
          showModalpopup={open}
          data={popupData.data}
          border

        />
      )}

      {showModal && <PopupForm setShowModal={setShowModal} showModal={showModal} />}

    </CommonSection>
  );
};

export default AttractionsCamp;
