export type IkmElementCode =
  | "U1"
  | "U2"
  | "U3"
  | "U4"
  | "U5"
  | "U6"
  | "U7"
  | "U8"
  | "U9";

export const IKM_ELEMENT_CODES: readonly IkmElementCode[] = [
  "U1",
  "U2",
  "U3",
  "U4",
  "U5",
  "U6",
  "U7",
  "U8",
  "U9",
] as const;

export type IkmGrade = "A" | "B" | "C" | "D";

export interface IkmSurveyResponseRow {
  scores: Partial<Record<IkmElementCode, number | null | undefined>>;
}

export interface IkmElementStat {
  code: IkmElementCode;
  validCount: number;
  sum: number;
  mean: number | null;
  convertedScore: number | null;
}

export interface IkmCalculationResult {
  rawIndex: number | null;
  ikm: number | null;
  grade: IkmGrade | null;
  gradeLabel: string | null;
  elements: Record<IkmElementCode, IkmElementStat>;
  methodVersion: string;
}

export function roundHalfUp(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function classifyIkmGrade(ikm: number): {
  grade: IkmGrade;
  label: string;
} {
  if (ikm < 65.0) {
    return { grade: "D", label: "Tidak baik" };
  }
  if (ikm < 76.61) {
    return { grade: "C", label: "Kurang baik" };
  }
  if (ikm < 88.31) {
    return { grade: "B", label: "Baik" };
  }
  return { grade: "A", label: "Sangat baik" };
}

/**
 * Menghitung IKM berdasarkan PermenPANRB 14/2017:
 * - Hanya menerima skor integer valid 1..4; null/undefined/di luar rentang dikecualikan tanpa menjadi 0.
 * - Menggunakan bobot penuh 1/9 per unsur.
 * - Jika ada unsur yang kosong (validCount === 0), IKM & mutu dikembalikan null (tidak menormalisasi 8 unsur menjadi 9).
 */
export function calculateIkm(
  responses: IkmSurveyResponseRow[],
  methodVersion = "PermenPANRB-14-2017-v1",
): IkmCalculationResult {
  const elements = {} as Record<IkmElementCode, IkmElementStat>;
  let hasEmptyElement = false;
  let sumOfMeans = 0;

  for (const code of IKM_ELEMENT_CODES) {
    let sum = 0;
    let validCount = 0;

    for (const row of responses) {
      const value = row.scores[code];
      if (
        typeof value === "number" &&
        Number.isInteger(value) &&
        value >= 1 &&
        value <= 4
      ) {
        sum += value;
        validCount += 1;
      }
    }

    if (validCount === 0) {
      hasEmptyElement = true;
      elements[code] = {
        code,
        validCount: 0,
        sum: 0,
        mean: null,
        convertedScore: null,
      };
    } else {
      const mean = sum / validCount;
      sumOfMeans += mean;
      elements[code] = {
        code,
        validCount,
        sum,
        mean,
        convertedScore: roundHalfUp(mean * 25, 2),
      };
    }
  }

  if (hasEmptyElement) {
    return {
      rawIndex: null,
      ikm: null,
      grade: null,
      gradeLabel: null,
      elements,
      methodVersion,
    };
  }

  const rawIndex = sumOfMeans / IKM_ELEMENT_CODES.length;
  const ikm = roundHalfUp(rawIndex * 25, 2);
  const { grade, label } = classifyIkmGrade(ikm);

  return {
    rawIndex,
    ikm,
    grade,
    gradeLabel: label,
    elements,
    methodVersion,
  };
}
