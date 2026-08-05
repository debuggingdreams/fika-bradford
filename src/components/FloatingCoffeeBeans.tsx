import React from 'react';
import { motion } from 'motion/react';

export const FloatingCoffeeBeans: React.FC = () => {
  // Pre-calculated position & animation properties for 10 decorative beans
  const beans = [
    { left: '5%', duration: 18, delay: 0, size: 28, rotate: 25 },
    { left: '15%', duration: 22, delay: 3, size: 22, rotate: -40 },
    { left: '28%', duration: 25, delay: 7, size: 32, rotate: 60 },
    { left: '42%', duration: 19, delay: 1, size: 24, rotate: -15 },
    { left: '55%', duration: 24, delay: 5, size: 30, rotate: 45 },
    { left: '68%', duration: 21, delay: 8, size: 26, rotate: -50 },
    { left: '80%', duration: 26, delay: 2, size: 34, rotate: 30 },
    { left: '92%', duration: 20, delay: 6, size: 20, rotate: -70 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-20 select-none">
      {beans.map((bean, idx) => (
        <motion.div
          key={idx}
          className="absolute"
          style={{
            left: bean.left,
            bottom: '-50px',
            width: `${bean.size}px`,
            height: `${bean.size}px`,
          }}
          animate={{
            y: [0, -1200],
            rotate: [bean.rotate, bean.rotate + 360],
            opacity: [0, 0.7, 0.7, 0],
            x: [0, (idx % 2 === 0 ? 30 : -30), 0],
          }}
          transition={{
            duration: bean.duration,
            repeat: Infinity,
            delay: bean.delay,
            ease: 'linear',
          }}
        >
          {/* Detailed Roasted Coffee Bean SVG Icon */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-full h-full text-[#3A281A] stroke-current"
          >
            {/* Outer Bean Oval Silhouette */}
            <path
              d="M12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12C21 7.03 16.97 3 12 3Z"
              fill="#2B1D12"
              stroke="#1C130B"
              strokeWidth="1.2"
            />
            {/* Center S-Curve Crease Groove */}
            <path
              d="M12 4C14 7.5 9 10 12 12C15 14 10 17 12 20"
              stroke="#8C6547"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
