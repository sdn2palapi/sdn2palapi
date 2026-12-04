import Image from "next/image";

interface SchoolLogoProps {
  className?: string;
  priority?: boolean;
}

/**
 * Logo resmi SD Negeri 2 Palapi (dekoratif: nama sekolah selalu ditampilkan sebagai teks
 * di sebelahnya, sehingga alt dikosongkan agar pembaca layar tidak membaca dua kali).
 */
export function SchoolLogo({ className = "", priority = false }: SchoolLogoProps) {
  return (
    <Image
      src="/logos/logo-sdn2palapi.png"
      alt=""
      width={512}
      height={512}
      sizes="48px"
      priority={priority}
      className={`object-contain ${className}`.trim()}
    />
  );
}
