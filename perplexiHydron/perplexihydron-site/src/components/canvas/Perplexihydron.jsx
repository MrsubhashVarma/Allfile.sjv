"use client";
import { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron, Octahedron, Float, Sparkles, Points, PointMaterial } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Perplexihydron() {
  const groupRef = useRef();
  
  // Base Shape Refs
  const coreRef = useRef();
  const middleHullRef = useRef();
  const wireRef2 = useRef();
  
  const projectionRef = useRef();
  const projectionMatRef = useRef();

  // 3,000 Deep Void Data Particles (Restored to deep blue)
  const particles = useMemo(() => {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2;      
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2;  
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20; 
    }
    return positions;
  }, []);

  // GSAP Scroll Animation
  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#portfolio-start",
          start: "top bottom",
          end: "bottom center",
          scrub: 1, 
        }
      });

      tl.to(groupRef.current.rotation, { x: Math.PI * 4, y: Math.PI * 4, ease: "power2.inOut" }, 0);
      tl.to(groupRef.current.scale, { x: 0.01, y: 0.01, z: 0.01, ease: "power4.inOut" }, 0);

      tl.fromTo(projectionRef.current.scale, { x: 0.1, y: 0.1, z: 0.1 }, { x: 25, y: 25, z: 1, ease: "power2.out" }, 0);
      tl.fromTo(projectionRef.current.position, { z: -10 }, { z: 15, ease: "none" }, 0);
      tl.fromTo(projectionMatRef.current, { opacity: 0 }, { opacity: 0.6, duration: 0.1 }, 0);
      tl.to(projectionMatRef.current, { opacity: 0, duration: 0.1 }, 0.9);
    });
    return () => ctx.revert();
  }, []);

  // Cinematic Continuous Rotation
  useFrame((state, delta) => {
    if (coreRef.current) {
        coreRef.current.rotation.y += delta * 0.2;
        coreRef.current.rotation.z += delta * 0.1;
    }
    // Rotates the entire new middle glass hull
    if (middleHullRef.current) {
      middleHullRef.current.rotation.x -= delta * 0.15;
      middleHullRef.current.rotation.y += delta * 0.1;
    }
    if (wireRef2.current) {
      wireRef2.current.rotation.z += delta * 0.05;
      wireRef2.current.rotation.x += delta * 0.08;
    }
    if (projectionRef.current) projectionRef.current.rotation.z -= delta * 0.1;
  });

  return (
    <>
      <Points ref={projectionRef} positions={particles} stride={3} frustumCulled={false}>
        <PointMaterial ref={projectionMatRef} transparent color="#0088ff" size={0.08} sizeAttenuation={true} depthWrite={false} opacity={0} />
      </Points>

      <group ref={groupRef}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
          
          {/* LAYER 1: The Original Blue Core */}
          <Icosahedron ref={coreRef} args={[1.2, 1]}>
            <meshPhysicalMaterial color="#0022ff" emissive="#0044ff" emissiveIntensity={2} roughness={0.2} metalness={0.8} />
          </Icosahedron>

          {/* LAYER 2: The Polished Glassy Maroon Hull */}
          <group ref={middleHullRef}>
            {/* The Solid (but faint) Glass Surface */}
            <Icosahedron args={[1.8, 2]}>
              <meshPhysicalMaterial 
                color="#220005" // Very dark maroon tint
                transmission={0.9} // Glass-like refraction
                thickness={0.5}
                roughness={0.1}
                clearcoat={1} // Adds a sharp, glossy reflection
                transparent={true}
              />
            </Icosahedron>
            {/* The Thickened Red Wireframe Lines */}
            <Icosahedron args={[1.8, 2]}>
              <meshBasicMaterial 
                color="#ff003c" 
                wireframe={true} 
                transparent={true} 
                opacity={0.5} // Increased opacity so the lines "more appear"
              />
            </Icosahedron>
          </group>

          {/* LAYER 3: The Outer Red Sharp Perimeter */}
          <Octahedron ref={wireRef2} args={[2.5, 0]}>
            <meshPhysicalMaterial color="#ff003c" emissive="#ff003c" emissiveIntensity={0.8} wireframe={true} transparent={true} opacity={0.2} />
          </Octahedron>

          <Sparkles count={150} scale={8} size={2} speed={0.4} opacity={0.2} color="#0088ff" />
        </Float>
      </group>
    </>
  );
}