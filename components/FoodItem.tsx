
import React from 'react';
import type { Food } from '../types';

interface FoodItemProps {
  food: Food;
}

const FoodItem: React.FC<FoodItemProps> = ({ food }) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('foodId', food.id.toString());
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="flex flex-col items-center justify-center p-4 m-2 bg-white rounded-2xl shadow-lg cursor-grab active:cursor-grabbing transform hover:scale-110 transition-transform duration-200 border-4 border-transparent hover:border-yellow-300"
      title={food.name}
    >
      <span className="text-5xl sm:text-6xl drop-shadow-md">{food.emoji}</span>
      <span className="mt-2 text-sm font-bold text-gray-700 hidden sm:block">{food.name}</span>
    </div>
  );
};

export default FoodItem;
