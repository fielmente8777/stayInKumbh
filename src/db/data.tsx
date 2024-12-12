// data

import {
  ComfortableMattress,
  ComfortConvenience,
  DedicatedTravelDesk,
  EveningGangaArti,
  FirstAidTent,
  FreeWifi,
  MeditationandYogaCentre,
  OutLineCallWhite,
  OutLineLocation,
  OutLineLocationLarge,
  OutLineMailWhite,
  PicturesqueDiningArea,
  PrivateAttachedBathroom,
  RoomHeater,
  RunningHotColdWater,
  SafetySecurity,
  SpaciousAccommodation,
  TwinBed,
  WoodenFlooring,
  Yagyashala,
  YoutubeIcon,
} from "@/icons/icons";
import {
  BannerProps,
  ContactUsProps,
  FeaturedPressReleasesType,
  MelaPackagesDataProps,
  TwoColCardprops,
} from "@/types/type";

export const BannerData: BannerProps[] = [
  {
    src: "./images/bathing-banner.png",
    title:
      `For the first time ever, experience such <b>low prices</b> for <strong>Khumb Mela!</strong>`,
    description:
      "Don’t miss out on this incredible opportunity to save big while embracing the spirit of Khumb Mela!",
  },
  {
    src: "./images/bathing-banner.png",
    title:
      "For the first time ever, experience such low prices for Khumb Mela!",
    description:
      "Don’t miss out on this incredible opportunity to save big while embracing the spirit of Khumb Mela!",
  },
];

export const MelaImportantData: MelaPackagesDataProps = {
  title: "Prayagraj Kumbh Mela Important Dates",

  items: [
    {
      data: {
        title: "Paush Poornima",
        description: "January 13, 2025 (Monday)",
      },
    },
    {
      data: {
        title: "Makar Sankranti",
        description: "January 14, 2025 (Tuesday)",
      },
    },
    {
      data: {
        title: "Mauni Amavasya",
        description: "January 29, 2025 (Wednesday)",
      },
    },
    {
      data: {
        title: "Basant Panchami",
        description: "February 3, 2025 (Monday)",
      },
    },
    {
      data: {
        title: "Paush Poornima",
        description: "January 13, 2025 (Monday)",
      },
    },
    {
      data: {
        title: "Makar Sankranti",
        description: "January 14, 2025 (Tuesday)",
      },
    },
    {
      data: {
        title: "Mauni Amavasya",
        description: "January 29, 2025 (Wednesday)",
      },
    },
    {
      data: {
        title: "Basant Panchami",
        description: "February 3, 2025 (Monday)",
      },
    },
    {
      data: {
        title: "Achala Saptami",
        description: "February 4, 2025 (Tuesday)",
      },
    },
    {
      data: {
        title: "Maghi Purnima",
        description: "February 12, 2025 (Wednesday)",
      },
    },
    {
      data: {
        title: "Maha Shivratri",
        description: "February 26, 2025 (Wednesday)",
      },
    },
  ],
};

export const cardData: TwoColCardprops = {
  title: "About",
  strong: "Kumbh Mela",
  description:
    "“Kumbh Mela is the world’s largest peaceful congregation, held at four sacred locations central to Hinduism’s history: Haridwar (on the River Ganga), Prayag (the Triveni Sangam of Ganga, Yamuna, and Saraswati), Ujjain (on the River Kshipra), and Nasik (on the River Godavari). These locations are significant due to the ancient legend of Kumbh, which tells of Lord Vishnu carrying a pot of holy nectar ('amrita') that emerged from the 'samudra manthan'—the churning of the ocean by gods and demons. The nectar, believed to grant immortality, spilled in four places during a celestial struggle, making them the sacred sites for the Kumbh Mela.",
  description2:
    "Pilgrims gather to take holy dips in these rivers, especially at the Triveni Sangam in Prayagraj, where the Ganges, Yamuna, and the mythical Saraswati converge. Along with the spiritual significance, Kumbh Mela offers a rich cultural celebration, creating a unique spectacle of faith and divinity that captivates the world.”",
  linkText: "Book now",
  href: "/",
  image: {
    src: "/images/about_img.webp"
  }
};

export const youTubeData: MelaPackagesDataProps = {
  title: "Explore Our YouTube Channel!",
  description:
    "Dive into our videos for an in-depth look at the luxury and serenity our camps offer.",
  link: {
    href: "/",
    linkText: "Book now",
  },
  icon: <YoutubeIcon />,
  items: [
    {
      data: {
        videoLink:
          "https://eazotel-client-images.s3.ap-south-1.amazonaws.com/eracampvideos/Mahakumbh+Mela+2025+at+Prayagraj%EF%BC%9A+Experience+Divine+Luxury+at+Shivadya+Camps+by+Era+Hospitality..mp4",
        href: "https://www.youtube.com/watch?v=mjyjHoMf-G4",
        linkText:
          "Mahakumbh Mela 2025 at Prayagraj: Experience Divine Luxury at Shivadya Camps by Era Hospitality.",
      },
      icon: <YoutubeIcon />,
      image: {
        src: "/images/youtube1.png",
        alt: "ganga arti",
      },
    },
    {
      data: {
        videoLink:
          "https://eazotel-client-images.s3.ap-south-1.amazonaws.com/eracampvideos/Take+a+Tour+Our+Exclusive+%EF%BC%82Deluxe%EF%BC%82+Tent+Category+at+Shivadya+Camps+in+MahaKumbh+Mela+2025..mp4",
        href: "https://www.youtube.com/watch?v=cgY_i50i1YM",
        linkText: `Take a Tour Our Exclusive "Deluxe" Tent Category at Shivadya Camps in MahaKumbh Mela 2025.`,
      },
      icon: <YoutubeIcon />,
      image: {
        src: "/images/youtube2.png",
        alt: "significance",
      },
    },
    {
      data: {
        videoLink:
          "https://eazotel-client-images.s3.ap-south-1.amazonaws.com/eracampvideos/Experience+Our+Exclusive+%EF%BC%82Luxury%EF%BC%82+Tent+Category+at+Shivadya+Camps+%EF%BD%9C+MahaKumbh+Fair+2025+%23RoyalStay.mp4",
        href: "https://www.youtube.com/watch?v=2rXuW4xFxJM",
        linkText: `Experience Our Exclusive "Luxury" Tent Category at Shivadya Camps | MahaKumbh Fair 2025`,
      },
      icon: <YoutubeIcon />,
      image: {
        src: "/images/youtube3.png",
        alt: "significance",
      },
    },
    {
      data: {
        videoLink:
          "https://eazotel-client-images.s3.ap-south-1.amazonaws.com/eracampvideos/Beyond+Boundaries%EF%BC%9A+Exploring+the+Spiritual+Nexus+of+Mahakumbh+2025+with+Shivadya+By+ERA+Camps..mp4",
        href: "https://www.youtube.com/watch?v=vSDedN2nvpY",
        linkText: `Beyond Boundaries: Exploring the Spiritual Nexus of Mahakumbh 2025 with Shivadya By ERA Camps.`,
      },
      icon: <YoutubeIcon />,
      image: {
        src: "/images/youtube4.png",
        alt: "haridwar-ganga",
      },
    },
    {
      data: {
        videoLink:
          "https://eazotel-client-images.s3.ap-south-1.amazonaws.com/eracampvideos/Presenting+Our+%EF%BC%82Premium%EF%BC%82+Tent+Category+at+Shivadya+Camps+%EF%BD%9C+Mahakumbh+Fair+2025.mp4",
        href: "https://www.youtube.com/watch?v=CBaPZsC5TXo",
        linkText: `Presenting Our "Premium" Tent Category at Shivadya Camps | Mahakumbh Fair 2025`,
      },
      icon: <YoutubeIcon />,
      image: {
        src: "/images/youtube5.png",
        alt: "haridwar-ganga",
      },
    },
  ],
};

export const MelaAccommodationData: MelaPackagesDataProps = {
  title: "Maha Kumbh Mela",
  strong: "Accommodation",
  link: {
    href: "#contact",
    linkText: "Book now",
  },
  items: [
    {
      // data: {
      //   title: "Deluxe Tents",
      //   description:
      //     "This tent service has a space of approximately 350 square feet. If you want to avoid chaos and have fewer people with you, this tent type can offer you comfort and convenience, providing enough space to enjoy your camping experience effortlessly.",
      //   popup: [
      //     {
      //       src: "/images/1 (1).png",
      //     },
      //     {
      //       src: "/images/Deluxe-Tents2.png",
      //     },
      //     {
      //       src: "/images/Deluxe-Tents3.png",
      //     },
      //     {
      //       src: "/images/Deluxe-Tents4.png",
      //     },
      //     {
      //       src: "/images/Deluxe-Tents5.png",
      //     },
      //     {
      //       src: "/images/Deluxe-Tents6.png",
      //     },
      //   ],
      //   subDescription:
      //     "These tents feature two comfortable single-beds, tasteful decor, and essential amenities to ensure a pleasant stay.",
      // },
      image: {
        src: "/images/tent1.png",
        alt: "tent",
      },
    },
    {
      // data: {
      //   title: "Premium Tents",
      //   description:
      //     "Jumping to some extra added amenities. In this tent type, you level up your comfort. Here you can enjoy our expensive living in the tent. It is approximately 500 square feet, so it has more space to add leisure and relaxation items.",
      //   popup: [
      //     {
      //       src: "/images/2 (1).png",
      //     },
      //     {
      //       src: "/images/Premium2.png",
      //     },
      //     {
      //       src: "/images/Premium3.png",
      //     },
      //     {
      //       src: "/images/Premium4.png",
      //     },
      //     {
      //       src: "/images/Premium5.png",
      //     },
      //     {
      //       src: "/images/Premium6.png",
      //     },
      //   ],
      //   subDescription:
      //     "These tents feature a comfortable queen-size bed, a seating area and modern amenities including attached washrooms, room heaters.",
      // },
      image: {
        src: "/images/tent2.png",
        alt: "tent",
      },
    },
    {
      // data: {
      //   title: "Luxury Tents",
      //   description:
      //     "This is the advanced level of luxury tent where you can indulge in ultimate comfort with our luxury camps, offering opulent accommodations spanning an area of approximately 700 sq. ft to ensure a mesmerizing & lavish camping experience for you.",
      //   popup: [
      //     {
      //       src: "/images/3 (1).png",
      //     },
      //     {
      //       src: "/images/Luxury2.png",
      //     },
      //     {
      //       src: "/images/Luxury3.png",
      //     },
      //     {
      //       src: "/images/Luxury4.png",
      //     },
      //     {
      //       src: "/images/Luxury5.png",
      //     },
      //     {
      //       src: "/images/Luxury6.png",
      //     },
      //   ],
      //   subDescription:
      //     "These tents have a plush king-size bed, a dedicated lounge area with a sofa set, express check in and check out, heated blankets and more modern amenities seamlessly integrated into every corner.",
      // },
      image: {
        src: "/images/tent3.png",
        alt: "tent",
      },
    },
    {
      // data: {
      //   title: "Suite Tents",
      //   description:
      //     "If you want to witness this Maha Kumbh Mela in Prayagraj and experience all the amenities like a TV unit, air conditioner, and room heater, then this camp is for you. It’s perfect for families with twin bedrooms, a drawing room, a changing room, and a washroom.",
      //   popup: [
      //     {
      //       src: "/images/suit1.png",
      //     },
      //     {
      //       src: "/images/4.png",
      //     },
      //     {
      //       src: "/images/suit3.png",
      //     },
      //     {
      //       src: "/images/suit4.png",
      //     },
      //     {
      //       src: "/images/suit5.png",
      //     },
      //     {
      //       src: "/images/suit6.png",
      //     },
      //   ],
      //   subDescription:
      //     "Each suite features a king-size bed, spacious living areas adorned with exquisite furnishings, panoramic views of the Mela's vibrant ambiance, luxurious en-suite bathrooms, personalized butler service, and bespoke dining experiences curated to your preferences.",
      // },
      image: {
        src: "/images/tent4.png",
        alt: "tent",
      },
    },
    {
      // data: {
      //   title: "Luxury Tents",
      //   description:
      //     "This is the advanced level of luxury tent where you can indulge in ultimate comfort with our luxury camps, offering opulent accommodations spanning an area of approximately 700 sq. ft to ensure a mesmerizing & lavish camping experience for you.",
      //   popup: [
      //     {
      //       src: "/images/3 (1).png",
      //     },
      //     {
      //       src: "/images/Luxury2.png",
      //     },
      //     {
      //       src: "/images/Luxury3.png",
      //     },
      //     {
      //       src: "/images/Luxury4.png",
      //     },
      //     {
      //       src: "/images/Luxury5.png",
      //     },
      //     {
      //       src: "/images/Luxury6.png",
      //     },
      //   ],
      //   subDescription:
      //     "These tents have a plush king-size bed, a dedicated lounge area with a sofa set, express check in and check out, heated blankets and more modern amenities seamlessly integrated into every corner.",
      // },
      image: {
        src: "/images/tent3.png",
        alt: "tent",
      },
    },
    {
      // data: {
      //   title: "Suite Tents",
      //   description:
      //     "If you want to witness this Maha Kumbh Mela in Prayagraj and experience all the amenities like a TV unit, air conditioner, and room heater, then this camp is for you. It’s perfect for families with twin bedrooms, a drawing room, a changing room, and a washroom.",
      //   popup: [
      //     {
      //       src: "/images/suit1.png",
      //     },
      //     {
      //       src: "/images/4.png",
      //     },
      //     {
      //       src: "/images/suit3.png",
      //     },
      //     {
      //       src: "/images/suit4.png",
      //     },
      //     {
      //       src: "/images/suit5.png",
      //     },
      //     {
      //       src: "/images/suit6.png",
      //     },
      //   ],
      //   subDescription:
      //     "Each suite features a king-size bed, spacious living areas adorned with exquisite furnishings, panoramic views of the Mela's vibrant ambiance, luxurious en-suite bathrooms, personalized butler service, and bespoke dining experiences curated to your preferences.",
      // },
      image: {
        src: "/images/tent4.png",
        alt: "tent",
      },
    },
  ],
};
export const Facilites: MelaPackagesDataProps = {
  title: "Our",
  strong: "Amenities",
  link: {
    href: "/",
    linkText: "Book now",
  },
  items: [
    {
      data: {
        title: "Spacious accommodation",
      },
      icon: <SpaciousAccommodation />,
    },
    {
      data: {
        title: "Comfortable mattress",
      },
      icon: <ComfortableMattress />,
    },
    {
      data: {
        title: "Private attached bathroom",
      },
      icon: <PrivateAttachedBathroom />,
    },
    {
      data: {
        title: "24/7 Running Hot/Cold Water",
      },
      icon: <RunningHotColdWater />,
    },
    {
      data: {
        title: "Twin Bed",
      },
      icon: <TwinBed />,
    },
    {
      data: {
        title: "Yagyashala",
      },
      icon: <Yagyashala />,
    },

    {
      data: {
        title: "Free Wifi",
      },
      icon: <FreeWifi />,
    },
    {
      data: {
        title: "Room Heater",
      },
      icon: <RoomHeater />,
    },
    {
      data: {
        title: "First Aid Tent",
      },
      icon: <FirstAidTent />,
    },
    {
      data: {
        title: "evening ganga arti",
      },
      icon: <EveningGangaArti />,
    },
    // {
    //   data: {
    //     title: "Air Conditioner",
    //   },
    //   icon: <AirConditioner />,
    // }
    // {
    //   data: {
    //     title: "evening ganga arti",
    //   },
    //   icon: <EveningGangaArti />,
    // },
  ],
};

export const AttractionsCampData: MelaPackagesDataProps = {
  title: "Our Kumbh Mela",
  strong: "Packages",
  link: {
    href: "/",
    linkText: "Book now",
  },
  items: [
    {
      data: {
        title: "2 Nights Kumbh Mela Package ",
        subDescription:
          "For those looking to experience the spiritual essence of the Maha Kumbh Mela during non-peak days, we offer a 2-night package available on the following dates: 18th to 19th January, 15th to 16th February, and 22nd to 23rd February. Priced at ₹11,800 per person on CP (Continental Plan), this package provides a perfect balance of comfort and cultural immersion.",
        subDescription2: "The package includes:",
        list: [
          "Accommodation: Enjoy a comfortable tent stay for two nights.",
          "Meals: Daily breakfast included.",
          "Transfers: Convenient pick-up and drop-off from the railway station or airport.",
        ],
        subDescription3:
          "This curated experience is designed for those who wish to explore the cultural and spiritual richness of the Kumbh Mela, while enjoying a relaxing stay during non-peak days.",
        popup: [
          {
            title: "Day 1",
            description: "Pick-up and drop service.",
          },
          {
            title: "Day 2",
            description:
              "A boat ride at Sangam and a guided Akhada tour, where you’ll explore the spiritual world of Mahants and Sadhus..",
          },
        ],
      },
      image: {
        src: "/images/a.png",
        alt: "2 Nights Kumbh Mela Package",
      },
      centerTitle: "2 Nights Kumbh Mela Package",
    },
    {
      data: {
        title: "3 Nights Kumbh Mela Package",
        subDescription:
          "For those seeking a complete spiritual experience during the Maha Kumbh Mela, we offer an exclusive 3-night package for the Snan days on 12th February and 26th February. This all-inclusive package is priced at ₹25,500 per person on CP (Continental Plan) and includes a comfortable tent stay, daily breakfast, and seamless transfers from the railway station or airport.",
        subDescription2: "During your stay, you will experience:",
        subDescription3:
          "This immersive package not only covers your accommodation and meals but also ensures you partake in the most significant rituals of the Kumbh Mela, making it a truly transformative experience.",
        popup: [
          {
            title: "Day 1",
            description:
              "A scenic boat ride at the Sangam for your pick-up and drop-off, allowing you to witness the beauty of the sacred confluence.",
          },
          {
            title: "Day 2",
            description:
              "An escorted holy dip (Shahi Snan), where you can take part in this revered ritual.",
          },
          {
            title: "Day 3",
            description:
              "A guided tour of the Akhadas, with a chance to interact with Mahants and Sadhus, gaining insights into their spiritual practices.",
          },
        ],
      },
      image: {
        src: "/images/b.png",
        alt: "3 Nights Kumbh Mela Package",
      },
      centerTitle: "3 Nights Kumbh Mela Package",
    },
  ],
};

export const contactData: ContactUsProps[] = [
  {
    icon: <OutLineLocation />,
    label: "Plot No. S-258 Basement Greater Kailash 1 New Delhi.",
    // href: "https://goo.gl/maps/UJQXkHh8hNn",
    // traget: true,
  },
  {
    icon: <OutLineCallWhite color="" />,
    label: " +91 7998888851",
    href: "tel:+91 7998888851",
    label2: "+91 7062272888",
    href2: "tel:+91 7062272888",
  },
  {
    icon: <OutLineMailWhite />,
    label: "info@eracamps.com",
    href: "mailto:info@eracamps.com",
    label2: "diarathore@eracamps.com",
    href2: "mailto:diarathore@eracamps.com",
  },
];

export const FeaturedPressReleasesData: FeaturedPressReleasesType = {
  title: "Featured Press Releases",
  items: [
    {
      image: {
        src: "/images/2015_MSN_logo.png",
        alt: "MSN",
      },
      // href: "http://www.msn.com/en-us/travel/tripideas/comfort-and-luxury-at-shivadya-camps-by-era-hospitality-during-mahakumbh-2025/ar-BB1pkKz8?apiversion=v2&noservercache=1&domshim=1&renderwebcomponents=1&wcseo=1&batchservertelemetry=1&noservertelemetry=1",
      title:
        "Comfort and Luxury at Shivadya Camps by Era Hospitality During Mahakumbh 2025",
      imgsrc: "/images/1 (1).png",
      description: [
        "Shivadya camps are all about making camping feel like a luxurious experience. With the hectic journey during Mahakumbh, one would also want comfortable accommodation. Shivadya will take care of you throughout the process. They started out with the idea of Swiss tents having attached bathrooms, making camping a comfortable place as well.",
        "Mahakumbh Mela is a peaceful religious festival in which a considerable gathering occurs where devotees from all over the world come to witness this excellent awakening event. It is a sacred journey in which people bathe in the holy river Ganga, which is believed to wash away their sins and free them from the cycle of birth and death after their demise. This event depicts the spiritual importance and the cultural heights of the Hindus.",
      ],
      popup: [
        {
          title: "The Ultimate Kumbh Mela Experience",
          description: [
            "Mahakumbh Mela is a renowned religious enterprise held in India that happens every twelve years, rotating among four cities: Prayagraj, Ujjain, Nashik, and Haridwar. The Mahakumbh Mela in Prayagraj is not merely a religious festival but rather a cultural phenomenon where people of different races, castes, classes, and creeds come together to participate in this sensational event, creating an atmosphere of unity and harmony.",
            "Visitors witness akhara, attend spiritual lectures, and explore vibrant markets selling various items. Overall, the Maha Kumbh Mela in Prayagraj is a spectacular event that showcases the richness of India's spiritual and cultural heritage. It's a time for reflection, renewal, and celebration, drawing millions worldwide to experience its majestic nature.",
            "But with all this, having comfortable and luxurious accommodations during the Kumbh Mela is very important. With millions of people gathering for this big event, having a home-like place to stay can make the whole experience much more enjoyable.",
            "Imagine, after a long day of participating in ceremonies and exploring, you can return to a nice, comfy bed with clean sheets. It's like having a little oasis amidst all the hustle. These luxurious accommodations add extra relaxation and pampering to your stay.",
            "Instead of worrying about where to shower or if your tent will hold up, you can focus on thoroughly enjoying the spiritual and cultural experiences of Mahakumbh Mela. So, having  comfortable Maha Kumbh Mela accommodations during the Kumbh Mela isn't just about indulgence. It's about enhancing your overall experience and making lasting memories in a relaxing and enjoyable way.",
            "Shivadya Camps, in collaboration with Uttar Pradesh Tourism, provides all the necessities and luxuries needed for your stay. With over thirty-five years of experience in camping, Shivadya offers camping setups that blend modern luxury with tradition.",
            "This portrays a deep connection with Indian culture, which helps them do better and set new standards in the camping industry. Shivadya Camps by Era Hospitality offers 200 Swiss tents in four distinct categories: deluxe tents, premium tents, luxury tents, and suites tents. For those looking for a comfortable and premium stay option, this is the one meant for you.",
          ],
        },
        {
          title: "All About Shivadya Camps",
          description: [
            "Shivadya camps are all about exquisite amenities, making your religious enterprise the most cozy and your lifestyle an opulent one. They provide you with complimentary Wi-Fi within the camp premises. Their rest chairs are also perfect for unwinding after a day of exploration.",
            "Experience genuine hospitality with a complimentary meditation and yoga session, ensuring utmost relaxation. With all the physical and mental health benefits, these sessions are a great way to kickstart your day with a positive mindset. To reduce all the stress and calming effects, these one-hour yoga and meditation sessions are your road to a stress-free journey.",
            "In addition, they also provide you with continuous security surveillance, electrical supply in camps. Their dedicated travel desk is here to assist you with your itinerary.",
            "For your ecstasy, they also bring forth a daily evening bonfire at the campsite, and you will be greeted with the sacred sound of Shankh and adorned with Rudraksha bead malas upon arrival. You can also set sail on a mesmerizing boat ride along the river (additional fee applies), an enthralling experience for a lifetime. With their Yagyashala you can discover inner peace, where priests stand ready to lead you through traditional Havana rituals. Be amused by the flexibility of early check-in and late check-out without additional charges (subject to availability).",
            "Whether taking amazing photos, joining in a notable dip in the sacred waters, or just wandering around the busy Akharas (religious meeting places), their location makes it all convenient and the best of all due to its various features.",
          ],
        },
        {
          title: "Kumbh Mela Tents",
          description: [
            "Prepare for an unforgettable experience where luxury, wellness, and cultural immersion come together in a beautiful amalgamation! Imagine waking up in a cozy tent right by the holy Ganges River, surrounded by the spiritual vibration of the Kumbh Mela. From capturing incredible moments with your camera to having a sacred dip in the holy waters, every moment promises to be miraculous. But it's not just about the sights and sounds; it's about pampering yourself with luxurious amenities and refreshing wellness activities.",
            "And let's remember the rich cultural vibe that awaits you. Take a stroll through bustling Akharas, engage in enlightening conversations with holy men, and witness vibrant performances that celebrate India's diverse heritage.",
            "Don't miss out on this once-in-a-lifetime opportunity to experience the Kumbh Mela in ultimate comfort and style with the Shivadya Camps, as it provides you with the best luxury, deluxe, premium Swiss tents with attached bathrooms, scenic beauty, complimentary items, and fantastic itinerary making your stay a marvelous one. Book your stay now and commence on a journey that promises to leave you spellbound and memorable for a lifetime.",
          ],
        },
      ],
    },
    {
      image: {
        src: "/images/HindustanTimes.png",
        alt: "Hindustan Times",
      },
      // href: "https://www.hindustantimes.com/sponsored-post/mahakumbh-mela-2025-era-camps-tent-city-with-perfect-blend-of-tradition-and-modernity-101721729977143.html",
      title:
        "Mahakumbh Mela 2025 – Era Camps Tent City With Perfect Blend Of Tradition and Modernity",
      bannerimage: "/images/ANI.png",
      description: [
        "As the season of the most significant festival approaches, book accommodation at Maha Kumbh Mela 2025, starting from January 13, 2025.",
      ],
      popup: [
        {
          description: [
            "This year, Mahakumbh Mela is expecting to witness 400 million people across the world. Amidst the unwavering devotion it will bring, the U.P. government plans to flourish in the tent city to accommodate people. Owing to this, the government has given 4000 hectares to private firms to sprawl the tent city. This plan is accompanied by developmental plans to install streetlights, beautify places, and a robust security system.",
            "Tent City at Maha Kumbh Mela: Book your stay starting next year from January 2025",
            "And as the tent city keeps flourishing, the hospitality of Era Camp stands remarkable. Era Camps is one of the outstanding accommodation providers in Mahakumbh Mela 2025. As the Kumbh Mela 2025 approaches, Era Camps, is all set to provide comfortable accommodation that can give a breath of relief in the bustling streets. Inspired by Swiss tents, they are launching Shivadya camps this season to elevate the experience of pilgrims.",
            "Serving people since 1987, this camp provides traditional hospitality, which is true to Indian culture. By understanding the realms of hospitality from within, Era camps anticipate cultural values, togetherness, sophistication and paramount comfort. Cushioned sofas, soft linens, comfortable bedding, and an ambience that conveys the vibes of every pilgrim staying in the tents.",
            "Moreover, there are very few tents which come with modern facilities. A word like a tent is often associated with something basic and fair to live in. However, Era camps shatter such big pictures with luxurious accommodation. They offer facilities like room-oil heaters, heated blankets, essentials accessories like towels and makeup, blankets, medical equipment, and many more within a tent. Having more on board, they also offer a private veranda attached to each room, a study table, laundry service and an attached washroom that makes the stay more comfortable and convenient.",
            "In light of this, the camp's dedication to offering home-like cuisine is truly exceptional. They present a pure vegetarian menu, accompanied with delicious three-course meals. Each dish is richly flavoured which could satisfy every taste bud. The team dedicatedly selects top-quality ingredients, for meals to be prepared with utmost care and hygiene, providing an unforgettable dining experience.",
            "Apart from offering a balanced diet, it provides a comprehensive guide to pilgrims. Being the largest gathering in the world, there are many instances of feeling confused and overwhelmed seeing a crowd. The hospitality of Shivadya camps provides hands-on guidance to devotees by sharing itinerary plans.",
            "Partnered with Uttar Pradesh tourism, choose the most trusted accommodation companion and get greeted with lavish offerings. For groups of any size, any budget or any specific requirements, Era camps have options for all. Staying options like deluxe,premium and luxury with supreme facilities are available at the heart of Kumbh Mela. The thing to highlight is that luxury camps by Era Camps are situated near the bank of Triveni Sangam. This provides not only a scenic view but also accessibility to stay connected with the roots of Kumbh Mela.",
            "This camp is more than a luxurious stay and spiritual retreat option. People come to Kumbh Mela to seek spiritual enlightenment and awakening in life. Rituals like taking a dip into Triveni Sangam, following bathing ceremonies or devoting time to worshipping the Lord are common practises observed in Kumbh Mela. However, staying at this Swiss-inspired tent comes with retreat options:",
          ],
        },
        {
          list: [
            "Yagyashala",
            "Meditation",
            "Yoga Centre",
            "Picturesque Dining Area",
            "Cultural Evening",
            "Boat Rides",
            "Personal Veranda",
            "Attached washrooms with 24/7 hot/cold water",
            "Traditional Folk Gatherings",
          ],
          description: [
            "Such offerings are the perfect blend of tradition and luxury which not only provides comfort but also solace. As the season of the most significant festival approaches, book accommodation at Maha Kumbh Mela 2025, starting from January 13, 2025. Stay updated with all the latest news on Kumbh Mela’s official website and consider making an early bird booking to seamlessly enjoy the immersive experience at Kumbh Mela.",
            "Disclaimer: This article is a paid publication and does not have journalistic/editorial involvement of Hindustan Times. Hindustan Times does not endorse/subscribe to the content(s) of the article/advertisement and/or view(s) expressed herein. Hindustan Times shall not in any manner, be responsible and/or liable in any manner whatsoever for all that is stated in the article and/or also with regard to the view(s), opinion(s), announcement(s), declaration(s), affirmation(s) etc., stated/featured in the same.",
          ],
        },
      ],
    },
    {
      image: {
        src: "/images/Screenshot.png",
        alt: "significance",
      },
      // href: "https://theprint.in/ani-press-releases/shivadya-camps-luxury-tent-city-at-maha-kumbh-mela-for-pilgrims-hospitality-by-era-camps/2157174/",
      title:
        "Shivadya Camps Luxury Tent City at Maha Kumbh Mela for Pilgrims | Hospitality by Era Camps",
      bannerimage: "/images/ANI.png",
      popup: [
        {
          description: [
            "New Delhi [India], July 2: Nowadays, people are so accustomed to comfort that it is also needed when going on a pilgrimage. With the changing climate, as well as the hassle during festivities, this has rather become a necessity. It enhances enjoyment and reduces stress throughout the journey.",
            "Therefore, proper accommodation is essential to thoroughly enjoying the grandeur of the Kumbh Mela is a festival that lasts nearly 1.5 months. The first and foremost necessity is that you need to have a properly well-equipped suite somewhere closer to the Mela arena to experience it from the very beginning while also having comfort and nullifying stress. The Shivadya Camps by Era Hospitality will provide you with ideal accommodations with all the amenities for the Kumbh Mela 2025, filling your pilgrim with ecstasy and serenity.",
            "Kumbh Mela 2025: Spiritual Extravaganza",
            "Being the largest congregation of people in India, Kumbh Mela is exceptional. It is also known as the Emergence of the “Amrita Kalash,” i.e., the pitcher containing the elixir of immortality. People from all over the world, especially from the U.S. and U.K., come to witness this spiritual extravaganza.",
            "It is primarily a Hindu festival, but many people visit during this time regardless of religion, caste, creed, or gender. This festival also showcases the richness of Indian culture, taking place in Haridwar, Prayagraj, Nashik, and Ujjain.",
            "History",
            "The Devtas and the Asuras assembled on the ocean’s shore, which lies in the celestial region of the cosmos. During the churning of the sea, i.e., the Samudramanthan, which was done by the Gods and Demons to obtain invaluable jewels and amrita, firstly emerged a deadly poison that Lord Shiva drank and came to be known as Nilkantha. Then, the second time, Dhanwantari appeared with the nectar of immortality.",
            "The Devtas forcibly ceased the pot, and its safety was entrusted to the four Gods – Brahaspati, Surya, Shani, and Chandra. This is because the Asuras were then more potent than the Devtas. After that, the asuras chased the Devtas for many days. During this time, Kumbh dropped at four places: Prayagraj, Haridwar, Ujjain, and Nashik. Since then, these four places have been believed to have acquired mystical powers. The fight for the Kumbh, i.e., the sacred pitcher between the Gods and asuras, continued for 12 divine days, considered as long as 12 years for humans.",
            "That is why the Kumbh Mela is celebrated once in 12 years, and gatherings occur in sacred places or holy sites. It is said that during this period, the rivers turned into Amrit. So, several pilgrims worldwide visited the Kumbh Mela to bathe in the essence of purity and immortality.",
            "Significance",
            "Apart from its intriguing history, Kumbh Mela is also known for its significance. It is believed that bathing in the holy waters of Ganga would wash off every sin a person had committed. It is also believed that a dip in the sacred river during the Maha Kumbh Mela, which takes place once in a lifetime that is after twelve Purna Kumbh Melas, frees the person and their ancestors from the commotion of the cycle of life. The day of Mauni Amavasya is also very essential. It is the largest peaceful congregation of people where devotees come to do the “prayaschitta” of their past mistakes",
            "World’s Largest ‘Tent City’ to Host 400 Million People for Mahakumbh 2025",
            "Uttar Pradesh is all set for the grand event. They have already started setting up 67000 street lights, 25000 public accommodations, and 2000 tents. This is enough to measure the gravity of the event.",
            "Due to the expected colossal mass congregation, the U.P. government had already said that they would be installing 23,000 closed-circuit television cameras and an artificial intelligence-based chatbot system for security purposes for the temporary settlement. This will be looked after by a no. of police. People worldwide have already started booking their accommodations and other essentials to witness this enlightening event.",
            "The upcoming Maha Kumbh year is expected to see a congregation of 40 crores of people. The area for the 2025 accumulation of the pilgrims will be spread over 5000 hectares. This is expected to be the most considerable assimilation of people to date. The 2013 Kumbh Mela also didn’t witness this enormous assimilation of people.",
            "It has also come to the ears that Mahakumbh will be divided into 25 sectors, each with a police station and 100 police outposts. Arrangements will also be made to accommodate four lakh vehicles a day in the area near Mela and on the outskirts.",
            "Where to Stay During Maha Kumbh?",
            "In this hassle, you might be searching for a stay. No worries, as Shivadya Camps by Era Hospitality will help you with all your needs. They have the perfect Maha Kumbh Mela accommodations with all the necessary amenities to make living in them comfortable.",
            "Starting from food to tents, they are the best and most affordable. They will provide you with three vegetarian meals at the campsite. They are offering you Deluxe, Premium, Luxury, and Suites for this awakening event.",
            "The Deluxe tent provides approximately 350 square feet with fewer people in these chaotic surroundings. The next one is the Premium tent by the Shivadya Camps, which provides 500 square feet of area and more space for relaxation and leisure.",
            "The luxury tent spans 700 square feet, has a lot of space, and is the best lunging area to chill with your friends. The final one is the suites, which have many home-like amenities like air conditioners, room heaters, and television. It has a drawing room, changing room, washroom, and twin bedrooms, completing an area of 900 square feet.",
            "They have many other facilities like free wi-fi, 247 hot and cold water, a fully equipped medical tent, and many more.",
            "Wrapping Up!",
            "The Mahakumbh Mela 2025 is one of the most awakening and tourist-attracting events from all over the globe. It is a fantastic event with its rich culture, significant rituals, and the influx of devotees. But you should also look after convenience and comfort to make your pilgrimage successful. The era camps will provide the best hospitality during this hassled religious event. With all the necessary amenities for being safe, healthy, and energetic, it is the best you can look for.",
          ],
        },
      ],
    },
    // {
    //   image: {
    //     src: "/images/Ani-logo-black 1.png",
    //     alt: "significance",
    //   },
    //   // href: "https://www.aninews.in/news/business/shivadya-camps-luxury-tent-city-at-maha-kumbh-mela-for-pilgrims-hospitality-by-era-camps20240702154912/",
    // },
  ],
};

export const ChooseUsData: MelaPackagesDataProps = {
  title: "Why Choose",
  strong: `”Tent In Kumbh”`,
  link: {
    href: "#contact",
    linkText: "Book now",
  },
  items: [
    {
      data: {
        title: "Prime Location",
        description:
          "Stay at the heart of the Kumbh Mela, with effortless access to the bathing ghats and major processions.",
      },
      icon: <OutLineLocationLarge />,
      // centerTitle: "Catering",
    },
    {
      data: {
        title: "Affordable & Accessible",
        description:
          "Enjoy a comfortable stay in our well-equipped tents, offering a budget-friendly option without compromising on quality.",
      },
      icon: <ComfortConvenience />,
      // centerTitle: "Catering",
    },
    {
      data: {
        title: "Safety & Security",
        description:
          "Experience a secure and protected environment with 24/7 security and medical facilities.",
      },
      icon: <SafetySecurity />,
      // centerTitle: "Catering",
    },
  ],
};
