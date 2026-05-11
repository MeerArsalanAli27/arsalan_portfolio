import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import Experience from '../Experience';

/**
 * LazyCanvas — wraps the entire Three.js / R3F / Drei stack.
 * Imported via React.lazy() in App.jsx so the whole 3D bundle
 * is deferred until after the initial paint.
 */
export default function LazyCanvas({ loaded, activeProjectIndex }) {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: true,
        }}
      >
        <Suspense fallback={null}>
          <Experience loaded={loaded} activeProjectIndex={activeProjectIndex} />
        </Suspense>
      </Canvas>
    </div>
  );
}
