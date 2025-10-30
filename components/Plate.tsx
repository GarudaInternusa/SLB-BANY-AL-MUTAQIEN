import React from 'react';
import type { Food } from '../types';

interface PlateProps {
  foods: Food[];
  onDrop: (event: React.DragEvent<HTMLDivElement>) => void;
  onDragOver: (event: React.DragEvent<HTMLDivElement>) => void;
  gameStatus?: 'idle' | 'good' | 'tryAgain';
}

const Plate: React.FC<PlateProps> = ({ foods, onDrop, onDragOver, gameStatus }) => {
  const plateClasses = `
    relative w-72 h-72 md:w-96 md:h-96 bg-white rounded-full 
    shadow-2xl border-8 border-green-600 flex items-center justify-center 
    transition-all duration-300 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')]
    ${gameStatus === 'tryAgain' ? 'animate-shake' : ''}
  `;
  
  return (
    <div
      onDrop={onDrop}
      onDragOver={onDragOver}
      className={plateClasses}
      aria-label="Area Piring. Letakkan makanan di sini."
    >
      <div className="absolute w-[85%] h-[85%] bg-slate-100 rounded-full border-4 border-dashed border-gray-300 flex items-center justify-center">
         {foods.length === 0 && (
            <p className="z-10 text-gray-400 text-center font-semibold text-lg p-4">
                Tarik & Letakkan<br/> Makanan Sehat<br/> ke Piring!
            </p>
         )}
         <div className="z-10 grid grid-cols-3 gap-2 p-4 w-full h-full items-center justify-center">
            {foods.map((food) => (
              <div key={food.id} title={food.name} className="flex flex-col items-center justify-center p-1 bg-white/60 rounded-lg transform transition-transform duration-300 animate-pop-in">
                <span className="text-4xl md:text-5xl drop-shadow-sm">{food.emoji}</span>
                <span className={`text-xs md:text-sm font-bold ${food.points && food.points > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {food.points} Poin
                </span>
              </div>
            ))}
         </div>
      </div>
      <style>
        {`
          @keyframes pop-in {
            0% { transform: scale(0); opacity: 0; }
            60% { transform: scale(1.15); opacity: 1; }
            80% { transform: scale(0.95); }
            100% { transform: scale(1); opacity: 1; }
          }
          .animate-pop-in {
            animation: pop-in 0.5s ease-out forwards;
          }

          @keyframes shake {
            10%, 90% { transform: translateX(-2px); }
            20%, 80% { transform: translateX(4px); }
            30%, 50%, 70% { transform: translateX(-6px); }
            40%, 60% { transform: translateX(6px); }
          }
          .animate-shake {
            animation: shake 0.6s cubic-bezier(.36,.07,.19,.97) both;
          }
        `}
      </style>
    </div>
  );
};

export default Plate;
