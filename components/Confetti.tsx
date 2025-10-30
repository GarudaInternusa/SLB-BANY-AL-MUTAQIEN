
import React from 'react';

const ConfettiPiece: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <div className="absolute" style={style}></div>
);

const Confetti: React.FC = () => {
  const confettiCount = 150;
  const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];

  const confetti = Array.from({ length: confettiCount }).map((_, index) => {
    const size = Math.random() * 10 + 5;
    const style: React.CSSProperties = {
      width: `${size}px`,
      height: `${size}px`,
      left: `${Math.random() * 100}%`,
      backgroundColor: colors[Math.floor(Math.random() * colors.length)],
      animation: `fall ${Math.random() * 4 + 3}s linear ${Math.random() * 5}s infinite`,
      transform: `rotate(${Math.random() * 360}deg)`,
      opacity: Math.random() + 0.5,
      top: '-20px',
      clipPath: `polygon(${Math.random() > 0.5 ? '50% 0%, 0% 100%, 100% 100%' : '0% 0%, 100% 0%, 100% 100%, 0% 100%'})`,
    };
    return <ConfettiPiece key={index} style={style} />;
  });

  return (
    <>
      <style>
        {`
          @keyframes fall {
            to {
              transform: translateY(110vh) rotate(720deg);
              opacity: 0;
            }
          }
        `}
      </style>
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-50">
        {confetti}
      </div>
    </>
  );
};

export default Confetti;
