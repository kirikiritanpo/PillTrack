import MedicationButton from "./MedicationButton";

type Props = {
  title: string;
  color: string;
  onBeforeClick: ()=> void;
  onAfterClick: () => void;
};

export default function MedicationSection({title,color,onBeforeClick,onAfterClick}:Props){
  return(
    <section className="bg-white rounded-2xl p-4 shadow-sm border">
      <h2 className="text-2xl font-bold mb-4">
        {title}
      </h2>
      <div className="grid grid-cols-2 gap-4">
        <MedicationButton label="食前" color={color} onClick={onBeforeClick} />
        <MedicationButton label="食後" color={color} onClick={onAfterClick} />
      </div>
    </section>
  );
}