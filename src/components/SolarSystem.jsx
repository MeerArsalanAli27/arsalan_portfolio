import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const skills = [
  { name: 'React',     radius: 2.8, speed: 0.6, color: '#61DAFB', size: 0.22, level: 95 },
  { name: 'Three.js',  radius: 3.8, speed: 0.4, color: '#00AAFF', size: 0.28, level: 90 },
  { name: 'GSAP',      radius: 4.6, speed: 0.3, color: '#88CE02', size: 0.20, level: 88 },
  { name: 'WebGL',     radius: 5.4, speed: 0.25, color: '#FF6B6B', size: 0.24, level: 80 },
  { name: 'Figma',     radius: 6.2, speed: 0.5,  color: '#F24E1E', size: 0.19, level: 92 },
  { name: 'TypeScript',radius: 3.2, speed: 0.7, color: '#3178C6', size: 0.21, level: 85 },
  { name: 'Blender',   radius: 5.0, speed: 0.35, color: '#EA7600', size: 0.22, level: 75 },
];

function OrbitRing({ radius }) {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    return pts;
  }, [radius]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    return geo;
  }, [points]);

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="#ffffff" opacity={0.05} transparent />
    </line>
  );
}

function SkillOrb({ skill, paused, showLabel }) {
  const groupRef = useRef();
  const angleRef = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    if (!groupRef.current || paused) return;
    angleRef.current += skill.speed * delta * 0.3;
    groupRef.current.position.x = Math.cos(angleRef.current) * skill.radius;
    groupRef.current.position.z = Math.sin(angleRef.current) * skill.radius;
    groupRef.current.position.y = Math.sin(angleRef.current * 0.5) * 0.3;
  });

  return (
    <group ref={groupRef}>
      <Sphere args={[skill.size, 16, 16]}>
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={0.8}
          metalness={0.6}
          roughness={0.2}
        />
      </Sphere>
      {showLabel && (
        <Html distanceFactor={10} center>
          <div className="text-white font-sans text-[10px] tracking-widest uppercase whitespace-nowrap pointer-events-none px-2 py-1 bg-background/60 backdrop-blur-sm rounded border border-white/10" style={{ color: skill.color }}>
            {skill.name}
          </div>
        </Html>
      )}
    </group>
  );
}

export default function SolarSystem({ visible, paused, showLabels }) {
  const groupRef = useRef();

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    // Slow overall system rotation
    groupRef.current.rotation.y += delta * 0.05;
  });

  if (!visible) return null;

  return (
    <group ref={groupRef}>
      {/* Central glowing sphere */}
      <Sphere args={[0.5, 32, 32]}>
        <meshStandardMaterial
          color="#00AAFF"
          emissive="#00AAFF"
          emissiveIntensity={2}
          metalness={0.5}
          roughness={0.1}
        />
      </Sphere>
      {/* Glow halo */}
      <Sphere args={[0.65, 32, 32]}>
        <meshBasicMaterial color="#00AAFF" transparent opacity={0.08} side={THREE.BackSide} />
      </Sphere>

      {/* Orbit rings */}
      {skills.map((s) => <OrbitRing key={s.name + '_ring'} radius={s.radius} />)}

      {/* Skill orbs */}
      {skills.map((s) => (
        <SkillOrb key={s.name} skill={s} paused={paused} showLabel={showLabels} />
      ))}
    </group>
  );
}
