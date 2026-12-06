import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";
import { ServiceCatalogExplorer } from "@/components/public-service/service-catalog-explorer";
import {
  getAllPublicServices,
  getServiceCategories,
} from "@/lib/public-service/catalog";

export const metadata: Metadata = {
  title: "Katalog Standar Pelayanan (SP-01–SP-18) | SD Negeri 2 Palapi",
  description:
    "Daftar lengkap 18 standar pelayanan publik SD Negeri 2 Palapi beserta pencarian, filter kategori, persyaratan, dan produk layanan.",
};

export default function StandarPelayananIndexPage() {
  const services = getAllPublicServices();
  const categories = getServiceCategories();

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Standar Pelayanan" },
        ]}
        badgeLabel="18 Standar Layanan"
        title="Katalog Standar Pelayanan Publik"
        description="Telusuri 18 rancangan standar pelayanan SD Negeri 2 Palapi (SP-01 hingga SP-18) lengkap dengan rincian persyaratan dan produk layanan."
      />

      <section className="py-10 sm:py-12">
        <Container className="space-y-8">
          <ServiceStatusBanner />
          <ServiceCatalogExplorer services={services} categories={categories} />
          <div>
            <Link
              href="/pelayanan-publik"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--primary)] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Pusat Pelayanan Publik
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
