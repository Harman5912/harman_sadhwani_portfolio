import { MotionConfig } from 'motion/react';
import MinimalPortfolio from './components/MinimalPortfolio';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#000000] text-[#FFFFFF] font-sans selection:bg-white selection:text-black">
        {/* Continuous cover-to-Index collage montage + minimalist single-view portfolio */}
        <MinimalPortfolio />
      </div>
    </MotionConfig>
  );
}
