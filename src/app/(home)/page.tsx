import { Banner } from "@/components";
import {
  AttractionsCamp,
  CallUs,
  ChooseUs,
  Facilities,
  KumbhMela,
  Location,
  MelaAccommodation,
} from "./components";
import {
  AttractionsCampData,
  BannerData,
  cardData,
  ChooseUsData,
  Facilites,
  MelaAccommodationData,
} from "@/db/data";


export default function Home() {
  return (
    <main>
      {/* <PopupForm /> */}
      <Banner data={BannerData} />
      <KumbhMela {...cardData} />
      <ChooseUs {...ChooseUsData} />
      <div className="box_shadow max-w-[1600px] mx-auto">
        <AttractionsCamp {...AttractionsCampData} />
      </div>
      <Facilities {...Facilites} />
      <MelaAccommodation {...MelaAccommodationData} />
      <Location src={"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27059.01015877757!2d75.73404582078989!3d26.889363406276154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db54f22d3a271%3A0x3da0b0933894f027!2sCoffic%20Coworking%20Space!5e1!3m2!1sen!2sin!4v1734342336523!5m2!1sen!2sin"} title="Our" bold="Location" />
      <CallUs />
    </main>
  );
}

