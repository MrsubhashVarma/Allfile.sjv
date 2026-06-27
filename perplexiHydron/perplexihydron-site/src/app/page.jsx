import Scene from '../components/canvas/Scene';
import HeroUI from '../components/dom/HeroUI';
import Portfolio from '../components/dom/Portfolio';

export default function Home() {
  return (
    <main style={{ position: 'relative', width: '100%', minHeight: '200vh' }}>
      
      {/* 1. The 3D Render Machine (Background Layer) */}
      <Scene />

      {/* 2. The HTML/React Content (Foreground Layer) */}
      <div style={{ position: 'relative', zIndex: 10, width: '100%' }}>
        <HeroUI />
        <Portfolio />
      </div>
      
    </main>
  );
}