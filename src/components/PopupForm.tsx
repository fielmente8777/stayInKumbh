"use client";
import Image from "next/image";
import { useEffect, useState, useCallback, useRef } from "react";

import Form from "./Form";

const PopupForm = () => {
  // const [openPopup, setOpenPopup] = useState(false);
  // const [popupMsg, setPopupMsg] = useState("");
  const [showModal, setShowModal] = useState(false);

  // useRef to store intervalId
  const intervalIdRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    intervalIdRef.current = setInterval(() => {
      setShowModal(true);
      document.body.style.overflow = "hidden";
    }, 5000);

    return () => {
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current);
      }
    };
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
    document.body.style.overflow = "auto";

    if (intervalIdRef.current) {
      clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }
  }, []);

  return (
    <>
      {showModal && (
        <section className="fixed z-50 w-full h-screen bg-black bg-opacity-70 top-0 left-0 ">
          <article className="flex justify-center items-center h-full py-20 overflow-y-auto overflow-x-hidden max-md:px-4">
            <div className="w-full max-w-4xl max-md:mt-20  border shadow-xl p-4 relative rounded-md bg-[#E6E6E6]">
              <button
                onClick={closeModal}
                className="absolute top-[-19px] right-[-19px] w-10 h-10 flex justify-center items-center text-lg rounded-full bg-blue-primary text-white"
              >
                X
              </button>
              <div className="flex items-center max-md:flex-col justify-center max-md:gap-0 gap-3 w-full">
                <div className="relative w-full aspect-[4/4.1]  max-md:-mb-16">
                  <Image
                    src="/images/formimg.png"
                    alt="Hospitality Marketing"
                    fill
                    className="object-cover rounded-lg"
                    priority={true}
                  />
                </div>
                <div className="w-full max-md:mt-12">
                  <Form />
                </div>
              </div>
            </div>
          </article>
        </section>
      )}
      {/* {openPopup && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-4 rounded">
            <p>{popupMsg}</p>
            <button
              onClick={() => setOpenPopup(false)}
              className="mt-2 bg-blue-dark text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )} */}
    </>
  );
};

export default PopupForm;
