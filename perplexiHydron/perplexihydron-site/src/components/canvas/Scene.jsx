"use client";
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import  Perplexihydron  from './Perplexihydron';

export default function Scene() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.1} color="#ffffff" />
        
        {/* The sharp red directional light accents */}
        <directionalLight position={[5, 5, 2]} intensity={5} color="#ff003c" />
        <directionalLight position={[-5, -5, -2]} intensity={3} color="#ff003c" />

        <Perplexihydron />

        {/* Thick blue glow */}
        <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={0.5} mipmapBlur intensity={2.5} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}