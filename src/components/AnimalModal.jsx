import { useNavigate } from "react-router-dom";
import AnimalViewer3D from "./AnimalViewer3D";
import { useAR } from "../context/useAR";

export default function AnimalModal({ animal, onClose }) {
  const navigate = useNavigate();
  const { setSelectedAnimal } = useAR();

  const openAR = () => {
    setSelectedAnimal(animal);
    navigate("/ar");
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex flex-col">
      <div className="flex justify-between items-center p-6">
        <h2 className="text-2xl font-bold text-amber-400">{animal.name}</h2>
        <button onClick={onClose} className="bg-rose-500 px-4 py-2 rounded-xl">
          Close
        </button>
      </div>

      <div className="flex-1">
        <AnimalViewer3D model={animal.model} />
      </div>

      <div className="p-6">
        <button
          onClick={openAR}
          className="w-full bg-amber-500 text-black font-semibold py-4 rounded-2xl"
        >
          Open in A
        </button>
      </div>
    </div>
  );
}
