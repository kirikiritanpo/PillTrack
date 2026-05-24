import type { MedicationRecord } from "../types/medication";

// Medication.tsから型を使う
type Props ={
  record: MedicationRecord;
}

export default function HistoryItem({ record}: Props){
  return(

    <li className="bg-white border rounded-xl p-4 flex justify-between items-center">
      <div>
        {/* 薬のタイプ */}
        <p className="font-bold text-lg">
          {record.medicineType}
        </p>
        {/* 食前か食後 */}
        <p className="text-gray-500">
          {record.Timing}
        </p>
        {/* 登録日時 */}
        <p className="font-bold">
          {record.createdAt}
        </p>
      </div>
    </li>
  );
}