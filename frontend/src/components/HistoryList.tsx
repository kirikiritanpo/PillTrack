import type { MedicationRecord } from "../types/medication";
import HistoryItem from "./HistoryItem";

type Props ={
  history: MedicationRecord[];
};

export default function HistoryList({history}: Props){
  return(
    <section className="mt-6">
      <h2 className="text-2xl font-bold mb-4">
        最近の履歴
      </h2>
      <ul className="flex flex-col gap-3 ">
        {history.map((record)=>(
          <HistoryItem 
            key={record.id}
            record={record} 
          />
        ))}
      </ul>
    </section>
  );
}
