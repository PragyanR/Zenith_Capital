import Image from "next/image";
import Link from "next/link";
import blueMark from "@/public/brand/zenith-blue.png";
import creamMark from "@/public/brand/zenith-cream.png";

/** The supplied Zenith Capital wordmark (transparent PNG). Never typeset in the heading font. */
export function Wordmark({ inverted = false, height = 40 }: { inverted?: boolean; height?: number }) {
  const src = inverted ? creamMark : blueMark;
  return (
    <Link href="/" className="inline-flex shrink-0 items-center no-underline" aria-label="Zenith Capital, home">
      <Image
        src={src}
        alt=""
        priority={!inverted}
        style={{ height, width: "auto" }}
        sizes={`${Math.round((height * src.width) / src.height)}px`}
      />
    </Link>
  );
}
