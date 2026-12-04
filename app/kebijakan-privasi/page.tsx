import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { SCHOOL_PROFILE } from "@/data/school.ts";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: `Kebijakan privasi dan perlindungan data pengunjung portal ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/kebijakan-privasi" },
};

export default function KebijakanPrivasiPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Kebijakan Privasi" },
        ]}
        badgeLabel="Tata Kelola & Privasi"
        title="Kebijakan Privasi Portal Sekolah"
        description={`Komitmen ${SCHOOL_PROFILE.name} dalam menjaga keamanan informasi dan privasi peserta didik, orang tua, pendidik, serta pengunjung situs.`}
        isMockFixture
      />

      <Container className="py-10 sm:py-14">
        <Card className="mx-auto max-w-3xl p-6 sm:p-10">
          <div className="article-prose">
            <p>
              <strong>Catatan Pengesahan:</strong> Naskah di bawah ini adalah
              kerangka kebijakan privasi operasional portal yang menunggu
              peninjauan dan pengesahan akhir oleh Kepala {SCHOOL_PROFILE.name}.
            </p>

            <h2>1. Ruang Lingkup Layanan Informasi</h2>
            <p>
              Website resmi {SCHOOL_PROFILE.name} berfungsi sebagai portal
              publikasi informasi pendidikan, pengumuman, profil institusi, dan
              dokumentasi kegiatan sekolah. Versi portal ini tidak menyediakan
              formulir pendaftaran akun murid maupun penyimpanan basis data
              pribadi pengunjung.
            </p>

            <h2>2. Perlindungan Data Peserta Didik dan Pendidik</h2>
            <ul>
              <li>
                Sekolah tidak memublikasikan data sensitif peserta didik maupun
                pendidik seperti NIK, NISN lengkap yang bersifat rahasia, alamat
                tempat tinggal pribadi, atau dokumen kependudukan.
              </li>
              <li>
                Dokumentasi foto dan video kegiatan peserta didik hanya
                diterbitkan sesuai kebijakan izin publikasi resmi sekolah.
              </li>
              <li>
                Apabila orang tua/wali menemukan dokumentasi yang memerlukan
                peninjauan ulang atau penghapusan, permohonan dapat disampaikan
                melalui kanal resmi pada halaman <Link href="/kontak">Kontak</Link>.
              </li>
            </ul>

            <h2>3. Tautan Layanan Eksternal</h2>
            <p>
              Halaman Layanan Digital atau artikel dapat memuat tautan ke situs
              resmi eksternal (seperti portal Kemendikdasmen atau YouTube).
              Pengelolaan privasi pada situs eksternal tersebut tunduk pada
              kebijakan masing-masing penyelenggara layanan.
            </p>

            <h2>4. Log Teknis dan Keamanan</h2>
            <p>
              Infrastruktur server dapat mencatat informasi teknis standar
              (seperti waktu permintaan dan kode status HTTP) semata-mata untuk
              menjaga ketersediaan, keamanan, dan keandalan layanan portal tanpa
              pelacakan iklan komersial.
            </p>
          </div>
        </Card>
      </Container>
    </div>
  );
}
