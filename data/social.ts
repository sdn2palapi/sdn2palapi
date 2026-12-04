/**
 * Tautan media sosial resmi sekolah.
 * Isi `url` dengan alamat akun resmi (HTTPS). Tombol hanya tampil bila `url` terisi,
 * sehingga tidak ada tautan palsu/mati. Jangan mengisi URL yang belum terverifikasi.
 */
export interface SocialLink {
  id: "facebook" | "instagram" | "youtube" | "tiktok" | "whatsapp";
  label: string;
  url: string | null;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { id: "facebook", label: "Facebook", url: "https://facebook.com/sdn2palapi" },
  {
    id: "instagram",
    label: "Instagram",
    url: "https://www.instagram.com/sdn2palapi/",
  },
  {
    id: "youtube",
    label: "YouTube",
    url: "https://www.youtube.com/@sdn2palapi302",
  },
  {
    id: "tiktok",
    label: "TikTok",
    url: "https://www.tiktok.com/@sdn.2.palapi",
  },
  {
    id: "whatsapp",
    label: "Channel WhatsApp",
    url: "https://whatsapp.com/channel/0029VbDLUbr7Noa4U9DT0c3V",
  },
];

export function getActiveSocialLinks(
  links: readonly SocialLink[] = SOCIAL_LINKS,
): Array<SocialLink & { url: string }> {
  return links.filter(
    (link): link is SocialLink & { url: string } =>
      typeof link.url === "string" && /^https:\/\//i.test(link.url),
  );
}
