import { CardProps } from "@/types/type";
import Image from "next/image";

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
}) => {
  return (
    <div
      // onClick={() => {
      //   if (setOpen && setData) {
      //     setOpen(true);
      //     setData({
      //       data,
      //       image,
      //       icon,
      //       centerTitle,
      //     });
      //   }
      // }}
      className={`${
        border && "border"
      } cursor-pointer group group-[&:hover]:shadow-2xl transition duration-1000 ease-linear rounded-sm overflow-hidden w-full`}
    >
      {image && (
        <div
          className={`${
            aspect ? aspect : "lg:aspect-[4/2.5]"
          } w-full group-[&:hover]:shadow-xl aspect-[4/3] relative overflow-hidden`}
        >
          <Image
            src={image.src}
            alt={image.alt || "Banner"}
            fill
            className="object-cover group-hover:scale-110 transition duration-1000 ease-linear"
          />
          {centerTitle && (
            <div className="absolute bottom-2 left-0 right-0 py-2 mx-3 rounded-md z-50 group-[&:hover]:w-full group-[&:hover]:h-full group-[&:hover]:mx-0 group-[&:hover]:bottom-0  flex items-center justify-center  bg-[#000000]/35 transition duration-1000 ease-linear">
              <h3 className="  text-center text-xl   text-white font-semibold">
                {centerTitle}
              </h3>
            </div>
          )}
        </div>
      )}
      {icon && (
        <div className="flex items-center justify-center pt-3">
          <span className="flex items-center justify-center w-20 aspect-square rounded-full text-center bg-blue-primary/30 group-[&:hover]:scale-110 transition duration-1000 ease-in-out">
            <span className="group-[&:hover]:-translate-y-1 transform transition duration-1000 ease-in-out">
              {icon}
            </span>
          </span>
        </div>
      )}
      {data && (
        <div className="flex flex-col gap-4 py-6 px-3">
          <h3
            className={`text-lg text-black-primary font-normal ${
              center ? "text-center" : "text-start"
            }`}
          >
            {data.title}
          </h3>
          {data.description && (
            <p
              className={`text-base text-gray-primary ${
                center ? "text-center" : "text-start"
              }`}
            >
              {data.description}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Card;
