import { PropertyProps } from "@/interfaces";
import { ImagesProp } from "@/interfaces";
import { OptionsProp } from "@/interfaces";

const DEFAULT_DESCRIPTION = `
  Feel like exploring the Dominican? Start the day with a hike on one of Playa Moron’s many trails. 
  Weave your way around the gated community to find secluded sandy coves for swimming and paddleboarding. 
  When you’re ready to chill with friends, the beach house pool awaits. Spend the night entertaining in the 
  outdoor lounge, sipping drinks in the hot tub, and gazing out over incredible ocean views.

  The space
  BEDROOM & BATHROOM
  • Bedroom 1 - Primary: King size bed, Ensuite bathroom with stand-alone rain shower, Dual vanity, 
  Walk-in closet, Television, Sofa, Deck, Balcony, Ocean view
`;

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Villa Ocean Breeze",
    address: {
      state: "Seminyak",
      city: "Bali",
      country: "Indonesia",
    },
    rating: 4.89,
    comment:
      "I simply don’t have the words to describe how incredibly beautiful the villa and its surroundings are. This is a wonderful remote spot that is simply breathtaking",
    category: ["Luxury Villa", "Pool", "Free Parking"],
    price: 3200,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-6",
    },
    description: DEFAULT_DESCRIPTION,
    image: "/assets/Image1.png",
    icon: "/assets/apartment 1.png",
    discount: "",
  },
  {
    name: "Mountain Escape Chalet",
    address: {
      state: "Aspen",
      city: "Colorado",
      country: "USA",
    },
    rating: 4.7,
    comment:
      "I simply don’t have the words to describe how incredibly beautiful the villa and its surroundings are. This is a wonderful remote spot that is simply breathtaking",
    category: ["Mountain View", "Fireplace", "Self Checkin"],
    price: 1800,
    offers: {
      bed: "4",
      shower: "2",
      occupants: "5-7",
    },
    description: DEFAULT_DESCRIPTION,
    image: "/assets/image11.png",
    icon: "/assets/home 1.png",
    discount: "30",
  },
  {
    name: "Cozy Desert Retreat",
    address: {
      state: "Palm Springs",
      city: "California",
      country: "USA",
    },
    rating: 4.92,
    comment:
      "We stayed at this home for a family vacation of 7 adults (including 3 couples, 1 baby) and had a fantastic stay. The house was BEAUTIFUL and honestly better than shown in pictures, ",
    category: ["Desert View", "Pet Friendly", "Self Checkin"],
    price: 1500,
    offers: {
      bed: "2",
      shower: "1",
      occupants: "2-3",
    },
    description: DEFAULT_DESCRIPTION,
    image: "/assets/image 2.png",
    icon: "/assets/cabin 1.png",
    discount: "",
  },
  {
    name: "City Lights Penthouse",
    address: {
      state: "New York",
      city: "New York",
      country: "USA",
    },
    rating: 4.85,
    comment:
      "We stayed at this home for a family vacation of 7 adults (including 3 couples, 1 baby) and had a fantastic stay. The house was BEAUTIFUL and honestly better than shown in pictures, ",
    category: ["City View", "Free WiFi", "24h Checkin"],
    price: 4500,
    offers: {
      bed: "2",
      shower: "2",
      occupants: "2-4",
    },
    description: DEFAULT_DESCRIPTION,
    image: "/assets/image 3.png",
    icon: "/assets/castle-tower 1.png",
    discount: "15",
  },
  {
    name: "Riverside Cabin",
    address: {
      state: "Queenstown",
      city: "Otago",
      country: "New Zealand",
    },
    rating: 4.77,
    comment:
      "We stayed at this home for a family vacation of 7 adults (including 3 couples, 1 baby) and had a fantastic stay. The house was BEAUTIFUL and honestly better than shown in pictures, ",
    category: ["Riverside", "Private Dock", "Free Kayaks"],
    price: 2800,
    offers: {
      bed: "3",
      shower: "2",
      occupants: "4-6",
    },
    description: DEFAULT_DESCRIPTION,
    image: "/assets/image 4.png",
    icon: "/assets/cottage 1.png",
    discount: "20",
  },
  {
    name: "Modern Beachfront Villa",
    address: {
      state: "Sidemen",
      city: "Bali",
      country: "Indonesia",
    },
    rating: 4.95,
    comment:
      "We stayed at this home for a family vacation of 7 adults (including 3 couples, 1 baby) and had a fantastic stay. The house was BEAUTIFUL and honestly better than shown in pictures, ",
    category: ["Beachfront", "Private Pool", "Chef Service"],
    price: 5000,
    offers: {
      bed: "5",
      shower: "4",
      occupants: "8-10",
    },
    description: DEFAULT_DESCRIPTION,
    image: "/assets/image 5.png",
    icon: "/assets/farm 1-1.png",
    discount: "",
  },
  {
    name: "Lakeside Chalet",
    address: {
      state: "Banff",
      city: "Alberta",
      country: "Canada",
    },
    rating: 4.65,
    comment:
      "I simply don’t have the words to describe how incredibly beautiful the villa and its surroundings are. This is a wonderful remote spot that is simply breathtaking",
    category: ["Lakeside", "Mountain View", "Hiking Trails"],
    price: 2300,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-5",
    },
    description: DEFAULT_DESCRIPTION,
    image: "/assets/image 6.png",
    icon: "/assets/farm 1.png",
    discount: "10",
  },
  {
    name: "Tropical Garden Villa",
    address: {
      state: "Koh Samui",
      city: "Surat Thani",
      country: "Thailand",
    },
    rating: 4.8,
    comment:
      "I simply don’t have the words to describe how incredibly beautiful the villa and its surroundings are. This is a wonderful remote spot that is simply breathtaking",
    category: ["Garden", "Free Parking", "Self Checkin"],
    price: 2750,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "5-6",
    },
    description: DEFAULT_DESCRIPTION,
    image: "/assets/image 8.png",
    icon: "/assets/island (1) 1.png",
    discount: "25",
  },
  // ... continue same pattern for all remaining properties
];

export const HERO_IMAGE = "/assets/Image1.png";

export const logo: ImagesProp = {
  logo: "/assets/Vector(1).png",
  alt: "ALX",
};
