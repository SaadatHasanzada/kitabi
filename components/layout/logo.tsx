import Image from "next/image";

import logo from "@/assets/images/logo.png";
import { Link } from "@/i18n/navigation";

export function Logo() {
  return (
    <Link href="/" className="flex items-center">
      <Image
        className="h-15 w-14 object-contain md:h-20 md:w-18"
        src={logo}
        width={72}
        height={80}
        alt=""
      />
      <span className="font-logo text-3xl text-brand desktop:text-4xl">
        kitabi
      </span>
    </Link>
  );
}
