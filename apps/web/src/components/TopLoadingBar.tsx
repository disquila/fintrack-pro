import React from 'react';

export const TopLoadingBar: React.FC = () => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '5px',
        zIndex: 9999,
        backgroundColor: '#7e8772',
        overflow: 'hidden',
      }}>
      <div
        style={{
          width: '50%',
          height: '100%',
          backgroundColor: '#a7b298',
          animation: 'loading 2.5s infinite linear',
        }}
      />
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
};
