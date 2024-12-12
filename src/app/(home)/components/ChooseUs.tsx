"use client";
import { Card, CommonSection } from "@/components";
import { MelaPackagesDataProps } from "@/types/type";

import { useState } from "react";
const ChooseUs: React.FC<MelaPackagesDataProps> = ({
  items,
  title,
  span,
  strong,
  bold,
  link,
}) => {

  return (
    <CommonSection title={title} span={span} strong={strong} bold={bold} href={link?.href} label={link?.linkText} container={true} containerClassName="max-w-5xl max-md:px-5 mx-auto">
      <div className="mt-8 lg:grid grid-cols-3 w-full justify-btween gap-5">
        {items?.map((item, index) => (
          <Card border={false} center key={index} {...item} />
        ))}
      </div>

    </CommonSection>
  );
};

export default ChooseUs;
