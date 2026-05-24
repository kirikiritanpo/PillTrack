//服薬履歴の型定義

export type MedicationRecord = {
  id: number;

  medicineType:
  | "注射薬"
  | "飲み薬";

  Timing:
  | "食前"
  | "食後";

  createdAt: string;
};