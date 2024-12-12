"use client";
import { CommonSectionProps } from "@/types/type";
import Section from "./Section";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Link from "next/link";
import PopupForm from './PopupForm';
import { useState } from "react";

const CommonSection: React.FC<CommonSectionProps> = ({
  children,
  label,
  href,
  title,
  span,
  strong,
  bold,
  container = true,
  containerClassName = "",
}) => {

  const [showPopUpForm, setShowPopUpForm] = useState(false);
  return (
    <Section>
      <Container>
        <SectionHeading
          title={title}
          strong={strong}
          span={span}
          bold={bold}
          headingClassName="text-center"
        />
      </Container>
      <div className={`${container && "max-Width"} ${containerClassName}`}>
        {children}
      </div>
      {label && (
        <Container>
          <div className="mt-5 flex items-center justify-center">
            <button
              // href={href ? href : "/"}
              onClick={() => setShowPopUpForm(true)}
              className="flex w-max gap-2 px-6 capitalize bg-blue-primary hover:bg-white hover:text-blue-primary hover:scale-x-110 duration-700 transition rounded-sm py-3 font-medium border border-solid border-blue-primary bg-primary text-white"
            >
              {label}
            </button>
          </div>
        </Container>
      )}
      {showPopUpForm && <PopupForm setShowPopUpForm={setShowPopUpForm} showPopUpForm={showPopUpForm} />}
    </Section>
  );
};

export default CommonSection;
