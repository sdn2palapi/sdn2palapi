export type PublicationStatus = "draft" | "review" | "approved" | "archived";

export type ServiceCategory =
  | "Penerimaan & Mutasi"
  | "Surat & Dokumen"
  | "Informasi & Konsultasi"
  | "Pengaduan & Kunjungan"
  | "Layanan Sekolah";

export interface PublicServiceStandard {
  id: string;
  name: string;
  category: ServiceCategory;
  status: PublicationStatus;
  summary: string;
  requirements: string[];
  procedure: string[];
  completionTime: string | null;
  fee: number | null;
  product: string;
  complaintChannel: string | null;
  legalBasis: string[];
  facilities: string[];
  staffCompetency: string[];
  internalSupervision: string | null;
  staffCount: number | null;
  serviceGuarantee: string | null;
  safetyGuarantee: string | null;
  evaluation: string | null;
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

export interface ServiceProcedureStep {
  step: number;
  actor: string;
  action: string;
}

export interface ServiceProcedure {
  serviceId: string;
  serviceName: string;
  status: PublicationStatus;
  palapiFocus: string[];
  steps: ServiceProcedureStep[];
  exceptionNote: string;
  safetyNote: string;
}

export interface ServiceCommitment {
  id: string;
  title: string;
  status: PublicationStatus;
  version: string;
  statements: string[];
  signatory: {
    name: string;
    position: string;
  };
  decreeNumber: string | null;
  approvedAt: string | null;
  effectiveAt: string | null;
  legalBasis: { label: string; url: string }[];
  nonConformanceMechanism: string;
}

export interface PalapiValue {
  id: "professional" | "accountable" | "clear" | "fair" | "caring" | "innovative";
  letter: string;
  title: string;
  description: string;
  operationalControl: string;
}

export interface ServiceCulture {
  id: string;
  status: PublicationStatus;
  version: string;
  vision: string;
  missions: { id: string; text: string }[];
  motto: string;
  palapiValues: PalapiValue[];
}

export interface ComplaintChannel {
  id: string;
  name: string;
  type: "internal" | "digital_planned" | "external_official";
  description: string;
  statusLabel: string;
  url: string | null;
  active: boolean;
}

export interface ComplaintPriority {
  code: "P0" | "P1" | "P2" | "P3";
  label: string;
  examples: string;
  action: string;
}

export interface ComplaintServiceConfig {
  serviceId: "SP-10";
  appName: string;
  appFullName: string;
  tagline: string;
  sapapaEnabled: boolean;
  status: PublicationStatus;
  emergencyNotice: string;
  channels: ComplaintChannel[];
  priorities: ComplaintPriority[];
  userRights: string[];
}

export interface SurveyElement {
  code: "U1" | "U2" | "U3" | "U4" | "U5" | "U6" | "U7" | "U8" | "U9";
  name: string;
  question: string;
  scaleLabels: [string, string, string, string];
}

export interface SurveyGradeBand {
  grade: "A" | "B" | "C" | "D";
  label: string;
  min: number;
  max: number;
}

export interface SurveyConfig {
  appName: string;
  appFullName: string;
  sikapEnabled: boolean;
  status: PublicationStatus;
  methodologyRef: string;
  elements: SurveyElement[];
  gradeBands: SurveyGradeBand[];
  publishedResults: null | {
    periodLabel: string;
    ikmScore: number;
    grade: "A" | "B" | "C" | "D";
    respondentCount: number;
    publishedAt: string;
  };
}
