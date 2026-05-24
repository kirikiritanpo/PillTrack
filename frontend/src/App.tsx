import { useState } from "react";
import type { MedicationRecord } from "./types/medication";
import MedicationSection from "./components/MedicationSection";
import HistoryList from "./components/HistoryList";

function App(){
  // 服薬履歴を保存するステート
  const [history, setHistory] = useState<MedicationRecord[]>([]);

  // ボタンを押したときの処理
  const handleAddRecord = (
    medicineType:
    | "注射薬"
    | "飲み薬",
    Timing:
    | "食前"
    | "食後"
  ) => {
    // 新しい履歴データ
    const newRecord: MedicationRecord = {
      id: Date.now(),
      medicineType,
      Timing,
      createdAt: new Date().toLocaleTimeString("ja-JP", {hour: "2-digit", minute: "2-digit",}),
    }
    // 配列に追加
    setHistory((prev)=>[newRecord, ...prev,]);
  };

  return(
    <main className="min-h-screen bg-[#fcf9f8] p-4">
      <div className="max-w-[600px] mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-red-700">
          Vitality Assist
        </h1>
        <div className="flex flex-col gap-6">
          < MedicationSection
            title="注射薬" 
            color="bg-red-500" 
            onBeforeClick={()=>handleAddRecord("注射薬", "食前")}
            onAfterClick={()=>handleAddRecord("注射薬", "食後")}
            />
            <MedicationSection
            title="飲み薬"
            color="bg-green-500"
            onBeforeClick={()=>handleAddRecord("注射薬","食前")}
            onAfterClick={()=>handleAddRecord("飲み薬","食後")} 
            />
        </div>
        <HistoryList history={history}/>
      </div>
    </main>
  );
};

export default App;