# THREE.JS OPTIMIZATION REPORT

Derived from [COMPLETE_UX_PERFORMANCE_AUDIT.md](./COMPLETE_UX_PERFORMANCE_AUDIT.md).

## Current Scene Inventory (`src/components/printer-3d.tsx`, `948` lines)
- **Chassis:** `ExtrudeGeometry` rounded white body (`11.2 × 1.95 × 1.55`, `bevelSegments: 8`) + `MeshPhysicalMaterial` (`clearcoat: 0.65`)
- **Outlet Slot & Seam:** Two `BoxGeometry` meshes (`slotMesh`, `seam`)
- **Control Bezel:** `ExtrudeGeometry` pill (`9.8 × 0.54`, `bevelSegments: 4`) + `MeshPhysicalMaterial` (`clearcoat: 1.0`)
- **Status LED:** `CapsuleGeometry` + `PointLight`
- **Brand Label & Power Button:** `PlaneGeometry` canvas textures + `CylinderGeometry` button + invisible hit target
- **Backwards Paper Roll:** Spiral `BufferGeometry` (`72` segments, `2.75` turns) + shaded inner core `CylinderGeometry` + `foldHighlightGeo` (`24` segments) + tangent shadow strip + procedural `512×512` `makePaperGrainTexture()`
- **Paper Tiles:** Dynamic sequential `BoxGeometry` segments mapped with `THREE.CanvasTexture` (`MeshBasicMaterial({ map, toneMapped: false })`)
- **Already Optimized:** `PCFShadowMap`, `shadowMap.autoUpdate = false`, `performance.now()` (no `THREE.Clock`), `anisotropy` capped (`2` low-power / `8` desktop), DPR capped (`1.5` mobile / `2` desktop), route texture LRU cache (max `8` entries).

## Identified 3D Issues & Opportunities

| ID | Severity | Issue | Recommended Optimization |
|---|---|---|---|
| `CRITICAL-03` | Critical | No `webglcontextlost` / `webglcontextrestored` handling or fallback UI. | Add context-loss listeners + Error Boundary HTML fallback. |
| `CRITICAL-04` | Critical | `three` statically imported in root layout bundle (`548 kB` First Load JS on `/`). | Load `<Printer3D />` via `next/dynamic(..., { ssr: false })`. |
| `HIGH-02` | High | Unconditional `requestAnimationFrame` runs when tab is hidden or scene is idle. | Pause on `visibilitychange`; render on demand when idle with `prefers-reduced-motion`. |
| `HIGH-03` | High | Full-page `toCanvas()` re-capture on every click regenerates all tiles. | Capture and update only the mutated section tile. |
| `LOW-01` | Low | Monolithic `948`-line file combining geometry, textures, camera, input, and loop. | Split into `model`, `textures`, `camera`, and `scene` modules. |
