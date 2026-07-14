import Image from "next/image";
import { Link } from "@/i18n/navigation";

interface CategoryTileProps {
  label: string;
  href: { pathname: "/explore"; query: Record<string, string> };
  image: string;
}

export function CategoryTile({ label, href, image }: CategoryTileProps) {
  return (
    <Link
      href={href}
      className="group relative block aspect-[4/3] overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 lg:aspect-[3/4]"
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 to-stone-950/10" />
      <span className="absolute inset-x-0 bottom-0 p-3 text-center font-semibold text-white">
        {label}
      </span>
    </Link>
  );
}
