import publicServicesRaw from "../../data/public-services.json" with { type: "json" };
import serviceProceduresRaw from "../../data/service-procedures.json" with { type: "json" };
import serviceCommitmentRaw from "../../data/service-commitment.json" with { type: "json" };
import serviceCultureRaw from "../../data/service-culture.json" with { type: "json" };
import complaintServiceRaw from "../../data/complaint-service.json" with { type: "json" };
import surveyConfigRaw from "../../data/survey-config.json" with { type: "json" };
import { PUBLIC_SERVICE_FLAGS } from "./config.ts";
import type {
  ComplaintServiceConfig,
  PublicServiceStandard,
  ServiceCategory,
  ServiceCommitment,
  ServiceCulture,
  ServiceProcedure,
  SurveyConfig,
} from "../../types/public-service.ts";

export interface ProjectedPublicService {
  id: string;
  name: string;
  category: ServiceCategory;
  status: PublicServiceStandard["status"];
  isOfficiallyApproved: boolean;
  summary: string;
  requirements: string[];
  procedure: string[];
  completionTimeDisplay: string;
  feeDisplay: string;
  product: string;
  complaintChannelDisplay: string;
  legalBasis: string[];
  facilities: string[];
  staffCompetency: string[];
  internalSupervisionDisplay: string;
  staffCountDisplay: string;
  serviceGuaranteeDisplay: string;
  safetyGuaranteeDisplay: string;
  evaluationDisplay: string;
  serviceUrl: string | null;
  digitalServiceName: string | null;
  approvedDocumentUrl: string | null;
  decreeNumber: string | null;
  approvedAt: string | null;
  effectiveAt: string | null;
  version: string;
  offlineAlternative: string;
  vulnerableAccessNote: string;
}

const ALL_SERVICES = publicServicesRaw as PublicServiceStandard[];
const ALL_PROCEDURES = serviceProceduresRaw as ServiceProcedure[];
const COMMITMENT = serviceCommitmentRaw as ServiceCommitment;
const CULTURE = serviceCultureRaw as ServiceCulture;
const COMPLAINT_CONFIG = complaintServiceRaw as ComplaintServiceConfig;
const SURVEY_CONFIG = surveyConfigRaw as SurveyConfig;

/**
 * Menentukan apakah standar/dokumen telah memenuhi syarat publikasi resmi.
 * Sesuai ADR-02: status wajib "approved" serta decreeNumber, approvedAt, dan effectiveAt tidak null.
 */
export function isPublicApproved(record: {
  status: string;
  decreeNumber?: string | null;
  approvedAt?: string | null;
  effectiveAt?: string | null;
}): boolean {
  return (
    record.status === "approved" &&
    Boolean(record.decreeNumber) &&
    Boolean(record.approvedAt) &&
    Boolean(record.effectiveAt)
  );
}

export function formatFeeDisplay(
  fee: number | null,
  officiallyApproved: boolean,
): string {
  if (!officiallyApproved || fee === null) {
    return "Menunggu penetapan resmi";
  }
  if (fee === 0) {
    return "Rp0 (Gratis sesuai ketetapan)";
  }
  return `Rp${fee.toLocaleString("id-ID")}`;
}

export function formatCompletionTimeDisplay(
  completionTime: string | null,
  officiallyApproved: boolean,
): string {
  if (!officiallyApproved || !completionTime) {
    return "Menunggu penetapan resmi";
  }
  return completionTime;
}

/**
 * Proyeksi aman untuk tampilan publik.
 * Bila `allowDraftInPublic` bernilai false dan standar belum `approved`,
 * klaim tarif/durasi/SK tetap disembunyikan sebagai "Menunggu penetapan resmi".
 */
export function projectPublicService(
  service: PublicServiceStandard,
  options: { allowDraftInPublic?: boolean } = {},
): ProjectedPublicService {
  const approved = isPublicApproved(service);
  const exposeOfficialClaims = approved || Boolean(options.allowDraftInPublic);

  return {
    id: service.id,
    name: service.name,
    category: service.category,
    status: service.status,
    isOfficiallyApproved: approved,
    summary: service.summary,
    requirements: service.requirements,
    procedure: service.procedure,
    completionTimeDisplay: formatCompletionTimeDisplay(
      service.completionTime,
      exposeOfficialClaims,
    ),
    feeDisplay: formatFeeDisplay(service.fee, exposeOfficialClaims),
    product: service.product,
    complaintChannelDisplay:
      service.complaintChannel ??
      "Kantor sekolah, SP4N-LAPOR!, atau Ombudsman RI (SAPAPA dalam persiapan)",
    legalBasis: service.legalBasis,
    facilities: service.facilities,
    staffCompetency: service.staffCompetency,
    internalSupervisionDisplay:
      service.internalSupervision ?? "Menunggu penetapan pengawas internal",
    staffCountDisplay:
      service.staffCount !== null
        ? `${service.staffCount} petugas`
        : "Menunggu penetapan jumlah pelaksana",
    serviceGuaranteeDisplay:
      service.serviceGuarantee ??
      "Dilaksanakan sesuai standar yang disahkan pejabat berwenang",
    safetyGuaranteeDisplay:
      service.safetyGuarantee ??
      "Menjaga kerahasiaan data pribadi murid/wali dan keamanan dokumen",
    evaluationDisplay:
      service.evaluation ?? "Evaluasi berkala sesuai ketentuan sekolah",
    serviceUrl: service.serviceUrl,
    digitalServiceName: service.digitalServiceName,
    approvedDocumentUrl: approved ? service.approvedDocumentUrl : null,
    decreeNumber: approved ? service.decreeNumber : null,
    approvedAt: approved ? service.approvedAt : null,
    effectiveAt: approved ? service.effectiveAt : null,
    version: service.version,
    offlineAlternative: service.offlineAlternative,
    vulnerableAccessNote: service.vulnerableAccessNote,
  };
}

export function getAllPublicServices(): ProjectedPublicService[] {
  return ALL_SERVICES.map((service) =>
    projectPublicService(service, {
      allowDraftInPublic: PUBLIC_SERVICE_FLAGS.allowDraftInPublic,
    }),
  );
}

export function getPublicServiceById(id: string): ProjectedPublicService | null {
  const normalized = id.trim().toUpperCase();
  const found = ALL_SERVICES.find((item) => item.id.toUpperCase() === normalized);
  if (!found) return null;
  return projectPublicService(found, {
    allowDraftInPublic: PUBLIC_SERVICE_FLAGS.allowDraftInPublic,
  });
}

export function filterPublicServices(
  services: ProjectedPublicService[],
  query: string,
  category: string,
): ProjectedPublicService[] {
  const cleanQuery = query.trim().toLowerCase();
  const cleanCategory = category.trim();

  return services.filter((service) => {
    const matchesCategory =
      !cleanCategory ||
      cleanCategory === "Semua" ||
      service.category === cleanCategory;

    if (!matchesCategory) return false;
    if (!cleanQuery) return true;

    const haystack = [
      service.id,
      service.name,
      service.category,
      service.summary,
      service.product,
      ...service.requirements,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(cleanQuery);
  });
}

export function getServiceCategories(): ServiceCategory[] {
  return [
    "Penerimaan & Mutasi",
    "Surat & Dokumen",
    "Informasi & Konsultasi",
    "Pengaduan & Kunjungan",
    "Layanan Sekolah",
  ];
}

export function getAllServiceProcedures(): ServiceProcedure[] {
  return ALL_PROCEDURES;
}

export function getServiceProcedureById(
  serviceId: string,
): ServiceProcedure | null {
  const normalized = serviceId.trim().toUpperCase();
  return (
    ALL_PROCEDURES.find((proc) => proc.serviceId.toUpperCase() === normalized) ??
    null
  );
}

export function getServiceCommitment(): ServiceCommitment & {
  isOfficiallyApproved: boolean;
} {
  return {
    ...COMMITMENT,
    isOfficiallyApproved: isPublicApproved(COMMITMENT),
  };
}

export function getServiceCulture(): ServiceCulture {
  return CULTURE;
}

export function getComplaintServiceConfig(): ComplaintServiceConfig {
  return {
    ...COMPLAINT_CONFIG,
    sapapaEnabled: PUBLIC_SERVICE_FLAGS.sapapa && COMPLAINT_CONFIG.sapapaEnabled,
  };
}

export function getSurveyConfig(): SurveyConfig {
  return {
    ...SURVEY_CONFIG,
    sikapEnabled: PUBLIC_SERVICE_FLAGS.sikap && SURVEY_CONFIG.sikapEnabled,
    publishedResults: null,
  };
}
