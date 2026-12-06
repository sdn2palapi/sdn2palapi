import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  filterPublicServices,
  getAllPublicServices,
  getAllServiceProcedures,
  getComplaintServiceConfig,
  getPublicServiceById,
  getServiceCategories,
  getServiceCommitment,
  getServiceCulture,
  getSurveyConfig,
  isPublicApproved,
  projectPublicService,
} from "../../lib/public-service/catalog.ts";
import { PUBLIC_SERVICE_FLAGS } from "../../lib/public-service/config.ts";
import { calculateIkm, classifyIkmGrade } from "../../lib/public-service/ikm.ts";

describe("Palapi Public Service Catalog & Gate (AC-01 – AC-06)", () => {
  it("memuat tepat 18 standar pelayanan (SP-01–SP-18) dan 18 SOP", () => {
    const services = getAllPublicServices();
    const procedures = getAllServiceProcedures();

    assert.equal(services.length, 18);
    assert.equal(procedures.length, 18);
    assert.equal(services[0]?.id, "SP-01");
    assert.equal(services[17]?.id, "SP-18");
  });

  it("menjaga gate publikasi: draf tidak mengklaim tarif Rp0, SK, atau durasi resmi (AC-03)", () => {
    assert.equal(PUBLIC_SERVICE_FLAGS.allowDraftInPublic, false);
    assert.equal(PUBLIC_SERVICE_FLAGS.requireApproval, true);

    const services = getAllPublicServices();
    for (const service of services) {
      assert.equal(service.isOfficiallyApproved, false);
      assert.equal(service.feeDisplay, "Menunggu penetapan resmi");
      assert.equal(service.completionTimeDisplay, "Menunggu penetapan resmi");
      assert.equal(service.decreeNumber, null);
      assert.equal(service.approvedAt, null);
      assert.equal(service.effectiveAt, null);
    }

    assert.equal(
      isPublicApproved({
        status: "approved",
        decreeNumber: null,
        approvedAt: "2026-12-10",
        effectiveAt: "2026-12-10",
      }),
      false,
    );

    const simulatedApproved = projectPublicService({
      id: "SP-02",
      name: "Surat Keterangan Aktif Sekolah",
      category: "Surat & Dokumen",
      status: "approved",
      summary: "Test",
      requirements: [],
      procedure: [],
      completionTime: "1 hari kerja",
      fee: 0,
      product: "Surat",
      complaintChannel: null,
      legalBasis: [],
      facilities: [],
      staffCompetency: [],
      internalSupervision: null,
      staffCount: null,
      serviceGuarantee: null,
      safetyGuarantee: null,
      evaluation: null,
      serviceUrl: null,
      digitalServiceName: null,
      approvedDocumentUrl: null,
      decreeNumber: "SK-001/2026",
      approvedAt: "2026-12-10",
      effectiveAt: "2026-12-10",
      version: "1.0",
      offlineAlternative: "Kantor",
      vulnerableAccessNote: "Bantuan lisan",
    });

    assert.equal(simulatedApproved.isOfficiallyApproved, true);
    assert.equal(simulatedApproved.feeDisplay, "Rp0 (Gratis sesuai ketetapan)");
    assert.equal(simulatedApproved.completionTimeDisplay, "1 hari kerja");
  });

  it("mendukung pencarian dan filter kategori katalog standar pelayanan (AC-04)", () => {
    const services = getAllPublicServices();
    const categories = getServiceCategories();
    assert.equal(categories.length, 5);

    const byQuery = filterPublicServices(services, "SIBUJUR", "Semua");
    assert.equal(byQuery.length, 1);
    assert.equal(byQuery[0]?.id, "SP-12");

    const byCategory = filterPublicServices(services, "", "Surat & Dokumen");
    assert.ok(byCategory.length >= 4);
    assert.ok(byCategory.every((item) => item.category === "Surat & Dokumen"));
  });

  it("memvalidasi Maklumat Pelayanan (MP-01) dan 6 nilai PALAPI unik (BP-01)", () => {
    const commitment = getServiceCommitment();
    assert.equal(commitment.statements.length, 3);
    assert.equal(commitment.signatory.name, "Hidayah Emilda, S.Pd.SD, MA.");
    assert.equal(commitment.isOfficiallyApproved, false);

    const culture = getServiceCulture();
    assert.equal(culture.missions.length, 6);
    assert.equal(culture.motto, "Melayani dengan Hati, Mengabdi dengan Integritas.");
    assert.equal(culture.palapiValues.length, 6);

    const valueIds = new Set(culture.palapiValues.map((v) => v.id));
    assert.equal(valueIds.size, 6);
    assert.deepEqual(
      Array.from(valueIds),
      ["professional", "accountable", "clear", "fair", "caring", "innovative"],
    );
  });

  it("mengunci SAPAPA & SIKAP dalam keadaan nonaktif pada Phase 1-2 (AC-08)", () => {
    assert.equal(PUBLIC_SERVICE_FLAGS.sapapa, false);
    assert.equal(PUBLIC_SERVICE_FLAGS.sikap, false);

    const complaint = getComplaintServiceConfig();
    assert.equal(complaint.sapapaEnabled, false);
    assert.ok(
      complaint.channels.some(
        (ch) => ch.id === "sp4n-lapor" && ch.url === "https://www.lapor.go.id/",
      ),
    );
    assert.ok(
      complaint.channels.some(
        (ch) =>
          ch.id === "ombudsman-ri" &&
          ch.url === "https://ombudsman.go.id/pengaduan",
      ),
    );

    const survey = getSurveyConfig();
    assert.equal(survey.sikapEnabled, false);
    assert.equal(survey.publishedResults, null);
    assert.equal(survey.elements.length, 9);
  });

  it("mengembalikan null untuk ID standar tidak dikenal", () => {
    assert.equal(getPublicServiceById("SP-99"), null);
    assert.ok(getPublicServiceById("sp-02"));
  });
});

describe("IKM Calculation Engine — PermenPANRB 14/2017 (AC-13)", () => {
  it("menghitung tepat IKM simulasi 86.39 (Mutu B — Baik)", () => {
    const rows = Array.from({ length: 100 }, (_, idx) => ({
      scores: {
        U1: idx < 50 ? 4 : 3, // sum 350 -> 3.50
        U2: idx < 40 ? 4 : 3, // sum 340 -> 3.40
        U3: idx < 20 ? 4 : 3, // sum 320 -> 3.20
        U4: idx < 80 ? 4 : 3, // sum 380 -> 3.80
        U5: idx < 50 ? 4 : 3, // sum 350 -> 3.50
        U6: idx < 60 ? 4 : 3, // sum 360 -> 3.60
        U7: idx < 70 ? 4 : 3, // sum 370 -> 3.70
        U8: idx < 10 ? 4 : 3, // sum 310 -> 3.10
        U9: idx < 30 ? 4 : 3, // sum 330 -> 3.30
      },
    }));

    const result = calculateIkm(rows);
    assert.equal(result.ikm, 86.39);
    assert.equal(result.grade, "B");
    assert.equal(result.gradeLabel, "Baik");
  });

  it("menguji nilai batas kategori mutu A, B, C, D dan eksklusi null", () => {
    assert.equal(classifyIkmGrade(25.0).grade, "D");
    assert.equal(classifyIkmGrade(64.99).grade, "D");
    assert.equal(classifyIkmGrade(65.0).grade, "C");
    assert.equal(classifyIkmGrade(75.0).grade, "C");
    assert.equal(classifyIkmGrade(76.6).grade, "C");
    assert.equal(classifyIkmGrade(76.61).grade, "B");
    assert.equal(classifyIkmGrade(88.3).grade, "B");
    assert.equal(classifyIkmGrade(88.31).grade, "A");
    assert.equal(classifyIkmGrade(100.0).grade, "A");

    // Jika salah satu unsur kosong, IKM resmi tidak tersedia (null)
    const missingElement = calculateIkm([
      {
        scores: {
          U1: 4,
          U2: 4,
          U3: 4,
          U4: 4,
          U5: 4,
          U6: 4,
          U7: 4,
          U8: null,
          U9: 4,
        },
      },
    ]);
    assert.equal(missingElement.ikm, null);
    assert.equal(missingElement.grade, null);
    assert.equal(missingElement.elements.U8.validCount, 0);

    // Null pada sebagian responden dikecualikan tanpa menjadi 0
    const partialNull = calculateIkm([
      {
        scores: {
          U1: 4,
          U2: 4,
          U3: 4,
          U4: 4,
          U5: 4,
          U6: 4,
          U7: 4,
          U8: null,
          U9: 4,
        },
      },
      {
        scores: {
          U1: 4,
          U2: 4,
          U3: 4,
          U4: 4,
          U5: 4,
          U6: 4,
          U7: 4,
          U8: 4,
          U9: 4,
        },
      },
    ]);
    assert.equal(partialNull.ikm, 100);
    assert.equal(partialNull.grade, "A");
    assert.equal(partialNull.elements.U8.validCount, 1);
  });
});
