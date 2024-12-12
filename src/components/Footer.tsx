"use client";
import Image from "next/image";
import Container from "./Container";
import Logo from "../../public/images/logo.png";
import { OutLineCall, OutLineCopyRight, OutLineLocation } from "@/icons/icons";
import Link from "next/link";
import { contactData } from "@/db/data";
import { usePathname } from "next/navigation";
import { OutLineMail } from "../icons/icons";
import PopupForm from "./PopupForm";
import { useState } from "react";
const Footer = () => {
  const pathname = usePathname();
  const [showPopUpForm, setShowPopUpForm] = useState(false);
  return (
    <>
      {pathname !== "/thank-you/" && (
        <footer className="lg:pt-10 bg-blue-primary/35 pt-3">
          <Container>
            <div className="grid lg:grid-cols-3 grid-cols-1 gap-1 pb-5">
              <div className="flex   items-start justify-start max-md:justify-center w-full">
                <div className="aspect-[4/2.5] relative h-[155px]">
                  <Image src={Logo} alt="logo" fill className="object-contain" />
                </div>
              </div>
              <div className="">
                <ul className="flex flex-col gap-5 text-lg px-2">
                  <li>
                    <span className="flex gap-2">
                      <span className="mt-1">
                        <OutLineLocation />
                      </span>
                      <Link
                        href="#"
                        // target="_blank"
                        className="hover:text-black-primary text-blue-primary capitalize"
                      >
                        <b>Head Office:</b> Plot No. S-258 Basement Greater
                        Kailash 1 New Delhi.
                      </Link>
                    </span>
                  </li>
                  <li className="ps-6">
                    <Link
                      href="#"
                      // target="_blank"
                      className="hover:text-black-primary text-blue-primary capitalize"
                    >
                      <b>Branch Office:</b> Plot 42A, Umed Club Road, Jodhpur,
                      Rajasthan
                    </Link>
                  </li>


                </ul>
              </div>
              <div className="">
                <ul className="flex flex-col gap-5 text-lg">
                  <li className="flex max-md:flex-col lg:items-center text-blue-primary text-wrap">
                    <span className="flex items-center gap-2">
                      <OutLineCall />
                      <Link
                        href="tel:+917062272888"
                        // target="_blank"
                        className="hover:text-black-primary text-blue-primary"
                      >
                        +91 7062272888
                      </Link>{" "}
                      / {" "}
                    </span>

                    <Link
                      className="hover:text-black-primary text-blue-primary max-md:ps-8"
                      href="tel:+917998888851"
                    >
                      +91 7998888851
                    </Link>
                  </li>
                  <li className="flex max-md:flex-col lg:items-center text-blue-primary text-wrap">
                    <span className="flex items-center gap-2">
                      <OutLineMail />
                      <Link
                        href={`mailto:infotentinkumbh@gmail.com`}
                        // target="_blank"
                        className="hover:text-black-primary text-blue-primary"
                      >
                        infotentinkumbh@gmail.com
                      </Link>{" "}
                      {/* / */}
                    </span>

                    {/* <Link
                      className="hover:text-black-primary text-blue-primary max-md:ps-8"
                      href="mailto:diarathore@eracamps.com"
                    >
                      diarathore@eracamps.com
                    </Link> */}
                  </li>
                </ul>
              </div>
              {/* <div className="flex flex-col gap-5">
                <h2 className="text-blue-primary capitalize lg:text-4xl text-2xl">
                  Subscribe to Our Newsletter
                </h2>
                <input
                  type="email"
                  placeholder="your email here"
                  className="w-full p-4 border border-solid capitalize bg-transparent outline-none placeholder:text-blue-primary/50 rounded-xl text-blue-primary border-blue-primary"
                />
              </div> */}
            </div>
          </Container>
          <div className="flex max-md:flex-col bg-blue-primary items-center justify-center gap-2 py-3">
            <OutLineCopyRight />
            <span className="text-white text-center">
              Copyright TENTINKUMBH
            </span>
            <span className="text-white text-center">
              • All rights reserved
            </span>
            <Link
              target="_blank"
              href="https://eazotel.com/"
              className="text-white text-center"
            >
              • Designed & Developed by Eazotel
            </Link>
          </div>
          <PopupForm showPopUpForm={showPopUpForm} setShowPopUpForm={setShowPopUpForm} />
        </footer>
      )}
    </>
  );
};

export default Footer;
