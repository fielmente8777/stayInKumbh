import { Container, Form, Section } from "@/components";
import Image from "next/image";

const Enquiry: React.FC = () => {
  return (
    <Section className="lg:pt-[8.5rem] lg:pb-[8.5rem] py-5" id="contact">
      <div className="lg:py-14 py-5 bg-blue-primary">
        <Container>
          <div className="lg:relative">
            <div className="flex flex-col items-center justify-center gap-5 max-w-[50rem]">
              <h2 className="text-2xl lg:text-[2rem]/[2.5rem] font-normal text-white">
                Worried about <b className="capitalize">accommodation?</b> Leave
                it to the Shivadya Camps by {" "}
                <b className="capitalize bg-contain bg-no-repeat pb-1 mt-4 bg-bottom bg-[url('/images/Vector.png')]">Era Hospitality.</b>
              </h2>
              <p className="text-white">
                We will accompany you and provide a comfortable blend of nature
                and luxury through our camps. Pack your bags and save the dates
                for this coming Maha Kumbh Mela in 2025. Let&#39;s discuss more
                about Maha Kumbh Mela 2025 and the camping experience there.
              </p>
            </div>
            <div className="lg:absolute lg:right-0 lg:-top-[90%] z-10" >
              <Form />
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
};

export default Enquiry;
