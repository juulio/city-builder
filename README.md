# 3D City Builder

This project is a 3D city builder - urban planning prototype with a ~~drag-and-drop~~ click-to-place interface that runs on the browser.

The project is envisioned by a software developer who is certainly not an architect but loves architecture and urban planning.

## React + Vite

- npm i
- npm run dev

## Status

0% development is done.

## TODO

1. Base Terrain Layer: a flat, plane reference grid.

2. ~~Drag-and-drop~~ Click-to-place placement in 3D space (raycasting)
   Select an item once, move a footprint preview over the ground, then click to place it.
   Click an item in the toolbox.

- Show it as the current item and enter placement mode.
- As the pointer moves over the ground, show an orange preview of the item’s footprint, snapped to the grid.
- Click the ground to place the object.
- Keep the item selected for repeated placements; use Escape or a cancel button to leave placement mode.
- To validate an item's placement, check the whole footprint against BASE_GRID_BOUNDS, not just its center. For example, a 2×2 object near an edge is invalid if any part of its footprint extends past minX, maxX, minZ, or maxZ.
  Tech details: THREE.Raycaster intersecting an invisible mathematical plane (THREE.Plane) for fast dragging, paired with snap-threshold magnets for clean alignment.

3. Resizable volumetric elements users drag onto the site.
   dynamically via handles or property sliders.
4. Roads: create a plane element that can be used as roads.

5. Translucent 3D bounding volumes that turn red or flag warnings when a dragged building violates rules like max-height, or terrain edges. (wireframe material).

6. Nature elements: trees, grass and rocks used to populate parks, sidewalks and plazas. Use compressed .glb models rendered via THREE.InstancedMesh to avoid killing the frame rate. Use trees from https://samg-coder.github.io/ProcThreeTree/

7. Transform Gizmos - interactive on screen handlers to select, move, rotate or scale an object that was already dropped onto the scene. (Three.js TransformControls

### Phase 2, proposed by AI

1. The base plane could become an elevation mesh using real-world GEO data.
2. Camera Rig (Orbit, Pan & Top-Down 2D/3D Toggle)
   Planners constantly switch between bird’s-eye layout work and street-level perspective checks.
   What it does: Smoothly transitions between an orthographic top-down plan view, an isometric perspective view, and a street-level pedestrian camera.Tech details: OrbitControls with damping enabled, paired with camera state interpolation (lerp) when switching between 2D plan mode and 3D perspective mode.
3. Undo / Redo stacks

4. Save / Export the entire city layout as a JSON file.

5. Directional sunlight & shadow simulation. Time-of-day sliders.
