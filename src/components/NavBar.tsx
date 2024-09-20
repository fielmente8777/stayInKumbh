"use client";
import Image from "next/image";
import Container from "./Container";
import Logo from "../../public/images/logo.png";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { OutLineCallWhite } from "@/icons/icons";
import { useState } from "react";
const NavBar = () => {
  const pathname = usePathname();
  const [color, setcolor] = useState<string>("");

  return (
    <>
      {pathname !== "/thank-you/" && (
        <header className="py-5">
          <Container>
            <div className="w-full flex justify-between items-center">
              <div className="flex items-center justify-center gap-4">
                <div className="relative aspect-[1/1] lg:w-[80px] w-[55px]">
                  <Image
                    src={Logo}
                    alt="Logo"
                    priority={true}
                    fill
                    className="object-contain"
                  />
                </div>
                {/* <div className="relative aspect-[1/1] lg:w-[90px] w-[55px]">
              <Image
                src={"/images/ShivadyaLOGO.png"}
                alt="Logo"
                priority={true}
                fill
                className="object-contain"
              />
            </div> */}
              </div>
              <div className="flex">
                {/* <ul className="lg:flex hidden gap-4 items-center justify-center">
                  {links.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.link}
                        className="flex gap-2 items-center justify-center text-lg"
                      >
                        <span className="sr-only">{item.lable}</span>
                        <span className="mt-1">{item.icon}</span>
                        {item.lable}
                      </Link>
                    </li>
                  ))}
                </ul> */}
                <Link
                  href={""}
                  className="flex gap-2 px-6 capitalize bg-blue-primary hover:bg-white hover:text-blue-primary hover:scale-x-110 duration-700 transition rounded-lg py-3 font-medium border text-lg border-solid border-blue-primary bg-primary text-white"
                  onMouseEnter={() => setcolor("#735240")}
                  onMouseLeave={() => setcolor("")}
                >
                  <span className="sr-only">call</span>
                  <span className="">
                    <OutLineCallWhite color={color} />
                  </span>
                  Call Us
                </Link>
              </div>
            </div>
          </Container>
        </header>
      )}
    </>
  );
};

export default NavBar;
