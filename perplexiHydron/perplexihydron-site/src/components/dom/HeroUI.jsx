"use client";

export default function HeroUI() {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      /* FIX: Changed from 'center' to 'flex-start' to push text to the top */
      justifyContent: 'flex-start', 
      /* FIX: Pushes it exactly 20% down from the top of the screen */
      paddingTop: '20vh', 
      alignItems: 'center',
      pointerEvents: 'none', 
      zIndex: 10,
      color: '#ffffff',
      textAlign: 'center',
      /* FIX: Added a subtle dark gradient at the top so the text always pops */
      background: 'linear-gradient(to bottom, rgba(2,2,5,0.9) 0%, rgba(2,2,5,0) 40%)' 
    }}>
      <h1 style={{
        fontFamily: "'Mouzambik', 'Cinzel', serif", 
        fontSize: 'clamp(3.5rem, 11vw, 10rem)', 
        fontWeight: 'normal',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        textShadow: '0 0 30px rgba(0, 68, 255, 0.8), 0 0 60px rgba(0, 68, 255, 0.4)',
        margin: '0',
        lineHeight: '1.1'
      }}>
        ORION SPECTRAL
      </h1>
      
      <p style={{
        fontFamily: 'monospace',
        /* Increased to 12vw target width and 11rem maximum size */
        fontSize: 'clamp(3.5rem, 11vw, 10rem)',
        letterSpacing: '0.4em',
        color: '#8892b0',
        marginTop: '2rem',
        textTransform: 'uppercase'
      }}>
        THE INFINITY
      </p>
    </div>
  );
}