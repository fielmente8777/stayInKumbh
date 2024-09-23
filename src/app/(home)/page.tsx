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
      <AttractionsCamp {...AttractionsCampData} />
      <MelaAccommodation {...MelaAccommodationData} />
      {/* <Facilities {...Facilites} /> */}
      <Location src={""} title="Our" bold="Location" />
      <CallUs />
    </main>
  );
}
