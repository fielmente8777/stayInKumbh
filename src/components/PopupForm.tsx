"use client";
import Image from "next/image";
import { useEffect, useCallback, useRef } from "react";
import { IoClose } from "react-icons/io5";
import Form from "./Form";
interface PopupFormProps {
  showPopUpForm: boolean;
  setShowPopUpForm: React.Dispatch<React.SetStateAction<boolean>>;
}

const PopupForm: React.FC<PopupFormProps> = ({ showPopUpForm, setShowPopUpForm }) => {
  // const [openPopup, setOpenPopup] = useState(false);
  // const [popupMsg, setPopupMsg] = useState("");
  // const [showPopUpForm, setshowPopUpForm] = useState(false);

  // useRef to store intervalId
  const intervalIdRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    intervalIdRef.current = setInterval(() => {
      setShowPopUpForm(true);
      document.body.style.overflow = "hidden";
    }, 5000);

    return () => {
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current);
      }
    };
  }, []);

  const closeModal = useCallback(() => {
    setShowPopUpForm(false);
    document.body.style.overflow = "auto";

    if (intervalIdRef.current) {
      clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }
  }, []);

  return (
    <>
      {showPopUpForm && (
        <section className="fixed z-50 w-full h-screen flex items-center justify-center bg-blue-primary bg-opacity-50 top-0 left-0 ">
          <div className="flex justify-center items-center w-full">
            <div className="w-full max-w-4xl max-md:px-4">
              <div
                className="w-full relative aspect-[4/2.2] max-md:aspect-[4/5.5] rounded-lg"
              // style={{ backgroundImage: `url('/images/1 5.png')` }}
              >
                <button
                  className="absolute -top-4 -right-4 w-8 aspect-square z-10 bg-blue-primary flex justify-center items-center rounded-full hover:bg-blue-primary/80 transition-all"
                  onClick={closeModal}
                >
                  <IoClose size={25} color="white" />
                </button>
                <Image
                  src="/images/bathing-banner.png"
                  alt="form-image"
                  fill
                  className="object-resize rounded-lg"
                />
                <div className="absolute top-0 flex lg:justify-end justify-center items-center p-5 max-md:p-3 max-md:-mt-4 right-0 w-full h-full">
                  <Form  />
                </div>
              </div>
            </div>
          </div>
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
