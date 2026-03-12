import { useState } from "react";
import AnimalModal from "./AnimalModal";

export default function AnimalCard({ animal }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="bg-neutral-900 rounded-2xl p-6 cursor-pointer 
        hover:scale-105 transition-all duration-300 
        shadow-lg hover:shadow-amber-500/20 border border-neutral-800"
      >
        <h2 className="text-2xl font-semibold text-amber-400">{animal.name}</h2>
        <p className="text-neutral-400 mt-2 text-sm">
          Tap to explore in 3D & AR
        </p>
      </div>

      {open && <AnimalModal animal={animal} onClose={() => setOpen(false)} />}
    </>
  );
}
