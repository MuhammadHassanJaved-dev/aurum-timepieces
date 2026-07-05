"use client";
import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function SkeletonWatch() {
  const g  = useRef<THREE.Group>(null);
  const hr = useRef<THREE.Group>(null);
  const mn = useRef<THREE.Group>(null);
  const tb = useRef<THREE.Group>(null);

  const silver = useMemo(()=>new THREE.MeshStandardMaterial({color:"#d0d0d0",metalness:.99,roughness:.05,envMapIntensity:3}),[]);
  const gold   = useMemo(()=>new THREE.MeshStandardMaterial({color:"#c9a84c",metalness:1,roughness:.12,envMapIntensity:2.8}),[]);
  const dark   = useMemo(()=>new THREE.MeshStandardMaterial({color:"#111",metalness:.3,roughness:.7}),[]);
  const ruby   = useMemo(()=>new THREE.MeshStandardMaterial({color:"#cc0020",metalness:.1,roughness:.1,transparent:true,opacity:.9}),[]);
  const strap  = useMemo(()=>new THREE.MeshStandardMaterial({color:"#0a0a0a",metalness:.5,roughness:.4}),[]);

  useFrame((s) => {
    if (!g.current) return;
    const t = s.clock.getElapsedTime();
    // Slow majestic rotation — different feel from hero
    g.current.rotation.y = t * 0.15;
    g.current.rotation.x = Math.sin(t * 0.12) * 0.12;
    g.current.rotation.z = Math.sin(t * 0.08) * 0.04;

    const now = new Date();
    const sec = now.getSeconds() + now.getMilliseconds()/1000;
    const min = now.getMinutes() + sec/60;
    const hr_ = (now.getHours()%12) + min/60;
    if(mn.current) mn.current.rotation.z = -(min/60)*Math.PI*2;
    if(hr.current) hr.current.rotation.z = -(hr_/12)*Math.PI*2;
    // Tourbillon spins continuously
    if(tb.current) tb.current.rotation.z = t * 2;
  });

  // Square case corners
  const corner = (x:number, z:number) => (
    <mesh key={`${x}${z}`} position={[x,0,z]}>
      <boxGeometry args={[.22,.38,.22]}/>
      <primitive object={silver} attach="material"/>
    </mesh>
  );

  return (
    <group ref={g} scale={.9}>
      {/* Square case — 4 sides */}
      <mesh position={[0,0,1.22]}><boxGeometry args={[2.44,.36,.08]}/><primitive object={silver} attach="material"/></mesh>
      <mesh position={[0,0,-1.22]}><boxGeometry args={[2.44,.36,.08]}/><primitive object={silver} attach="material"/></mesh>
      <mesh position={[1.22,0,0]}><boxGeometry args={[.08,.36,2.44]}/><primitive object={silver} attach="material"/></mesh>
      <mesh position={[-1.22,0,0]}><boxGeometry args={[.08,.36,2.44]}/><primitive object={silver} attach="material"/></mesh>
      {/* Corners */}
      {[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]].map(([x,z])=>corner(x,z))}

      {/* Open skeleton dial area */}
      <mesh position={[0,.16,0]} rotation={[Math.PI/2,0,0]}>
        <ringGeometry args={[.3,1.1,64]}/><primitive object={dark} attach="material"/>
      </mesh>

      {/* Bridges — horizontal */}
      <mesh position={[0,.18,0]} rotation={[Math.PI/2,0,0]}>
        <boxGeometry args={[2.2,.04,.08]}/><primitive object={silver} attach="material"/>
      </mesh>
      <mesh position={[0,.18,0]} rotation={[Math.PI/2,Math.PI/2,0]}>
        <boxGeometry args={[2.2,.04,.08]}/><primitive object={silver} attach="material"/>
      </mesh>
      {/* Diagonal bridges */}
      <mesh position={[0,.19,0]} rotation={[Math.PI/2,Math.PI/4,0]}>
        <boxGeometry args={[2.8,.03,.06]}/><primitive object={gold} attach="material"/>
      </mesh>
      <mesh position={[0,.19,0]} rotation={[Math.PI/2,-Math.PI/4,0]}>
        <boxGeometry args={[2.8,.03,.06]}/><primitive object={gold} attach="material"/>
      </mesh>

      {/* Hour hand — skeleton */}
      <group ref={hr} position={[0,.22,0]} rotation={[Math.PI/2,0,0]}>
        <mesh position={[0,.3,0]}><boxGeometry args={[.05,.6,.01]}/><primitive object={gold} attach="material"/></mesh>
        <mesh position={[0,.3,0]}><boxGeometry args={[.02,.5,.015]}/><primitive object={dark} attach="material"/></mesh>
      </group>

      {/* Minute hand — longer */}
      <group ref={mn} position={[0,.225,0]} rotation={[Math.PI/2,0,0]}>
        <mesh position={[0,.42,0]}><boxGeometry args={[.035,.84,.01]}/><primitive object={silver} attach="material"/></mesh>
        <mesh position={[0,.42,0]}><boxGeometry args={[.012,.72,.015]}/><primitive object={dark} attach="material"/></mesh>
      </group>

      {/* Center jewel */}
      <mesh position={[0,.235,0]}><cylinderGeometry args={[.075,.075,.025,32]}/><primitive object={gold} attach="material"/></mesh>
      <mesh position={[0,.248,0]}><cylinderGeometry args={[.04,.04,.018,32]}/><primitive object={ruby} attach="material"/></mesh>

      {/* Tourbillon cage at 6 o'clock */}
      <group ref={tb} position={[0,.21,.65]}>
        <mesh><torusGeometry args={[.19,.025,12,48]}/><primitive object={gold} attach="material"/></mesh>
        <mesh><torusGeometry args={[.13,.015,12,48]}/><primitive object={silver} attach="material"/></mesh>
        {Array.from({length:6},(_,i)=>{
          const a=(i/6)*Math.PI*2;
          return <mesh key={i} position={[Math.sin(a)*.13,0,Math.cos(a)*.13]}>
            <cylinderGeometry args={[.015,.015,.03,8]}/><primitive object={gold} attach="material"/>
          </mesh>;
        })}
        <mesh position={[0,0,0]}><cylinderGeometry args={[.03,.03,.015,12]}/><primitive object={ruby} attach="material"/></mesh>
      </group>

      {/* Crown — side */}
      <mesh position={[1.26,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.09,.11,.28,20]}/><primitive object={silver} attach="material"/></mesh>

      {/* Metal bracelet */}
      {[-1.6,-1.2,1.2,1.6].map((z,i)=>(
        <mesh key={i} position={[0,-.02,z]}>
          <boxGeometry args={[.9,.2,.38]}/><primitive object={i<2?strap:strap} attach="material"/>
        </mesh>
      ))}
      <mesh position={[0,-.02,0]} rotation={[0,0,0]}>
        <boxGeometry args={[.9,.2,2.4]}/><primitive object={strap} attach="material"/>
      </mesh>

      {/* Crystal top */}
      <mesh position={[0,.21,0]} rotation={[Math.PI/2,0,0]}>
        <planeGeometry args={[2.3,2.3]}/>
        <meshStandardMaterial color="#cce8ff" transparent opacity={.04} metalness={0} roughness={0}/>
      </mesh>
    </group>
  );
}

export default function ShowcaseWatch({ className="" }: { className?:string }) {
  return (
    <div className={className}>
      <Canvas camera={{position:[0,2,5.5],fov:38}} gl={{antialias:true,alpha:true,powerPreference:"high-performance"}} dpr={[1,2]}>
        <Suspense fallback={null}>
          <ambientLight intensity={.2}/>
          <spotLight position={[-3,7,4]} intensity={60} color="#ffffff" angle={.35} penumbra={.9} castShadow/>
          <spotLight position={[4,3,-3]} intensity={25} color="#c9a84c" angle={.45} penumbra={1}/>
          <pointLight position={[0,4,0]} intensity={3} color="#e0e0ff"/>
          <pointLight position={[0,-1,3]} intensity={1} color="#c9a84c"/>
          <Sparkles count={50} scale={6} size={2} speed={.3} color="#e4c46a" opacity={.5}/>
          <Float speed={1.2} rotationIntensity={.05} floatIntensity={.35}>
            <SkeletonWatch/>
          </Float>
          <mesh rotation={[-Math.PI/2,0,0]} position={[0,-2.4,0]}>
            <planeGeometry args={[20,20]}/><meshStandardMaterial color="#050505" metalness={.5} roughness={.5}/>
          </mesh>
          <Environment preset="studio"/>
        </Suspense>
      </Canvas>
    </div>
  );
}
