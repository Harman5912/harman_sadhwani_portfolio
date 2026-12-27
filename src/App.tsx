import { MotionConfig } from 'motion/react';
import MarvelPreloader from './components/MarvelPreloader';
import MinimalPortfolio from './components/MinimalPortfolio';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#000000] text-[#FFFFFF] font-sans selection:bg-white selection:text-black">
        {/* Monochrome Marvel-style rapid photo-montage cover (pot1–pot15) */}
        <MarvelPreloader />

        {/* True radical minimalist single-view animated portfolio */}
        <MinimalPortfolio />
      </div>
    </MotionConfig>
  );
}
