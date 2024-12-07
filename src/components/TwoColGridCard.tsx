import Image from "next/image";
import Container from "./Container";
import Section from "./Section";
import Link from "next/link";
import { TwoColCardprops } from "@/types/type";
import Form from "./Form";
import SectionHeading from "./SectionHeading";

const TwoColGridCard: React.FC<TwoColCardprops> = ({
  title,
  description,
  description2,
  image,
  linkText,
  href,
  form = false,
  strong,
}) => {
  return (
    <Section>
      <Container>
        <div
          className={`lg:grid ${
            form ? "grid-cols-3" : "grid-cols-2"
          } flex flex-col gap-14 max-md:gap-5`}
        >
          {image && (
            <div className="relative aspect-[4/2.5] img_hover rounded-lg overflow-hidden">
              <Image
                priority={true}
                src={image.src}
                alt={`${image.alt ? image.alt : "avatar"}`}
                fill
                className="object-cover img rounded-lg"
              />
            </div>
          )}
          <div
            className={`flex flex-col gap-5 ${
              form && "col-span-2"
            }`}
          >
            <SectionHeading title={title} strong={strong} />

            <p className="max-md:text-sm text-gray-primary ">{description}</p>
            {description2 && (
              <p className="max-md:text-sm text-gray-primary">{description2}</p>
            )}
            {href && (
              <div className="flex items-center">
                <Link
                  href={href ? href : "#"}
                  className="flex gap-2 px-6 capitalize bg-blue-primary hover:bg-white hover:text-blue-primary hover:scale-x-110 duration-700 transition rounded-lg py-3 font-medium border border-solid border-blue-primary bg-primary text-white"
                >
                  {linkText}
                </Link>
              </div>
            )}
          </div>
          {/* {form && (
            <div className="flex flex-col justify-between gap-5 col-span-1">
              <Form />
            </div>
          )} */}
        </div>
      </Container>
    </Section>
  );
};

export default TwoColGridCard;
