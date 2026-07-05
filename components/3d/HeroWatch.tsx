"use client";
import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function ClassicWatch({ mx=0, my=0 }: { mx?:number; my?:number }) {
  const g = useRef<THREE.Group>(null);
  const hr = useRef<THREE.Group>(null);
  const mn = useRef<THREE.Group>(null);
  const sc = useRef<THREE.Group>(null);

  const gold   = useMemo(()=>new THREE.MeshStandardMaterial({color:"#c9a84c",metalness:1,roughness:.15,envMapIntensity:2.5}),[]);
  const bgold  = useMemo(()=>new THREE.MeshStandardMaterial({color:"#b8972a",metalness:.95,roughness:.38,envMapIntensity:1.8}),[]);
  const dial   = useMemo(()=>new THREE.MeshStandardMaterial({color:"#080808",metalness:.2,roughness:.6}),[]);
  const glass  = useMemo(()=>new THREE.MeshStandardMaterial({color:"#cce8ff",metalness:0,roughness:0,transparent:true,opacity:.07,envMapIntensity:3}),[]);
  const strap  = useMemo(()=>new THREE.MeshStandardMaterial({color:"#111111",metalness:.05,roughness:.92}),[]);
  const redMat = useMemo(()=>new THREE.MeshStandardMaterial({color:"#e84040",metalness:.8,roughness:.2}),[]);

  useFrame((s) => {
    if (!g.current) return;
    const t = s.clock.getElapsedTime();
    g.current.rotation.y = t * 0.22 + mx * 0.5;
    g.current.rotation.x = Math.sin(t * 0.18) * 0.07 + my * 0.28;
    const now = new Date();
    const sec = now.getSeconds() + now.getMilliseconds()/1000;
    const min = now.getMinutes() + sec/60;
    const hr_ = (now.getHours()%12) + min/60;
    if(sc.current) sc.current.rotation.z = -(sec/60)*Math.PI*2;
    if(mn.current) mn.current.rotation.z = -(min/60)*Math.PI*2;
    if(hr.current) hr.current.rotation.z = -(hr_/12)*Math.PI*2;
  });

  return (
    <group ref={g}>
      {/* Case */}
      <mesh><cylinderGeometry args={[1.28,1.28,.36,72]}/><primitive object={gold} attach="material"/></mesh>
      {/* Bezel */}
      <mesh position={[0,.21,0]}><torusGeometry args={[1.3,.088,24,80]}/><primitive object={bgold} attach="material"/></mesh>
      {/* Dial */}
      <mesh position={[0,.2,0]} rotation={[Math.PI/2,0,0]}><circleGeometry args={[1.15,64]}/><primitive object={dial} attach="material"/></mesh>
      {/* Crystal */}
      <mesh position={[0,.25,0]} rotation={[Math.PI/2,0,0]}><circleGeometry args={[1.15,64]}/><primitive object={glass} attach="material"/></mesh>
      {/* Hour markers */}
      {Array.from({length:12},(_,i)=>{
        const a=(i/12)*Math.PI*2, r=.93;
        return <mesh key={i} position={[Math.sin(a)*r,.22,Math.cos(a)*r]} rotation={[Math.PI/2,0,a]}>
          <boxGeometry args={[.045,.001,i%3===0?.17:.09]}/><primitive object={gold} attach="material"/>
        </mesh>;
      })}
      {/* Hour hand */}
      <group ref={hr} position={[0,.23,0]} rotation={[Math.PI/2,0,0]}>
        <mesh position={[0,.27,0]}><boxGeometry args={[.068,.54,.014]}/><primitive object={gold} attach="material"/></mesh>
      </group>
      {/* Minute hand */}
      <group ref={mn} position={[0,.235,0]} rotation={[Math.PI/2,0,0]}>
        <mesh position={[0,.37,0]}><boxGeometry args={[.043,.74,.012]}/><meshStandardMaterial color="#e4c46a" metalness={1} roughness={.1}/></mesh>
      </group>
      {/* Second hand */}
      <group ref={sc} position={[0,.24,0]} rotation={[Math.PI/2,0,0]}>
        <mesh position={[0,.44,0]}><boxGeometry args={[.018,.88,.007]}/><primitive object={redMat} attach="material"/></mesh>
        <mesh position={[0,-.11,0]}><boxGeometry args={[.018,.22,.007]}/><primitive object={redMat} attach="material"/></mesh>
      </group>
      {/* Center cap */}
      <mesh position={[0,.245,0]}><cylinderGeometry args={[.065,.065,.02,32]}/><primitive object={gold} attach="material"/></mesh>
      {/* Crown */}
      <mesh position={[1.36,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.095,.115,.26,24]}/><primitive object={bgold} attach="material"/></mesh>
      {/* Straps */}
      <mesh position={[0,-.04,1.48]} rotation={[.14,0,0]}><boxGeometry args={[.82,.3,1.55]}/><primitive object={strap} attach="material"/></mesh>
      <mesh position={[0,-.04,-1.48]} rotation={[-.14,0,0]}><boxGeometry args={[.82,.3,1.55]}/><primitive object={strap} attach="material"/></mesh>
      <mesh position={[0,-.04,-2.1]}><torusGeometry args={[.28,.04,8,24]}/><primitive object={bgold} attach="material"/></mesh>
    </group>
  );
}

export default function HeroWatch({ mx=0, my=0, className="" }: { mx?:number; my?:number; className?:string }) {
  return (
    <div className={className}>
      <Canvas camera={{position:[0,1.5,5],fov:40}} gl={{antialias:true,alpha:true,powerPreference:"high-performance"}} dpr={[1,2]} shadows>
        <Suspense fallback={null}>
          <ambientLight intensity={.25}/>
          <spotLight position={[3,6,3]} intensity={50} color="#e4c46a" angle={.4} penumbra={.8} castShadow/>
          <spotLight position={[-4,4,-2]} intensity={20} color="#fff" angle={.5} penumbra={1}/>
          <pointLight position={[0,3,0]} intensity={2} color="#c9a84c"/>
          <pointLight position={[0,-2,2]} intensity={.6} color="#3040ff"/>
          <Sparkles count={60} scale={5} size={1.5} speed={.4} color="#c9a84c" opacity={.6}/>
          <Float speed={1.5} rotationIntensity={.1} floatIntensity={.4}>
            <ClassicWatch mx={mx} my={my}/>
          </Float>
          <mesh rotation={[-Math.PI/2,0,0]} position={[0,-2.2,0]}>
            <planeGeometry args={[20,20]}/><meshStandardMaterial color="#050505" metalness={.6} roughness={.4}/>
          </mesh>
          <Environment preset="city"/>
        </Suspense>
      </Canvas>
    </div>
  );
}
