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

type FootprintPlacement = {
  startColumn: number
  startRow: number
  centerX: number
  centerZ: number
  isWithinBounds: boolean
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

function getFootprintPlacement(
  hoveredCell: GridCell,
  footprintWidthCells: number,
  footprintDepthCells: number,
): FootprintPlacement {
  const startColumn: number =
    hoveredCell.column - Math.floor((footprintWidthCells - 1) / 2)
  const startRow: number =
    hoveredCell.row - Math.floor((footprintDepthCells - 1) / 2)

  const centerX =
    BASE_GRID_BOUNDS.minX +
    (startColumn + footprintWidthCells / 2) * BASE_GRID.cellSize
  const centerZ =
    BASE_GRID_BOUNDS.minZ +
    (startRow + footprintDepthCells / 2) * BASE_GRID.cellSize
  const isWithinBounds: boolean =
    startColumn >= 0 &&
    startRow >= 0 &&
    startColumn + footprintWidthCells <= GRID_COLUMNS &&
    startRow + footprintDepthCells <= GRID_ROWS

  return {
    startColumn,
    startRow,
    centerX,
    centerZ,
    isWithinBounds,
  }
}

function GroundPlane({
  footprintWidthCells,
  footprintDepthCells,
}: {
  footprintWidthCells: number
  footprintDepthCells: number
}) {
  const [hoveredCell, setHoveredCell] = useState<GridCell | null>(null)

  const footprintPlacement: FootprintPlacement | null = hoveredCell
    ? getFootprintPlacement(
        hoveredCell,
        footprintWidthCells,
        footprintDepthCells,
      )
    : null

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
      {footprintPlacement && (
        <mesh
          position={[
            footprintPlacement.centerX,
            BASE_GRID.groundY + 0.02,
            footprintPlacement.centerZ,
          ]}
          rotation={[-Math.PI / 2, 0, 0]}
          raycast={() => {}}
        >
          <planeGeometry
            args={[
              BASE_GRID.cellSize * footprintWidthCells,
              BASE_GRID.cellSize * footprintDepthCells,
            ]}
          />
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
  const [footprintWidthCells, setFootprintWidthCells] = useState(1)
  const [footprintDepthCells, setFootprintDepthCells] = useState(1)

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-950">
      <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-lg bg-slate-900/80 px-4 py-2 text-white backdrop-blur">
        <h1 className="text-lg font-semibold">3D Scene</h1>
        <p className="text-sm text-slate-300">Drag to orbit, scroll to zoom</p>
      </div>
      <div className="absolute top-25 left-4 z-10 rounded-lg bg-slate-900/90 p-3 text-white">
        <h2>Footprint Size</h2>
        <p>
          <label htmlFor="footprint-width">Width: </label>
          <select
            name="footprint-width"
            id="footprint-width"
            value={footprintWidthCells}
            onChange={(event) =>
              setFootprintWidthCells(Number(event.currentTarget.value))
            }
            className="rounded bg-slate-700 px-2 py-1"
          >
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
          </select>
        </p>
        <p>
          <label htmlFor="footprint-depth">Depth: </label>
          <select
            name="footprint-depth"
            id="footprint-depth"
            value={footprintDepthCells}
            onChange={(event) =>
              setFootprintDepthCells(Number(event.currentTarget.value))
            }
            className="rounded bg-slate-700 px-2 py-1"
          >
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
          </select>
        </p>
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

        <GroundPlane
          footprintWidthCells={footprintWidthCells}
          footprintDepthCells={footprintDepthCells}
        />
        <OrbitControls enableDamping />
      </Canvas>
    </div>
  )
}

export default App
