import { StaticImageData } from "next/image";

export interface Link {
    lable: string;
    icon: React.ReactNode;
    link: string;
}

export interface BannerProps {
    src: string | StaticImageData;
    alt?: string;
    title?: string | TrustedHTML;
    description?: string;
}

export interface SectionHeadingProps {
    title?: string;
    strong?: string;
    span?: string;
    bold?: string;
    description?: string;
    headingClassName?: string;
}

export interface CommonSectionProps {
    children: React.ReactNode;
    label?: string;
    href?: string;
    title: string;
    strong?: string;
    span?: string;
    bold?: string;
    containerClassName?: string;
    container?: boolean;
}

export interface TwoColCardprops {
    title: string;
    strong?: string;
    span?: string;
    bold?: string;
    description: string;
    description2: string;
    form?: boolean;
    image?: {
        src: string | StaticImageData;
        alt?: string;
    };
    href?: string;
    linkText?: string;
}

export interface MelaPackagesDataProps {
    title: string;
    strong?: string;
    span?: string;
    bold?: string;
    description?: string;
    link?: {
        href: string;
        linkText: string;
    };
    icon?: React.ReactNode;
    items: {
        data?: {
            title?: string;
            description?: string;
            subDescription?: string;
            subDescription2?: string;
            subDescription3?: string;
            list?: string[];
            href?: string;
            linkText?: string;
            videoLink?: string;
            popup?: {
                title?: string;
                description?: string;
                src?: string;
            }[];
        };
        image?: {
            src: string;
            alt: string;
        };
        icon?: React.ReactNode;
        centerTitle?: string;
        href?: string;
    }[];
}

export interface CardProps {
    data?: {
        title?: string;
        description?: string;
        subDescription?: string;
        href?: string;
        linkText?: string;
        videoLink?: string;
        popup?: {
            title?: string;
            description?: string;
            src?: string;
        }[];
    };
    image?: {
        src: string;
        alt: string;
    };
    icon?: React.ReactNode;
    center?: boolean;
    border?: boolean;
    centerTitle?: string;
    aspect?: string;
    setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
    setData?: React.Dispatch<React.SetStateAction<MelaPackagesDataProps['items'][number] | null>>;
    setSrc?: React.Dispatch<React.SetStateAction<string | null>>;
    setShowPopUpForm?: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface FeaturedPressReleasesType {
    title?: string;
    description?: string;
    items: {
        image?: {
            src: string;
            alt: string;
        };
        icon?: React.ReactNode;
        centerTitle?: string;
        href?: string;
        title?: string;
        imgsrc?: string;
        bannerimage?: string;

        description?: string[];
        popup?: {
            title?: string;
            subTitle?: string;
            description: string[];
            list?: string[];
        }[];
    }[];
    link?: {
        href: string;
        linkText: string;
    };
    image?: {
        src: string;
        alt?: string;
    };
}


export interface ContactUsProps {
    label: string;
    href?: string;
    label2?: string;
    href2?: string;
    icon: React.ReactNode;
    traget?: boolean;
}