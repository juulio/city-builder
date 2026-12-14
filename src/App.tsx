import './App.css'
import { Canvas } from '@react-three/fiber'
import {
  Environment,
  Grid,
  Lightformer,
  OrbitControls,
} from '@react-three/drei'

function GroundPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#334155" />
    </mesh>
  )
}
function App() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-950">
      <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-lg bg-slate-900/80 px-4 py-2 text-white backdrop-blur">
        <h1 className="text-lg font-semibold">3D Scene</h1>
        <p className="text-sm text-slate-300">Drag to orbit, scroll to zoom</p>
      </div>

      <Canvas shadows camera={{ position: [4, 4, 4], fov: 50 }}>
        <color attach="background" args={['#1e293b']} />
        <ambientLight intensity={0.9} />
        <hemisphereLight args={['#f8fafc', '#334155', 0.8]} />
        <directionalLight position={[5, 8, 5]} intensity={1.8} castShadow />

        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#e2e8f0"
            scale={[10, 10, 1]}
            position={[0, 6, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </Environment>

        <GroundPlane />
        <OrbitControls enableDamping />
      </Canvas>
    </div>
  )
}

export default App
