import './App.css'
import { Canvas } from '@react-three/fiber'
import { useState } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'

const BASE_GRID = {
  width: 16,
  depth: 16,
  cellSize: 1,
  centerX: 0,
  centerZ: 0,
  groundY: 0,
} as const

const BASE_GRID_BOUNDS = {
  minX: BASE_GRID.centerX - BASE_GRID.width / 2,
  maxX: BASE_GRID.centerX + BASE_GRID.width / 2,
  minZ: BASE_GRID.centerZ - BASE_GRID.depth / 2,
  maxZ: BASE_GRID.centerZ + BASE_GRID.depth / 2,
} as const

const GRID_COLUMNS = BASE_GRID.width / BASE_GRID.cellSize
const GRID_ROWS = BASE_GRID.depth / BASE_GRID.cellSize

type GridCell = {
  column: number
  row: number
}

function getHoveredCell(x: number, z: number): GridCell | null {
  if (
    x < BASE_GRID_BOUNDS.minX ||
    x > BASE_GRID_BOUNDS.maxX ||
    z < BASE_GRID_BOUNDS.minZ ||
    z > BASE_GRID_BOUNDS.maxZ
  ) {
    return null
  }

  return {
    column: Math.min(
      GRID_COLUMNS - 1,
      Math.floor((x - BASE_GRID_BOUNDS.minX) / BASE_GRID.cellSize),
    ),
    row: Math.min(
      GRID_ROWS - 1,
      Math.floor((z - BASE_GRID_BOUNDS.minZ) / BASE_GRID.cellSize),
    ),
  }
}

function GroundPlane() {
  const [hoveredCell, setHoveredCell] = useState<GridCell | null>(null)

  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        onPointerMove={(event) => {
          const cell = getHoveredCell(event.point.x, event.point.z)
          setHoveredCell((current) =>
            current?.column === cell?.column && current?.row === cell?.row
              ? current
              : cell,
          )
        }}
        onPointerOut={() => setHoveredCell(null)}
      >
        <planeGeometry args={[BASE_GRID.width, BASE_GRID.depth]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      {hoveredCell && (
        <mesh
          position={[
            BASE_GRID_BOUNDS.minX +
              (hoveredCell.column + 0.5) * BASE_GRID.cellSize,
            BASE_GRID.groundY + 0.02,
            BASE_GRID_BOUNDS.minZ +
              (hoveredCell.row + 0.5) * BASE_GRID.cellSize,
          ]}
          rotation={[-Math.PI / 2, 0, 0]}
          raycast={() => {}}
        >
          <planeGeometry args={[BASE_GRID.cellSize, BASE_GRID.cellSize]} />
          <meshBasicMaterial
            color="#f97316"
            transparent
            opacity={0.55}
            depthWrite={false}
          />
        </mesh>
      )}
      <gridHelper
        args={[BASE_GRID.width, BASE_GRID.width / BASE_GRID.cellSize]}
        position={[0, 0.01, 0]}
      />
    </group>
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
