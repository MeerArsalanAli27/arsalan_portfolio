import { useRef, useEffect } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import { useSpring, animated } from '@react-spring/three';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ProjectPlane = ({ url, isActive, index }) => {
  const meshRef = useRef();
  const texture = useLoader(THREE.TextureLoader, url);

  const { scale, opacity } = useSpring({
    scale: isActive ? 1 : 0.8,
    opacity: isActive ? 1 : 0,
    config: { mass: 1, tension: 120, friction: 20 },
  });

  useFrame((state) => {
    if (!meshRef.current || !isActive) return;

    // Hover tilt
    const targetX = THREE.MathUtils.lerp(meshRef.current.rotation.x, (state.pointer.y * -0.2), 0.1);
    const targetY = THREE.MathUtils.lerp(meshRef.current.rotation.y, (state.pointer.x * 0.3), 0.1);

    meshRef.current.rotation.x = targetX;
    meshRef.current.rotation.y = targetY;
  });

  return (
    <animated.mesh ref={meshRef} scale={scale} visible={opacity.to(o => o > 0)}>
      <planeGeometry args={[6, 4]} />
      <animated.meshStandardMaterial
        map={texture}
        transparent
        opacity={opacity}
        metalness={0.5}
        roughness={0.2}
      />
    </animated.mesh>
  );
};

export default function Experience({ loaded, activeProjectIndex, theme }) {
  const abstractMeshRef = useRef();
  const projectsGroupRef = useRef();

  // Entrance animation spring (scales up when loaded)
  const { scale } = useSpring({
    scale: loaded ? 1 : 0,
    config: { mass: 1, tension: 120, friction: 14 },
  });

  useEffect(() => {
    if (!loaded || !abstractMeshRef.current || !projectsGroupRef.current) return;

    // Scroll animation timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: 'main',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    // Hero section scroll out (shrinks and rises)
    tl.fromTo(abstractMeshRef.current.position, { x: 2, y: 0 }, { y: 2, duration: 1 })
      .to(abstractMeshRef.current.scale, { x: 0.5, y: 0.5, z: 0.5, duration: 1 }, '<');

    // About section scroll in
    const aboutTl = gsap.timeline({
      scrollTrigger: {
        trigger: 'section:nth-of-type(2)', // About section
        start: 'top bottom',
        end: 'top top',
        scrub: 1,
      },
    });

    aboutTl.to(abstractMeshRef.current.position, { x: -3, y: 0, duration: 1 }) // Move to left
      .to(abstractMeshRef.current.scale, { x: 1.2, y: 1.2, z: 1.2, duration: 1 }, '<');

    // About section pin
    const aboutPinTl = gsap.timeline({
      scrollTrigger: {
        trigger: 'section:nth-of-type(2)',
        start: 'top top',
        end: '+=150%',
        scrub: 1,
      },
    });

    aboutPinTl.to(abstractMeshRef.current.position, { x: 0, duration: 1 }); // Move back to center

    // Transition out abstract model when entering Projects
    const projectsTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#projects',
        start: 'top bottom',
        end: 'top center',
        scrub: 1,
      },
    });

    projectsTl.to(abstractMeshRef.current.scale, { x: 0, y: 0, z: 0, duration: 1 })
      .to(projectsGroupRef.current.position, { y: 0, duration: 1 }, '<');

    // Transition out everything when leaving Projects for Skills
    const skillsTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#skills',
        start: 'top bottom',
        end: 'top center',
        scrub: 1,
      },
    });

    skillsTl.to(projectsGroupRef.current.position, { y: 10, duration: 1 })
      .to(projectsGroupRef.current.scale, { x: 0.5, y: 0.5, z: 0.5, duration: 1 }, '<');

    return () => {
      tl.kill();
      aboutTl.kill();
      aboutPinTl.kill();
      projectsTl.kill();
      skillsTl.kill();
    };
  }, [loaded]);

  useFrame((state) => {
    if (!abstractMeshRef.current) return;

    // Auto-rotation (slow Y-axis)
    abstractMeshRef.current.rotation.y += 0.002;
    abstractMeshRef.current.rotation.x += 0.001;
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} color="#e10600" intensity={2} />

      <Environment preset="night" />

      {/* Abstract Shape for Hero & About - TorusKnot for mechanical feel */}
      <Float speed={3} rotationIntensity={1} floatIntensity={1.5}>
        <animated.mesh ref={abstractMeshRef} scale={scale}>
          <torusKnotGeometry args={[1.5, 0.4, 128, 32]} />
          <meshStandardMaterial
            color="#d0d0d2"
            metalness={1}
            roughness={0.1}
            envMapIntensity={2}
          />
        </animated.mesh>
      </Float>

      {/* Project Planes */}
      <group ref={projectsGroupRef} position={[0, -10, 0]}>

      </group>
    </>
  );
}
