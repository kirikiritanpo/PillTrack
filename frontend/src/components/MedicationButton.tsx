

type Props = {
  label: string;
  color: "bg-red-500" | "bg-green-500";
  // 関数の型定義
  onClick: ()=> void;
};

export default function MedicationButton({label,color,onClick,}: Props){
  return(

    <button 
      onClick={onClick}
      className={`h-[80px] rounded-xl font-blob text-xl shadow-md activate:translate-y-1 transition-all ${color} `}>
        {label}
    </button>
  );
}