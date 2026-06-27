"use client";
import { useState, useEffect } from 'react';
import TerminalOverlay from './TerminalOverlay';

export default function Portfolio() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Allow pressing the Escape key to close the terminal automatically
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setTerminalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section 
      id="portfolio-start" 
      style={{ 
        minHeight: '200vh', 
        width: '100%',
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center', 
        paddingTop: '25vh',
        color: '#ffffff'
      }}
    >
      {/* Intelligent Header */}
      <div style={{ textAlign: 'center', maxWidth: '800px', marginBottom: '15vh' }}>
        <h2 style={{ fontSize: '4rem', fontWeight: '200', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          System Intelligence
        </h2>
        <div style={{ width: '1px', height: '100px', background: 'linear-gradient(to bottom, rgba(0, 68, 255, 0.8), transparent)', margin: '2rem auto' }} />
      </div>

      {/* Void Segments */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15vh', width: '90%', maxWidth: '1000px' }}>

        {/* Node 01: Security */}
        <div 
          onClick={() => setTerminalOpen(true)}
          style={{ 
            display: 'flex', 
            flexDirection: 'column',
            padding: '3rem', 
            background: 'rgba(2, 2, 5, 0.2)', 
            backdropFilter: 'blur(12px)', 
            borderTop: '1px solid rgba(0, 68, 255, 0.4)', 
            position: 'relative',
            cursor: 'pointer',
            transition: 'border-color 0.3s ease'
          }}
        >
          <h3 style={{ fontSize: '0.9rem', color: '#0044ff', letterSpacing: '0.4em', marginBottom: '1.5rem', fontWeight: 'bold' }}>
            NODE 01 // CLICK TO INITIALIZE TERMINAL
          </h3>
          <h4 style={{ fontSize: '3.5rem', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
            Security Architectures
          </h4>
          <p style={{ color: '#8892b0', lineHeight: '1.8', fontSize: '1.2rem', maxWidth: '700px' }}>
            Engineering zero-trust environments, executing rigorous threat modeling, and implementing 
            advanced cryptographic protocols to secure complex digital infrastructures against modern anomalies.
          </p>
        </div>

        {/* Node 02: Quantum Technologies */}
        <div 
          onClick={() => setTerminalOpen(true)}
          style={{ 
            display: 'flex', 
            flexDirection: 'column',
            padding: '3rem', 
            background: 'rgba(2, 2, 5, 0.2)', 
            backdropFilter: 'blur(12px)', 
            borderTop: '1px solid rgba(255, 0, 60, 0.4)', 
            position: 'relative',
            cursor: 'pointer'
          }}
        >
          <h3 style={{ fontSize: '0.9rem', color: '#ff003c', letterSpacing: '0.4em', marginBottom: '1.5rem', fontWeight: 'bold' }}>
            NODE 02 // CLICK TO INITIALIZE TERMINAL
          </h3>
          <h4 style={{ fontSize: '3.5rem', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
            Quantum Technologies
          </h4>
          <p style={{ color: '#8892b0', lineHeight: '1.8', fontSize: '1.2rem', maxWidth: '700px' }}>
            Testing lattice-based cryptographic boundaries, exploring qubit coherence models, and 
            researching next-generation computational frameworks that defy classical physics.
          </p>
        </div>

      </div>
      
      {/* Terminal Core Engine Portal Injection */}
      <TerminalOverlay isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />

      <div style={{ height: '40vh' }} />
    </section>
  );
}