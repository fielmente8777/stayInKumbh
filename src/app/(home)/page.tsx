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
  cardData,
  ChooseUsData,
  Facilites,
  MelaAccommodationData,
} from "@/db/data";

export default function Home() {
  return (
    <main>
      {/* <PopupForm /> */}
      <Banner src={"/images/banner_img2.webp"} alt={"Banner-img"} />
      <KumbhMela {...cardData} />
      <ChooseUs {...ChooseUsData} />
      <AttractionsCamp {...AttractionsCampData} />
      <MelaAccommodation {...MelaAccommodationData} />
      <Facilities {...Facilites} />
      <Location src={""} title="Our" bold="Location" />
      <CallUs />
    </main>
  );
}
