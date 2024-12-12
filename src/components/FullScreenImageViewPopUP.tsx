"use client";
import { CloseIcon } from "@/icons/icons";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import PopupForm from "./PopupForm";

interface FullScreenImageViewPopUPProps {
  setShowModalpopup: React.Dispatch<React.SetStateAction<boolean>>;
  src: string | StaticImageData;
  showModalpopup: boolean;
  border?: boolean;
  fcol?: boolean;
  data?: {
    title?: string;
    description?: string;
    subDescription?: string;
    subDescription2?: string;
    subDescription3?: string;
    list?: string[];
    popup?: {
      title?: string;
      description?: string;
      src?: string;
      subDescription?: string;
    }[];
  };
}

const FullScreenImageViewPopUP: React.FC<FullScreenImageViewPopUPProps> = ({
  setShowModalpopup,
  src,
  showModalpopup,
  data,
  border = true,
  fcol = true,
}) => {
  const handleKeydown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowModalpopup(false);
      }
    },
    [setShowModalpopup]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeydown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeydown);
      document.body.style.overflow = "";
    };
  }, [handleKeydown]);

  const [showPopUpForm, setShowPopUpForm] = useState(false);

  return (
    <section
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#29422C] bg-opacity-75 transition duration-1000 ease py-5"
      onClick={() => setShowModalpopup(false)}
    >
      <div
        className="w-full max-w-7xl h-full bg-white px-24 py-14 max-md:p-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex justify-between items-center flex-1 gap-1">
          <h2 className="text-3xl font-bold text-blue-primary max-md:text-base">
            {data?.title}
          </h2>
          <div className="flex gap-4 items-center">
            <button
              // href="https://wa.me/+917998888851?text=Hello"
              // target="_blank"
              onClick={() => setShowPopUpForm(true)}
              className="flex text-base gap-2 w-max lg:px-6 px-2 capitalize bg-blue-primary hover:bg-white hover:text-blue-primary hover:scale-x-110 duration-700 transition rounded-sm py-2 font-medium border border-solid border-blue-primary bg-primary text-white"
            >
              Book now
            </button>
            <button
              onClick={() => setShowModalpopup(false)}
              className="w-8 h-8 rounded-full flex items-center hover:shadow-md justify-center shadow-lg shadow-blue-primary hover:scale-110 duration-700"
            >
              <CloseIcon />
            </button>
          </div>
        </div>
        {border && <div className="w-full h-[1.5px] bg-gray-300 my-3" />}
        <div className="w-full gap-5 overflow-y-auto h-[90%] pe-2">
          {data?.subDescription && (
            <p className="text-lg/[1.625rem] lg:pe-3 text-gray-primary mt-4">
              {data.subDescription}
            </p>
          )}
          {data?.subDescription2 && (
            <p className="text-lg lg:pe-3 font-bold text-gray-primary mt-4">
              {data.subDescription2}
            </p>
          )}
          {data?.list && (
            <ul className="text-lg lg:pe-3 text-gray-primary font-light lg:list-inside mt-4 flex flex-col list-disc max-md:ps-8 ps-4">
              {data.list.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}
          {data?.popup && (
            <div
              className={` ${fcol ? "flex-col flex" : "grid grid-cols-3 max-md:grid-cols-1 p-1 mt-1"} gap-2 my-3 `}
            >
              {data.popup.map((item, index) => (
                <>
                  {!item.src ? (
                    <div key={index} className="flex flex-col gap-2">
                      <h2 className="text-[1.125rem] font-bold text-blue-primary max-md:text-base">
                        {item.title}
                      </h2>
                      <p className="text-[0.89rem] text-gray-primary max-md:text-[0.65rem]">
                        {item.description}
                      </p>
                    </div>
                  ) : (
                    <div className="w-full max-w-md relative aspect-[4/2.9]">
                      <Image
                        priority={true}
                        src={item.src}
                        alt={`${item.src}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                </>
              ))}
            </div>
          )}
          {data?.subDescription3 && (
            <div className="max-w-5xl mx-auto px-8 max-md:px-3 py-5 bg-blue-primary/30 border border-blue-primary rounded-lg">
              <p className="text-2xl capitalize max-md:text-2xl text-blue-primary text-center">
                {data.subDescription3}
              </p>
            </div>
          )}
          <div className="w-full flex justify-center my-5">
            <button
              // href="https://wa.me/+917998888851?text=Hello"
              // target="_blank"
              onClick={() => setShowPopUpForm(true)}
              className="flex text-base gap-2 w-max lg:px-6 px-2 capitalize bg-blue-primary hover:bg-white hover:text-blue-primary hover:scale-x-110 duration-700 transition rounded-sm py-2 font-medium border border-solid border-blue-primary bg-primary text-white"
            >
              Book now
            </button>
          </div>
        </div>
      </div>
      {showPopUpForm && <PopupForm setShowPopUpForm={setShowPopUpForm} showPopUpForm={showPopUpForm} />}
    </section>
  );
};

export default FullScreenImageViewPopUP;
