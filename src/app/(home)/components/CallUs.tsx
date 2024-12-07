import { Container, Form, Section } from "@/components";
import { FillCall } from "@/icons/icons";
import Image from "next/image";
import Link from "next/link";
import { IoCall } from "react-icons/io5";
const CallUs: React.FC = () => {
  return (
    <Section>
      <div className="max-w-[1600px] mx-auto relative aspect-[4/1.4] max-md:aspect-[4/4.5] w-full">
        <Image
          src="/images/kumbh-banner.png"
          alt="mela image"
          fill
          className="object-cover"
        />
        <div className="absolute top-0 left-0 flex items-center justify-center w-full h-full bg-black-primary/40 lg:px-[3.37rem] px-4 py-6">
          <Container>
            <div className="w-full h-full lg:grid lg:grid-cols-2 flex  items-center justify-center gap-5">
              <div className="max-md:hidden">
                {/* <h2></h2> */}
              </div>
              <div className="w-full flex lg:justify-end justify-center">
                <Form />
              </div>
            </div>
          </Container>
        </div>
      </div>
      {/* <div className="max-w-[1600px] mx-auto relative aspect-[4/1.4] max-md:aspect-[4/3] w-full">
        <Image
          src="/images/kumbh-banner.png"
          alt="mela image"
          fill
          className="object-cover"
        />
        <div className="absolute max-md:px-7 flex items-center justify-center flex-col gap-6 top-0 left-0 w-full h-full bg-black-primary/35 text-white">
          <h2 className="text-xl lg:text-[2rem]/[2.5rem] capitalize">
            Call us to make a reservation!
          </h2>

          <div className="flex max-md:flex-col justify-center lg:items-center text-base lg:text-[2rem]/[2.5rem]">
            <span className="flex items-center gap-2 ">
              <IoCall />
              <Link
                href="tel:+917062272888"
                // target="_blank"
                className="hover:text-white/80 "
              >
                +91 7062272888
              </Link>{" "}
              /
            </span>

            <Link
              className="hover:text-white/80 max-md:ps-8"
              href="tel:+917998888851"
            >
              +91 7998888851
            </Link>
          </div>
        </div>
      </div> */}
    </Section>
  );
};

export default CallUs;
