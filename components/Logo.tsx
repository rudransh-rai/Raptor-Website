import Image from "next/image";

export function Logo() {
  return (
    <Image
      src="/logo.png"
      alt="Raptor Technologies"
      width={840}
      height={840}
      priority
      className="h-10 w-auto"
    />
  );
}
