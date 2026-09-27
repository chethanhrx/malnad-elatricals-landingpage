"use client";

import React, { useMemo, useState, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, ContactShadows, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/* ============================================================
   DEVICE PROFILE
   ============================================================ */
function useDeviceProfile() {
  const [profile, setProfile] = useState({ isMobile: false, dpr: 1 });
  useEffect(() => {
    const isMobile = window.innerWidth < 820;
    setProfile({ isMobile, dpr: Math.min(window.devicePixelRatio || 1, 1.5) }); // Capped at 1.5 to prevent WebGL context loss
  }, []);
  return profile;
}

/* ============================================================
   CINEMATIC MATERIALS
   ============================================================ */
function useMaterials() {
  return useMemo(() => ({
    // Hyper-realistic Solar (Monocrystalline Dark Glass)
    solarCell: new THREE.MeshPhysicalMaterial({
      color: "#03060c", roughness: 0.02, metalness: 0.8, clearcoat: 1.0, clearcoatRoughness: 0.01, iridescence: 0.4, iridescenceIOR: 1.4
    }),
    solarGridLine: new THREE.MeshBasicMaterial({ color: "#d6d9df" }),
    solarAluminum: new THREE.MeshPhysicalMaterial({ 
      color: "#d6d9df", roughness: 0.25, metalness: 0.9, clearcoat: 0.1
    }),
    
    // Industrial Plumbing & Borewell
    pipeWhitePVC: new THREE.MeshPhysicalMaterial({ 
      color: "#f2f7f9", roughness: 0.15, metalness: 0.1, clearcoat: 0.5
    }),
    pipeBlackHDPE: new THREE.MeshPhysicalMaterial({ 
      color: "#181a1b", roughness: 0.3, metalness: 0.2, clearcoat: 0.1
    }),
    metalCastIron: new THREE.MeshStandardMaterial({ 
      color: "#1b3a54", roughness: 0.7, metalness: 0.8 // Iconic dark blue industrial pump color
    }),
    valveRed: new THREE.MeshPhysicalMaterial({ 
      color: "#e62b1e", roughness: 0.2, metalness: 0.4, clearcoat: 0.8
    }),
    brassFitting: new THREE.MeshPhysicalMaterial({ 
      color: "#cca752", roughness: 0.15, metalness: 1.0, clearcoat: 0.2
    }),

    // Electrical Enclosure
    enclosureSteel: new THREE.MeshPhysicalMaterial({ 
      color: "#a4b0b5", roughness: 0.3, metalness: 0.8, clearcoat: 0.2
    }),
    displayGlass: new THREE.MeshPhysicalMaterial({ 
      color: "#050505", roughness: 0.0, metalness: 0.8, clearcoat: 1.0 
    }),
    ledOff: new THREE.MeshBasicMaterial({ color: "#002200" }),
    ledOn: new THREE.MeshBasicMaterial({ color: "#00ff44" }),
    
    // Natural Environment
    concrete: new THREE.MeshStandardMaterial({ 
      color: "#8c8a82", roughness: 0.95, metalness: 0.0 
    }),
    groundSoil: new THREE.MeshStandardMaterial({ 
      color: "#4a3224", roughness: 1.0, metalness: 0.0 
    }),
    water: new THREE.MeshPhysicalMaterial({ 
      color: "#cceeff", transmission: 0.9, roughness: 0.05, ior: 1.33, transparent: true, opacity: 0, emissive: "#22aaff", emissiveIntensity: 0.2
    }),
  }), []);
}

/* ============================================================
   DETAILED COMPONENTS & ORGANIC SCATTERING
   ============================================================ */

const InstantLawn = ({ mats }: { mats: any }) => {
  // Use an instant procedural scatter to maintain detail without texture generation (80 instances is zero latency)
  const elements = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 80; i++) {
      const x = (Math.random() - 0.5) * 16;
      const z = (Math.random() - 0.5) * 16;
      const s = Math.random() * 0.12 + 0.02; 
      const ry = Math.random() * Math.PI;
      const rx = Math.random() * Math.PI;
      arr.push(
        <mesh key={`rock_${i}`} position={[x, s/2.5, z]} rotation={[rx, ry, 0]} material={mats.concrete} castShadow receiveShadow>
          <dodecahedronGeometry args={[s, 0]} />
        </mesh>
      );
    }
    return arr;
  }, [mats]);

  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[100, 100]} />
        {/* 100,000X faster instant-load material, bypassing CPU canvas texture generation */}
        <meshStandardMaterial color="#1b4520" roughness={1.0} metalness={0.0} />
      </mesh>
      
      {/* Dirt Patch under Solar Arrays */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} material={mats.groundSoil} position={[-3.5, 0.01, -2.5]}>
        <circleGeometry args={[5, 32]} />
      </mesh>

      {/* Dirt Patch under Borewell */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} material={mats.groundSoil} position={[3.5, 0.01, 1]}>
        <circleGeometry args={[4, 32]} />
      </mesh>

      {elements}
    </group>
  );
};

const DetailedSolarPanel = ({ position, mats }: any) => {
  // Generate a grid of lines to simulate solar cells
  const lines = [];
  const rows = 12;
  const cols = 6;
  const w = 1.0;
  const h = 2.0;
  // Make grid lines extremely subtle so they don't look like stripes
  for (let i = 1; i < cols; i++) {
    lines.push(<mesh key={`v${i}`} position={[-w/2 + (w/cols)*i, 0.023, 0]} material={mats.solarGridLine}><boxGeometry args={[0.002, 0.001, h]} /></mesh>);
  }
  for (let i = 1; i < rows; i++) {
    lines.push(<mesh key={`h${i}`} position={[0, 0.023, -h/2 + (h/rows)*i]} material={mats.solarGridLine}><boxGeometry args={[w, 0.001, 0.002]} /></mesh>);
  }

  return (
    <group position={position}>
      <RoundedBox args={[1.04, 0.04, 2.04]} radius={0.01} material={mats.solarAluminum} castShadow receiveShadow />
      <mesh position={[0, 0.021, 0]} material={mats.solarCell} receiveShadow>
        <boxGeometry args={[1.0, 0.005, 2.0]} />
      </mesh>
      {lines}
    </group>
  );
};

const CinematicSolarArray = ({ mats, position, rotation }: { mats: any; position: [number, number, number]; rotation: [number, number, number] }) => (
  <group position={position} rotation={rotation}>
    {/* Foundations */}
    {[[-1.2, 1], [1.2, 1], [-1.2, -1], [1.2, -1]].map((pos, i) => (
      <RoundedBox key={i} args={[0.3, 0.3, 0.3]} radius={0.02} position={[pos[0], 0.15, pos[1]]} material={mats.concrete} receiveShadow />
    ))}

    {/* Supports */}
    <RoundedBox args={[0.06, 1.2, 0.06]} radius={0.01} position={[-1.2, 0.7, 1]} material={mats.solarAluminum} castShadow receiveShadow />
    <RoundedBox args={[0.06, 1.2, 0.06]} radius={0.01} position={[1.2, 0.7, 1]} material={mats.solarAluminum} castShadow receiveShadow />
    <RoundedBox args={[0.06, 2.4, 0.06]} radius={0.01} position={[-1.2, 1.3, -1]} material={mats.solarAluminum} castShadow receiveShadow />
    <RoundedBox args={[0.06, 2.4, 0.06]} radius={0.01} position={[1.2, 1.3, -1]} material={mats.solarAluminum} castShadow receiveShadow />

    {/* Rails & Panels */}
    <group position={[0, 1.8, 0]} rotation={[0.4, 0, 0]}>
      <RoundedBox args={[3.4, 0.06, 0.06]} radius={0.01} position={[0, -0.05, 0.8]} material={mats.solarAluminum} castShadow receiveShadow />
      <RoundedBox args={[3.4, 0.06, 0.06]} radius={0.01} position={[0, -0.05, -0.8]} material={mats.solarAluminum} castShadow receiveShadow />
      
      {[-1.05, 0, 1.05].map((x, i) => (
        <group key={i}>
          <DetailedSolarPanel position={[x, 0.02, 1.02]} mats={mats} />
          <DetailedSolarPanel position={[x, 0.02, -1.02]} mats={mats} />
        </group>
      ))}
    </group>
  </group>
);

const CinematicBorewell = ({ mats, waterRef, poolRef, motorGlowRef }: any) => {
  // Perfect physical parabolic curve for water jet
  const waterCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.0, 1.45, 0),
    new THREE.Vector3(1.4, 1.43, 0),
    new THREE.Vector3(1.8, 1.35, 0),
    new THREE.Vector3(2.2, 1.15, 0),
    new THREE.Vector3(2.5, 0.85, 0),
    new THREE.Vector3(2.7, 0.45, 0),
    new THREE.Vector3(2.8, 0.05, 0)
  ]), []);

  return (
    <group position={[3.5, 0, 1]}>
    {/* Base */}
    <RoundedBox args={[2.4, 0.15, 2.4]} radius={0.02} position={[0, 0.075, 0]} material={mats.concrete} receiveShadow />
    
    {/* Casing & Base Plate */}
    <mesh position={[0, 0.4, 0]} material={mats.pipeWhitePVC} castShadow receiveShadow><cylinderGeometry args={[0.12, 0.12, 0.65, 32]} /></mesh>
    <mesh position={[0, 0.73, 0]} material={mats.metalCastIron} castShadow receiveShadow><cylinderGeometry args={[0.16, 0.16, 0.05, 32]} /></mesh>
    
    {/* Plumbing */}
    <mesh position={[0, 1.1, 0]} material={mats.pipeBlackHDPE} castShadow receiveShadow><cylinderGeometry args={[0.05, 0.05, 0.7, 32]} /></mesh>
    <mesh position={[0, 1.45, 0]} material={mats.metalCastIron} castShadow receiveShadow><sphereGeometry args={[0.065, 32, 32]} /></mesh>
    <mesh position={[0.5, 1.45, 0]} rotation={[0, 0, Math.PI/2]} material={mats.pipeBlackHDPE} castShadow receiveShadow><cylinderGeometry args={[0.05, 0.05, 1.0, 32]} /></mesh>
    
    {/* Valve */}
    <group position={[0.4, 1.45, 0]}>
      <RoundedBox args={[0.12, 0.12, 0.12]} radius={0.01} material={mats.brassFitting} castShadow receiveShadow />
      <mesh position={[0, 0.15, 0]} material={mats.valveRed} castShadow receiveShadow><cylinderGeometry args={[0.07, 0.07, 0.02, 32]} /></mesh>
    </group>

    {/* Water Stream (Flying in a perfect parabolic arc) */}
    <group ref={waterRef}>
      <mesh material={mats.water} castShadow>
        <tubeGeometry args={[waterCurve, 32, 0.035, 12, false]} />
      </mesh>
      {/* Inner core to make the stream look more solid and realistic */}
      <mesh material={mats.water}>
        <tubeGeometry args={[waterCurve, 32, 0.02, 12, false]} />
      </mesh>
    </group>

    {/* Ground Water Flow (Puddle instead of a tank) */}
    <mesh position={[2.9, 0.02, 0]} rotation={[-Math.PI/2, 0, 0]} material={mats.water} ref={poolRef} receiveShadow>
      <circleGeometry args={[1.5, 32]} />
    </mesh>

    {/* Control Panel */}
    <group position={[-1.5, 0, -0.5]}>
      <RoundedBox args={[0.05, 1.6, 0.05]} radius={0.01} position={[0, 0.8, 0]} material={mats.solarAluminum} castShadow receiveShadow />
      <RoundedBox args={[0.6, 0.8, 0.2]} radius={0.02} position={[0, 1.2, 0.1]} material={mats.enclosureSteel} castShadow receiveShadow />
      <mesh position={[0, 1.4, 0.21]} material={mats.displayGlass}><boxGeometry args={[0.3, 0.15, 0.02]} /></mesh>
      <mesh position={[0, 1.05, 0.21]} ref={motorGlowRef} material={mats.ledOff}><sphereGeometry args={[0.02, 16, 16]} /></mesh>
    </group>
  </group>
  );
};

/* ============================================================
   CINEMATIC RIG (CONSTANT CAMERA + LIGHTING LOOP)
   ============================================================ */
const CinematicRig = ({ mats }: { mats: any }) => {
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const sunMeshRef = useRef<THREE.Mesh>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const waterRef = useRef<THREE.Mesh>(null);
  const poolRef = useRef<THREE.Mesh>(null);
  const motorGlowRef = useRef<THREE.Mesh>(null);
  
  const sunSpriteRef = useRef<THREE.Sprite>(null);
  const sunGlowMatRef = useRef<THREE.SpriteMaterial>(null);

  // Instantly generated atmospheric background glow (0ms latency, pure mathematical gradient)
  const sunGlowTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 128; // Tiny memory footprint for instant generation
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0.0, "rgba(255, 200, 50, 1.0)"); // Deep gold core
    grad.addColorStop(0.4, "rgba(255, 100, 0, 0.4)");  // Orange atmosphere
    grad.addColorStop(1.0, "rgba(255, 0, 0, 0.0)");    // Fades into space
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(canvas);
  }, []);

  // Colors for dynamic day/night sky and sun cycle
  const skyColorNight = useMemo(() => new THREE.Color("#0a0f14"), []);
  const skyColorDay = useMemo(() => new THREE.Color("#4ab0e5"), []); // Photorealistic daylight blue
  const tempSkyColor = useMemo(() => new THREE.Color(), []);
  
  const sunColorDawn = useMemo(() => new THREE.Color("#ff4400"), []); // Deep cinematic sunrise orange
  const sunColorDay = useMemo(() => new THREE.Color("#ffea99"), []); // Bright warm daylight yellow

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const cycle = time % 16; 
    
    // Sunrise cinematic logic
    let sunIntensity = 0;
    let sunY = -4;
    let sunX = -5; // Move directly into camera background
    let sunZ = -25;
    let ambientIntensity = 0.05; // Pitch black at night so grass doesn't glow
    let systemOn = false;

    if (cycle < 4) {
      sunIntensity = 0; sunY = -4; ambientIntensity = 0.05; systemOn = false;
    } else if (cycle >= 4 && cycle < 8) {
      const p = (cycle - 4) / 4;
      sunIntensity = p * 3.5; 
      sunY = -4 + p * 15;
      sunX = -12 + p * 4;
      ambientIntensity = 0.05 + p * 2.45; // Smooth scale up to a bright 2.5 daylight ambient
      systemOn = false;
    } else if (cycle >= 8 && cycle < 12) {
      sunIntensity = 3.5; sunY = 11; sunX = -8; ambientIntensity = 2.5; systemOn = true;
    } else if (cycle >= 12) {
      const p = (16 - cycle) / 4;
      sunIntensity = p * 3.5;
      sunY = -4 + p * 15;
      sunX = -12 + p * 4;
      ambientIntensity = 0.05 + p * 2.45;
      systemOn = false;
    }

    if (sunLightRef.current && ambientRef.current) {
      sunLightRef.current.intensity = sunIntensity;
      sunLightRef.current.position.set(sunX, sunY, sunZ);
      ambientRef.current.intensity = ambientIntensity;
      
      // 0. Flawless True Day/Night Sky & Fog interpolation
      const dayRatio = sunIntensity / 3.5;
      tempSkyColor.copy(skyColorNight).lerp(skyColorDay, dayRatio);
      state.scene.background = tempSkyColor;
      if (state.scene.fog) {
        (state.scene.fog as THREE.Fog).color.copy(tempSkyColor);
      }
      
      // Also manually override environment intensity globally to prevent glowing at night
      if ((state.scene as any).environmentIntensity !== undefined) {
        (state.scene as any).environmentIntensity = 0.05 + dayRatio * 0.8;
      }

      // 1. Update the solid physical sun
      if (sunMeshRef.current) {
        sunMeshRef.current.position.copy(sunLightRef.current.position);
        (sunMeshRef.current.material as THREE.MeshBasicMaterial).color.copy(sunColorDawn).lerp(sunColorDay, dayRatio);
      }

      // 2. Update the background optical glow
      if (sunSpriteRef.current) {
        sunSpriteRef.current.position.copy(sunLightRef.current.position);
        const scale = 5.0 + (sunIntensity / 3.5) * 7.0; // Max scale 12
        sunSpriteRef.current.scale.set(scale, scale, scale);
      }
      if (sunGlowMatRef.current) {
        sunGlowMatRef.current.opacity = 0.2 + (sunIntensity / 3.5) * 0.4; // Max opacity 0.6
      }
    }

    // Material State Animations
    if (motorGlowRef.current) motorGlowRef.current.material = systemOn ? mats.ledOn : mats.ledOff;
    
    if (waterRef.current && poolRef.current) {
      // Scale the stream to simulate rushing water turning on/off
      waterRef.current.scale.setScalar(systemOn ? 1.0 : 0.001);
      
      const pMat = poolRef.current.material as THREE.MeshPhysicalMaterial;
      pMat.opacity = THREE.MathUtils.lerp(pMat.opacity, systemOn ? 0.95 : 0, systemOn ? 0.05 : 0.05);
      
      // Animate the puddle spreading on the ground
      if (systemOn) {
        poolRef.current.scale.x = THREE.MathUtils.lerp(poolRef.current.scale.x, 1.0, 0.01);
        poolRef.current.scale.y = THREE.MathUtils.lerp(poolRef.current.scale.y, 1.0, 0.01);
      } else {
        poolRef.current.scale.x = THREE.MathUtils.lerp(poolRef.current.scale.x, 0.001, 0.05);
        poolRef.current.scale.y = THREE.MathUtils.lerp(poolRef.current.scale.y, 0.001, 0.05);
      }
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.02} color="#4a6582" />
      <directionalLight 
        ref={sunLightRef} castShadow position={[20, -2, -15]} intensity={0} color="#ff9e42"
        shadow-mapSize={[1024, 1024]} shadow-bias={-0.001} shadow-normalBias={0.02}
      >
        <orthographicCamera attach="shadow-camera" args={[-20, 20, 20, -20, 0.1, 100]} />
      </directionalLight>

      {/* 1. The Perfect Solid Physical Sun Disk */}
      <mesh ref={sunMeshRef}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshBasicMaterial color="#ffcc00" />
      </mesh>

      {/* 2. True Atmospheric Optical Glow (Restored flawless Sprite) */}
      {sunGlowTexture && (
        <sprite ref={sunSpriteRef}>
          <spriteMaterial 
            ref={sunGlowMatRef} 
            map={sunGlowTexture} 
            blending={THREE.AdditiveBlending} 
            depthTest={true} 
            depthWrite={false} 
            transparent 
          />
        </sprite>
      )}

      <CinematicBorewell mats={mats} waterRef={waterRef} poolRef={poolRef} motorGlowRef={motorGlowRef} />
    </>
  );
};

/* ============================================================
   MAIN EXPORT (CONSTANT CAMERA, CINEMATIC LOOK)
   ============================================================ */
const CameraRig = () => {
  const { camera, size } = useThree();
  
  useEffect(() => {
    // If the screen is taller than it is wide (mobile/portrait), we pull the camera 
    // further back and higher up to perfectly frame the wide solar arrays.
    const isPortrait = size.width < size.height;
    
    if (isPortrait) {
      // Closer and slightly higher for mobile so the engineering models look massive and imposing
      camera.position.set(9, 5.5, 13.5); 
      // Look slightly UP, which visually pushes the 3D models DOWN into the lower half of the screen!
      // This creates perfect balance with the text now living at the top of the screen.
      camera.lookAt(0, 2.5, 0); 
    } else {
      // Standard cinematic desktop view
      camera.position.set(8, 4, 12);
      // Focus perfectly on the center of the engineering models
      camera.lookAt(0, 1, 0); 
    }
    
    camera.updateProjectionMatrix();
  }, [size, camera]);
  
  return null;
};

export default function HeroScene() {
  const mats = useMaterials();
  const { dpr, isMobile } = useDeviceProfile();

  return (
    <Canvas 
      shadows 
      dpr={dpr} 
      gl={{ 
        antialias: true, 
        toneMapping: THREE.ACESFilmicToneMapping, 
        toneMappingExposure: 1.2 
      }}
    >
      <CameraRig />
      
      {/* Initial background colors (overwritten by CinematicRig dynamically) */}
      <color attach="background" args={["#0a0f14"]} />
      <fog attach="fog" args={["#0a0f14", 15, 60]} />
      
      {/* Ground */}
      <InstantLawn mats={mats} />

      <CinematicSolarArray mats={mats} position={[-2, 0, -1]} rotation={[0, 0.5, 0]} />
      <CinematicSolarArray mats={mats} position={[-4.5, 0, -4]} rotation={[0, 0.5, 0]} />

      <CinematicRig mats={mats} />

      {/* Realistic contact shadows to ground objects */}
      {!isMobile && (
        <ContactShadows position={[0, 0.01, 0]} opacity={0.8} scale={30} blur={2.0} far={4} color="#000000" />
      )}
      
      {/* Environment map for glass reflections. Intensity dynamically overridden by CinematicRig */}
      <Environment preset="forest" environmentIntensity={0.15} />
    </Canvas>
  );
}