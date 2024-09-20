import {
  Card,
  Container,
  LazyLoadedMap,
  Section,
  SectionHeading,
} from "@/components";
import Link from "next/link";

const Location: React.FC<{
  title: string;
  src: string;
  bold?: string;
  strong?: string;
  span?: string;
}> = ({ title, src, bold, strong, span }) => {
  return (
    <Section>
      <Container>
        <SectionHeading title={title} bold={bold} span={span} strong={strong} headingClassName="text-center"/>
        <div className="mt-8">
          <LazyLoadedMap src={src} />
        </div>
        <div className="flex justify-center items-center mt-8 w-full">
          <Link
            href={"#contact"}
            className="flex gap-2 px-6 capitalize bg-blue-primary hover:bg-white hover:text-blue-primary hover:scale-x-110 duration-700 transition rounded-lg py-3 font-medium border border-solid border-blue-primary bg-primary text-white"
          >
            Get in touch
          </Link>
        </div>
      </Container>
    </Section>
  );
};

export default Location;
