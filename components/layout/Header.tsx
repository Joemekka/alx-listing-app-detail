import { PropertyProps } from "@/interfaces";
import { PROPERTYLISTINGSAMPLE } from "@/constants";
import { HeaderProps } from "@/interfaces";
import Image from "next/image";

export default function Header({ listings }: HeaderProps) {
  console.log("Listing App:", listings);

  return (
    <header>
      <div>
        <Image
          src="/assets/Vector (1).png"
          alt="Alx"
          width={120}
          height={120}
        />
        <div>{listings[0]?.name}</div>
      </div>
    </header>
  );
}
