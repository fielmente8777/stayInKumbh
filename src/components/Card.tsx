"use client";
import { CardProps } from "@/types/type";
import Image from "next/image";
import Link from "next/link";


const Card: React.FC<CardProps> = ({
  image,
  center = false,
  data,
  icon,
  border = true,
  centerTitle,
  aspect,
  setOpen,
  setData,
  setShowModal
}) => {
  return (
    <div
      onClick={() => {
        if (setOpen && setData) {
          setOpen(true);
          setData({
            data,
            image,
            icon,
            centerTitle,
          });
        }
      }}
      className={`${border && "border"
        } cursor-pointer group group-[&:hover]:shadow-2xl transition duration-1000 ease-linear rounded-sm overflow-hidden w-full`}
    >
      {image && (
        <div
          className={`${aspect ? aspect : "lg:aspect-[4/2.5]"
            } w-full group-[&:hover]:shadow-xl aspect-[4/2.6] relative overflow-hidden`}
        >
          <Image
            src={image.src}
            alt={image.alt || "Banner"}
            fill
            className="object-cover group-hover:scale-110 transition duration-1000 ease-linear"
          />
          {centerTitle && (
            <div className="absolute transform bottom-10 left-1/2 -translate-x-1/2 translate-y-1/2">
              {/* <h3 className="  text-center text-xl   text-white font-semibold">
                {centerTitle}
              </h3> */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setShowModal && setShowModal(true)
                  console.log("clicked", setShowModal)
                }
                }
                // href="#contact"
                // target="_blank"
                className="flex text-base gap-2 w-max lg:px-6 px-2 z-20 capitalize bg-[#E6E6E6] hover:bg-[#E6E6E6]/80 hover:text-blue-primary hover:scale-x-110 duration-700 transition rounded-lg py-2 font-normal border-2 border-solid border-white bg-primary text-blue-primary"
              >
                Book now
              </button>
            </div>
          )}
        </div>
      )
      }
      {
        icon && (
          <div className="flex items-center justify-center pt-3">
            <span className="flex items-center justify-center w-20 aspect-square rounded-full text-center bg-blue-primary/30 group-[&:hover]:scale-110 transition duration-1000 ease-in-out">
              <span className="group-[&:hover]:-translate-y-1 transform transition duration-1000 ease-in-out">
                {icon}
                <span className="sr-only">{data?.title}</span>
              </span>
            </span>
          </div>
        )
      }

      {
        !centerTitle && data && (
          <div className="flex flex-col gap-4 py-6 px-3">
            <h3
              className={`text-lg text-black-primary font-normal ${center ? "text-center" : "text-start"
                }`}
            >
              {data.title}
            </h3>

            {data.description && (
              <p
                className={`text-base text-gray-primary ${center ? "text-center" : "text-start"
                  }`}
              >
                {data.description}
              </p>
            )}
          </div>
        )
      }
    </div >
  );
};

export default Card;
