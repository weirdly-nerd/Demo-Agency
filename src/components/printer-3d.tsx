"use client";

import * as React from "react";
import * as THREE from "three";
import {
  DEFAULT_ROLL_LINE_Y,
  PAPER_THICKNESS,
  PAPER_WORLD_WIDTH,
  PRINTER_TOTAL_WIDTH,
  ROLL_BASE_RADIUS,
  SLOT_Y,
  SLOT_Z,
} from "@/components/printer-3d/printer-config";
import {
  makeBrandLabelTexture,
  makePaperGrainTexture,
  makePowerIconTexture,
  makeRoundedRectShape,
} from "@/components/printer-3d/paper-grain";

export type PaperButtonRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type PaperPointerResult = {
  hit: boolean;
  rect?: PaperButtonRect;
};

export type PaperTileData = {
  texture: THREE.CanvasTexture;
  /** Start Y in DOM CSS pixels from top of website */
  yStartPx: number;
  /** Height in DOM CSS pixels */
  heightPx: number;
};

export type Printer3DTextureProps = {
  /** False on initial landing: printer sits centered with zero paper emerged */
  hasStarted: boolean;
  isPrinting: boolean;
  dark: boolean;
  onTogglePrint: () => void;
  /** Scroll progress 0..1 */
  scrollProgressRef: React.MutableRefObject<number>;
  /** Total height of the captured website in CSS pixels */
  docHeightPx: number;
  /** Width of the captured website in CSS pixels */
  docWidthPx: number;
  /** High-resolution tiled textures captured from the live React DOM */
  tiles: PaperTileData[];
  /** Status label for subtle capture progress */
  isCapturing: boolean;
  /** Callback when user clicks or hovers a UV coordinate on the 3D paper */
  onPaperPointer?: (domX: number, domY: number, isClick: boolean) => PaperPointerResult;
  /** On touch devices, when true dragging rotates the 3D assembly; when false vertical swipe scrolls */
  touchRotateMode?: boolean;
  /** Called when WebGL fails to initialize or loses context permanently */
  onWebGLUnavailable?: () => void;
};

export function Printer3D({
  hasStarted,
  isPrinting,
  dark,
  onTogglePrint,
  scrollProgressRef,
  docHeightPx,
  docWidthPx,
  tiles,
  isCapturing,
  onPaperPointer,
  touchRotateMode = false,
  onWebGLUnavailable,
}: Printer3DTextureProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const hasStartedRef = React.useRef(hasStarted);
  const isPrintingRef = React.useRef(isPrinting);
  const darkRef = React.useRef(dark);
  const onToggleRef = React.useRef(onTogglePrint);
  const onPaperPointerRef = React.useRef(onPaperPointer);
  const onWebGLUnavailableRef = React.useRef(onWebGLUnavailable);
  const touchRotateModeRef = React.useRef(touchRotateMode);
  const docHeightRef = React.useRef(docHeightPx);
  const docWidthRef = React.useRef(docWidthPx);
  const tilesRef = React.useRef(tiles);
  const paperTilesGroupRef = React.useRef<THREE.Group | null>(null);
  const clipPlaneRef = React.useRef<THREE.Plane>(new THREE.Plane(new THREE.Vector3(0, 1, 0), -SLOT_Y));
  const topClipPlaneRef = React.useRef<THREE.Plane>(new THREE.Plane(new THREE.Vector3(0, -1, 0), DEFAULT_ROLL_LINE_Y));
  const interactiveTileMeshesRef = React.useRef<THREE.Mesh[]>([]);
  const maxAnisoRef = React.useRef(4);
  const isCapturingRef = React.useRef(isCapturing);

  hasStartedRef.current = hasStarted;
  isPrintingRef.current = isPrinting;
  darkRef.current = dark;
  onToggleRef.current = onTogglePrint;
  onPaperPointerRef.current = onPaperPointer;
  onWebGLUnavailableRef.current = onWebGLUnavailable;
  touchRotateModeRef.current = touchRotateMode;
  docHeightRef.current = Math.max(1, docHeightPx);
  docWidthRef.current = Math.max(1, docWidthPx);
  tilesRef.current = tiles;
  isCapturingRef.current = isCapturing;

  const rebuildTileMeshes = React.useCallback(
    (currentTiles: PaperTileData[], currentDocW: number) => {
      const group = paperTilesGroupRef.current;
      if (!group) return;

      // Dispose previous tile meshes
      while (group.children.length > 0) {
        const child = group.children.pop() as THREE.Mesh;
        if (child.geometry) child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else if (child.material) {
          child.material.dispose();
        }
      }
      interactiveTileMeshesRef.current = [];

      const docW = Math.max(1, currentDocW);
      const worldPerPx = PAPER_WORLD_WIDTH / docW;
      const clipPlanes = [clipPlaneRef.current, topClipPlaneRef.current];

      const backMat = new THREE.MeshStandardMaterial({
        color: 0xf3eee2,
        roughness: 0.96,
        metalness: 0.0,
        clippingPlanes: clipPlanes,
        clipShadows: true,
      });
      const edgeMat = new THREE.MeshStandardMaterial({
        color: 0xe3dac8,
        roughness: 0.92,
        metalness: 0.0,
        clippingPlanes: clipPlanes,
        clipShadows: true,
      });

      if (currentTiles.length === 0) {
        const placeholderGeo = new THREE.BoxGeometry(PAPER_WORLD_WIDTH, 2.2, PAPER_THICKNESS);
        const placeholderMesh = new THREE.Mesh(placeholderGeo, backMat);
        placeholderMesh.position.set(0, -1.1, -PAPER_THICKNESS * 0.5);
        placeholderMesh.castShadow = true;
        placeholderMesh.receiveShadow = true;
        group.add(placeholderMesh);
        return;
      }

      for (const tile of currentTiles) {
        const tileWorldH = tile.heightPx * worldPerPx;
        const yTop = -tile.yStartPx * worldPerPx;
        const yCenter = yTop - tileWorldH * 0.5;

        tile.texture.anisotropy = maxAnisoRef.current;
        tile.texture.colorSpace = THREE.SRGBColorSpace;
        tile.texture.minFilter = THREE.LinearMipmapLinearFilter;
        tile.texture.magFilter = THREE.LinearFilter;
        tile.texture.generateMipmaps = true;
        tile.texture.needsUpdate = true;

        const frontMat = new THREE.MeshBasicMaterial({
          map: tile.texture,
          toneMapped: false,
          clippingPlanes: clipPlanes,
          clipShadows: true,
        });

        const geo = new THREE.BoxGeometry(PAPER_WORLD_WIDTH, tileWorldH, PAPER_THICKNESS);
        const mesh = new THREE.Mesh(geo, [
          edgeMat,
          edgeMat,
          edgeMat,
          edgeMat,
          frontMat,
          backMat,
        ]);
        mesh.position.set(0, yCenter, -PAPER_THICKNESS * 0.5);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData = {
          yStartPx: tile.yStartPx,
          heightPx: tile.heightPx,
        };
        group.add(mesh);
        interactiveTileMeshesRef.current.push(mesh);
      }
    },
    [],
  );

  // Rebuild tile segment meshes whenever new captured DOM textures arrive
  React.useEffect(() => {
    rebuildTileMeshes(tiles, docWidthPx);
  }, [tiles, docWidthPx, rebuildTileMeshes]);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Dynamic aspect-aware camera controller: keeps the entire 3D printer + emerging paper
    // cleanly framed across 320px portrait mobile through 2560px+ ultra-wide displays
    // without ever resetting the user's current rotation or scroll progress.
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 200);
    let baseAssemblyY = -3.15;
    let centerAssemblyY = 0.25;
    let rollLineY = DEFAULT_ROLL_LINE_Y;

    const updateCamera = (w: number, h: number) => {
      const aspect = Math.max(0.35, w / Math.max(1, h));
      camera.aspect = aspect;

      // Adapt FOV gently on very narrow portrait or short landscape screens
      const isLandscapeShort = h < 520 && aspect > 1.4;
      camera.fov = isLandscapeShort ? 38 : aspect < 0.7 ? 36 : 32;
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const tanHalfV = Math.tan(vFovRad / 2);
      const tanHalfH = tanHalfV * aspect;

      // Required distance so the full printer width fits with generous horizontal margin
      const horizMargin = w < 600 ? 1.12 : w < 1024 ? 1.18 : 1.24;
      const distForWidth = (PRINTER_TOTAL_WIDTH * 0.5 * horizMargin) / Math.max(0.15, tanHalfH);

      // Required distance vertically so printer + generous flat paper sheet fit cleanly
      const vertTargetHalf = isLandscapeShort ? 3.8 : 4.9;
      const distForHeight = vertTargetHalf / Math.max(0.15, tanHalfV);

      const dist = THREE.MathUtils.clamp(Math.max(distForWidth, distForHeight), 12.2, 42);
      const camY = isLandscapeShort ? 0.25 : 0.65;
      camera.position.set(0, camY, dist);
      camera.lookAt(0, isLandscapeShort ? 0.05 : 0.35, 0);
      camera.updateProjectionMatrix();

      // Anchor printer proportionally closer to bottom on tall portrait phones
      const visibleHalfH = dist * tanHalfV;
      const desiredBottomClearance = isLandscapeShort ? 1.25 : w < 600 ? 2.15 : 1.95;
      baseAssemblyY = -visibleHalfH + desiredBottomClearance;
      centerAssemblyY = isLandscapeShort ? 0.05 : 0.35;

      // Position the backwards roll crest cleanly INSIDE the top edge of the viewport
      // so the full curved fold & open hollow side spirals are unmistakably visible!
      const topWorldY = camY + visibleHalfH;
      rollLineY = Math.max(SLOT_Y + 3.4, topWorldY - baseAssemblyY - 1.15);
    };
    updateCamera(width, height);

    const lowPower =
      (typeof navigator !== "undefined" && (navigator.hardwareConcurrency || 4) <= 2) ||
      width < 430;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !lowPower || (window.devicePixelRatio || 1) < 2,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLUnavailableRef.current?.();
      return;
    }
    const maxDpr = width < 600 ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !lowPower;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.localClippingEnabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    maxAnisoRef.current = Math.min(lowPower ? 2 : 8, renderer.capabilities.getMaxAnisotropy());
    container.appendChild(renderer.domElement);

    // Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xc9cdd4, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.45);
    keyLight.position.set(4.5, 7.5, 10);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9fb8ff, 0.72);
    rimLight.position.set(-5.5, 3.5, -4);
    scene.add(rimLight);

    const frontFill = new THREE.DirectionalLight(0xffffff, 0.52);
    frontFill.position.set(0, -1, 10);
    scene.add(frontFill);

    // SHARED PARENT ASSEMBLY: Printer + Emerging 3D Paper Tiles + Clip Plane
    // Starts centered vertically on initial landing (no paper emerged)
    const assembly = new THREE.Group();
    assembly.position.set(0, hasStartedRef.current ? baseAssemblyY : centerAssemblyY, 0);
    assembly.rotation.x = 0.08;
    scene.add(assembly);

    // 1. Main white rounded chassis (existing nerd_maxer model preserved)
    const bodyShape = makeRoundedRectShape(11.2, 1.95, 0.46);
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 1.55,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 1,
      bevelSize: 0.22,
      bevelThickness: 0.24,
    });
    bodyGeo.center();

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xf6f6f7,
      roughness: 0.24,
      metalness: 0.02,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    assembly.add(bodyMesh);

    // Lower sculpted seam
    const seamGeo = new THREE.BoxGeometry(11.32, 0.028, 1.88);
    const seamMat = new THREE.MeshStandardMaterial({
      color: 0xd8dbe0,
      roughness: 0.5,
      metalness: 0.1,
    });
    const seam = new THREE.Mesh(seamGeo, seamMat);
    seam.position.set(0, -0.54, 0.04);
    assembly.add(seam);

    // 2. Dark recessed paper outlet slot
    const slotOuterGeo = new THREE.BoxGeometry(9.65, 0.22, 0.36);
    const slotMat = new THREE.MeshStandardMaterial({
      color: 0x090a0c,
      roughness: 0.92,
      metalness: 0.1,
    });
    const slotMesh = new THREE.Mesh(slotOuterGeo, slotMat);
    slotMesh.position.set(0, SLOT_Y, SLOT_Z);
    assembly.add(slotMesh);

    // 3. Paper Feed Group (holds all sequential high-res website texture tile meshes)
    const paperFeed = new THREE.Group();
    paperFeed.position.set(0, SLOT_Y + 0.02, SLOT_Z);
    assembly.add(paperFeed);
    paperTilesGroupRef.current = paperFeed;
    if (tilesRef.current.length > 0) {
      rebuildTileMeshes(tilesRef.current, docWidthRef.current);
    }

    // 3a. Tactile 3D Button Hover & Press Highlight Overlay (synced to paperFeed position)
    const paperHoverGroup = new THREE.Group();
    paperHoverGroup.position.copy(paperFeed.position);
    paperHoverGroup.visible = false;
    assembly.add(paperHoverGroup);

    const hoverFillGeo = new THREE.PlaneGeometry(1, 1);
    const hoverFillMat = new THREE.MeshBasicMaterial({
      color: 0x565de8,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      clippingPlanes: [clipPlaneRef.current, topClipPlaneRef.current],
    });
    const hoverFillMesh = new THREE.Mesh(hoverFillGeo, hoverFillMat);
    hoverFillMesh.position.z = 0.008;
    paperHoverGroup.add(hoverFillMesh);

    const hoverBorderPts = [
      new THREE.Vector3(-0.5, -0.5, 0.01),
      new THREE.Vector3(0.5, -0.5, 0.01),
      new THREE.Vector3(0.5, 0.5, 0.01),
      new THREE.Vector3(-0.5, 0.5, 0.01),
    ];
    const hoverBorderGeo = new THREE.BufferGeometry().setFromPoints(hoverBorderPts);
    const hoverBorderMat = new THREE.LineBasicMaterial({
      color: 0x151515,
      transparent: true,
      opacity: 0.72,
      clippingPlanes: [clipPlaneRef.current, topClipPlaneRef.current],
    });
    const hoverBorderLine = new THREE.LineLoop(hoverBorderGeo, hoverBorderMat);
    paperHoverGroup.add(hoverBorderLine);

    // 3b. BACKWARDS TOP PAPER ROLL COIL (Appears as soon as the paper reaches ROLL_LINE_Y)
    // Open-ended hollow spiral shell matching the user's reference photo:
    // Front edge stays tangent to the emerging paper sheet (z = SLOT_Z) and coils BACKWARD (-Z).
    const topRollPivot = new THREE.Group();
    topRollPivot.position.set(0, rollLineY, SLOT_Z - ROLL_BASE_RADIUS);
    topRollPivot.visible = false;
    assembly.add(topRollPivot);

    const buildSpiralPaperGeometry = (width: number, turns: number, outerR: number, pitch: number): THREE.BufferGeometry => {
      const segs = 72;
      const positions: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];

      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const angle = t * Math.PI * 2 * turns; // coils inward around X axis
        const r = Math.max(0.06, outerR - t * pitch);
        const py = Math.sin(angle) * r;
        const pz = Math.cos(angle) * r;
        positions.push(-width / 2, py, pz);
        positions.push(width / 2, py, pz);
        uvs.push(0, t);
        uvs.push(1, t);
        if (i < segs) {
          const a = i * 2;
          const b = a + 1;
          const c = a + 2;
          const d = a + 3;
          indices.push(a, b, d, a, d, c);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      g.setIndex(indices);
      g.computeVertexNormals();
      return g;
    };

    const paperGrainTex = makePaperGrainTexture();
    const rollOuterGeo = buildSpiralPaperGeometry(PAPER_WORLD_WIDTH, 2.75, ROLL_BASE_RADIUS, 0.22);
    const rollOuterMat = new THREE.MeshStandardMaterial({
      color: 0xfbf8f1,
      map: paperGrainTex,
      bumpMap: paperGrainTex,
      bumpScale: 0.012,
      roughness: 0.96,
      metalness: 0.0,
      emissive: 0xf5efe3,
      emissiveMap: paperGrainTex,
      emissiveIntensity: 0.22,
      side: THREE.DoubleSide,
    });
    const rollCoilMesh = new THREE.Mesh(rollOuterGeo, rollOuterMat);
    rollCoilMesh.castShadow = true;
    rollCoilMesh.receiveShadow = true;
    topRollPivot.add(rollCoilMesh);

    // Subtle shaded inner cylinder core so the open left/right hollow ends show realistic depth
    const innerCoreGeo = new THREE.CylinderGeometry(0.18, 0.18, PAPER_WORLD_WIDTH * 0.996, 28, 1, true);
    innerCoreGeo.rotateZ(Math.PI / 2);
    const innerCoreMat = new THREE.MeshStandardMaterial({
      color: 0x6f624e,
      map: paperGrainTex,
      roughness: 0.98,
      metalness: 0.0,
      side: THREE.BackSide,
    });
    const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    topRollPivot.add(innerCore);

    // Soft cylindrical top shadow band right where the flat paper meets the backwards roll
    const rollShadowGeo = new THREE.PlaneGeometry(PAPER_WORLD_WIDTH, 0.65);
    const rollShadowCanvas = document.createElement("canvas");
    rollShadowCanvas.width = 4;
    rollShadowCanvas.height = 64;
    const rsCtx = rollShadowCanvas.getContext("2d")!;
    const grad = rsCtx.createLinearGradient(0, 0, 0, 64);
    grad.addColorStop(0, "rgba(88,72,50,0.22)");
    grad.addColorStop(0.45, "rgba(88,72,50,0.07)");
    grad.addColorStop(1, "rgba(88,72,50,0.0)");
    rsCtx.fillStyle = grad;
    rsCtx.fillRect(0, 0, 4, 64);
    const rollShadowTex = new THREE.CanvasTexture(rollShadowCanvas);
    const rollShadowMat = new THREE.MeshBasicMaterial({
      map: rollShadowTex,
      transparent: true,
      depthWrite: false,
    });
    const rollShadowStrip = new THREE.Mesh(rollShadowGeo, rollShadowMat);
    rollShadowStrip.position.set(0, rollLineY - 0.325, SLOT_Z + 0.01);
    rollShadowStrip.visible = false;
    assembly.add(rollShadowStrip);

    // Curved textured highlight crest so the fold blends identically into the flat Looseleaf paper
    const foldHighlightGeo = new THREE.CylinderGeometry(
      ROLL_BASE_RADIUS * 0.996,
      ROLL_BASE_RADIUS * 0.996,
      PAPER_WORLD_WIDTH * 1.001,
      24,
      1,
      true,
      -Math.PI * 0.15,
      Math.PI * 0.82,
    );
    foldHighlightGeo.rotateZ(Math.PI / 2);
    const foldHighlightMat = new THREE.MeshStandardMaterial({
      color: 0xfbf8f1,
      map: paperGrainTex,
      bumpMap: paperGrainTex,
      bumpScale: 0.012,
      roughness: 0.94,
      metalness: 0.0,
      emissive: 0xf5efe3,
      emissiveMap: paperGrainTex,
      emissiveIntensity: 0.28,
      side: THREE.FrontSide,
    });
    const foldHighlightMesh = new THREE.Mesh(foldHighlightGeo, foldHighlightMat);
    topRollPivot.add(foldHighlightMesh);

    // 4. Glossy black front control bezel pill
    const bezelShape = makeRoundedRectShape(9.8, 0.54, 0.27);
    const bezelGeo = new THREE.ExtrudeGeometry(bezelShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    });
    bezelGeo.center();

    const bezelMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b0c10,
      roughness: 0.14,
      metalness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const bezel = new THREE.Mesh(bezelGeo, bezelMat);
    bezel.position.set(0, 0.06, 1.01);
    assembly.add(bezel);

    // 5. Center glowing blue LED status bar
    const ledGeo = new THREE.CapsuleGeometry(0.036, 1.15, 6, 12);
    ledGeo.rotateZ(Math.PI / 2);
    const ledMat = new THREE.MeshStandardMaterial({
      color: 0x2a7bff,
      emissive: 0x1a6dff,
      emissiveIntensity: 2.2,
      roughness: 0.15,
    });
    const ledMesh = new THREE.Mesh(ledGeo, ledMat);
    ledMesh.position.set(0, 0.06, 1.08);
    assembly.add(ledMesh);

    const ledGlow = new THREE.PointLight(0x2876ff, 0.9, 3.6);
    ledGlow.position.set(0, 0.08, 1.38);
    assembly.add(ledGlow);

    // 6. Right-side "nerd_maxer" crisp canvas label
    const labelTex = makeBrandLabelTexture();
    const labelGeo = new THREE.PlaneGeometry(2.15, 0.44);
    const labelMat = new THREE.MeshBasicMaterial({
      map: labelTex,
      transparent: true,
      depthWrite: false,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.set(3.68, 0.06, 1.095);
    assembly.add(labelMesh);

    // 7. Interactive 3D Power Button
    const powerGroup = new THREE.Group();
    powerGroup.position.set(-4.35, 0.06, 1.06);
    assembly.add(powerGroup);

    const btnBaseGeo = new THREE.CylinderGeometry(0.24, 0.25, 0.12, 32);
    btnBaseGeo.rotateX(Math.PI / 2);
    const btnBaseMat = new THREE.MeshPhysicalMaterial({
      color: 0x1b1e26,
      roughness: 0.3,
      metalness: 0.35,
      emissive: 0x0a1c44,
      emissiveIntensity: 0.15,
    });
    const btnBase = new THREE.Mesh(btnBaseGeo, btnBaseMat);
    powerGroup.add(btnBase);

    const powerIconTex = makePowerIconTexture();
    const powerIconGeo = new THREE.PlaneGeometry(0.32, 0.32);
    const powerIconMat = new THREE.MeshBasicMaterial({
      map: powerIconTex,
      transparent: true,
      depthWrite: false,
    });
    const powerIcon = new THREE.Mesh(powerIconGeo, powerIconMat);
    powerIcon.position.z = 0.068;
    powerGroup.add(powerIcon);

    const hitGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.32, 20);
    hitGeo.rotateX(Math.PI / 2);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitTarget = new THREE.Mesh(hitGeo, hitMat);
    powerGroup.add(hitTarget);

    // Subtle desk contact shadow plane
    const shadowGeo = new THREE.PlaneGeometry(12.8, 2.8);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.18 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.set(0, -1.24, 0);
    shadowPlane.receiveShadow = true;
    assembly.add(shadowPlane);

    // Raycaster & pointer interaction state
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragYaw = 0;
    let dragPitch = 0;
    let goalYaw = 0;
    let goalPitch = 0.08;
    let isDragging = false;
    let didDrag = false;
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastY = 0;
    let hoverButton = false;
    let btnPressZ = 0;
    let pressPulse = 0;
    let smoothProgress = 0;
    let smoothEmerged = 0;
    let currentAssemblyY = hasStartedRef.current ? baseAssemblyY : centerAssemblyY;

    // Temporary math objects reused every frame (zero GC churn)
    const slotWorldOrigin = new THREE.Vector3();
    const slotWorldUp = new THREE.Vector3();
    const rollWorldOrigin = new THREE.Vector3();
    const rollWorldDown = new THREE.Vector3();
    const quatWorld = new THREE.Quaternion();

    let lastPointerClientX = 0;
    let lastPointerClientY = 0;
    let hasPointerPos = false;
    let hoverPaperButton = false;
    let pressingPaperButton = false;
    let lastHoverCheckEmerged = -1;

    const getNDCFromClient = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const raycastPaperUV = (isClick: boolean): { result: PaperPointerResult; overPaper: boolean } => {
      // Ignore paper hits before printing has started
      if (!hasStartedRef.current) return { result: { hit: false }, overPaper: false };
      if (!onPaperPointerRef.current || interactiveTileMeshesRef.current.length === 0) {
        return { result: { hit: false }, overPaper: false };
      }
      const hits = raycaster.intersectObjects(interactiveTileMeshesRef.current, false);
      let overPaper = false;
      for (const hit of hits) {
        // Ignore hits below the outlet slot OR above the backwards top roll tangent line
        if (clipPlaneRef.current.distanceToPoint(hit.point) < 0) continue;
        if (topClipPlaneRef.current.distanceToPoint(hit.point) < 0) continue;
        if (hit.face && hit.face.materialIndex === 5) continue;
        overPaper = true;
        if (hit.uv && hit.object.userData.heightPx !== undefined) {
          const domX = hit.uv.x * docWidthRef.current;
          const domY = hit.object.userData.yStartPx + (1 - hit.uv.y) * hit.object.userData.heightPx;
          return { result: onPaperPointerRef.current(domX, domY, isClick), overPaper: true };
        }
      }
      return { result: { hit: false }, overPaper };
    };

    const dom = renderer.domElement;

    const applyButtonHoverVisual = (rect: PaperButtonRect | undefined) => {
      if (!rect) {
        paperHoverGroup.visible = false;
        return;
      }
      const worldPerPx = PAPER_WORLD_WIDTH / docWidthRef.current;
      const w = Math.max(0.08, (rect.width + 6) * worldPerPx);
      const h = Math.max(0.08, (rect.height + 6) * worldPerPx);
      const cx = -PAPER_WORLD_WIDTH * 0.5 + (rect.x + rect.width * 0.5) * worldPerPx;
      const cy = -(rect.y + rect.height * 0.5) * worldPerPx;
      hoverFillMesh.position.set(cx, cy, 0.008);
      hoverFillMesh.scale.set(w, h, 1);
      hoverBorderLine.position.set(cx, cy, 0.001);
      hoverBorderLine.scale.set(w, h, 1);
      hoverFillMat.opacity = pressingPaperButton ? 0.24 : 0.12;
      hoverBorderMat.opacity = pressingPaperButton ? 0.92 : 0.68;
      paperHoverGroup.visible = true;
    };

    const updateHoverCursor = () => {
      if (!hasPointerPos || isDragging) return;
      getNDCFromClient(lastPointerClientX, lastPointerClientY);
      raycaster.setFromCamera(pointer, camera);

      const btnHits = raycaster.intersectObject(hitTarget);
      hoverButton = btnHits.length > 0;
      if (hoverButton) {
        hoverPaperButton = false;
        applyButtonHoverVisual(undefined);
        dom.style.cursor = "pointer";
        return;
      }

      const { result, overPaper } = raycastPaperUV(false);
      hoverPaperButton = result.hit;
      if (result.hit) {
        applyButtonHoverVisual(result.rect);
        dom.style.cursor = "pointer";
      } else {
        applyButtonHoverVisual(undefined);
        dom.style.cursor = overPaper ? "default" : "grab";
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      lastPointerClientX = e.clientX;
      lastPointerClientY = e.clientY;
      hasPointerPos = true;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 10) {
          didDrag = true;
        }
        dragYaw = THREE.MathUtils.clamp(dragYaw + dx * 0.0058, -0.78, 0.78);
        dragPitch = THREE.MathUtils.clamp(dragPitch + dy * 0.0044, -0.35, 0.45);
        goalYaw = dragYaw;
        goalPitch = 0.08 + dragPitch;
        dom.style.cursor = "grabbing";
        return;
      }

      updateHoverCursor();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      lastPointerClientX = e.clientX;
      lastPointerClientY = e.clientY;
      hasPointerPos = true;
      getNDCFromClient(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);

      const btnHits = raycaster.intersectObject(hitTarget);
      if (btnHits.length > 0) {
        pressPulse = 1.0;
        onToggleRef.current();
        return;
      }

      // Check if user is pressing a button/link on the 3D paper:
      // Never hijack a button press into a 3D drag! Give tactile press feedback and click on pointerup.
      const { result } = raycastPaperUV(false);
      if (result.hit) {
        pressingPaperButton = true;
        hoverPaperButton = true;
        downX = e.clientX;
        downY = e.clientY;
        applyButtonHoverVisual(result.rect);
        dom.style.cursor = "pointer";
        return;
      }

      // On touch devices, allow native vertical scrolling unless Rotate 3D mode is active
      if (e.pointerType === "touch" && !touchRotateModeRef.current) {
        didDrag = false;
        downX = e.clientX;
        downY = e.clientY;
        return;
      }

      isDragging = true;
      didDrag = false;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (pressingPaperButton) {
        pressingPaperButton = false;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) < 28) {
          getNDCFromClient(e.clientX, e.clientY);
          raycaster.setFromCamera(pointer, camera);
          raycastPaperUV(true);
        }
        updateHoverCursor();
        return;
      }
      if (e.pointerType === "touch" && !touchRotateModeRef.current) {
        if (Math.hypot(e.clientX - downX, e.clientY - downY) < 12) {
          getNDCFromClient(e.clientX, e.clientY);
          raycaster.setFromCamera(pointer, camera);
          raycastPaperUV(true);
        }
        return;
      }
      if (!isDragging) return;
      isDragging = false;
      if (!didDrag) {
        getNDCFromClient(e.clientX, e.clientY);
        raycaster.setFromCamera(pointer, camera);
        raycastPaperUV(true);
      }
      updateHoverCursor();
    };

    const onDoubleClick = () => {
      dragYaw = 0;
      dragPitch = 0;
      goalYaw = 0;
      goalPitch = 0.08;
    };

    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("dblclick", onDoubleClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      updateCamera(w, h);
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const startTime = performance.now();
    let rafId = 0;
    let isContextLost = false;
    let isTabHidden = document.hidden;

    const onContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      cancelAnimationFrame(rafId);
      onWebGLUnavailableRef.current?.();
    };
    const onContextRestored = () => {
      isContextLost = false;
      renderer.shadowMap.needsUpdate = true;
      if (!isTabHidden) {
        rafId = requestAnimationFrame(animate);
      }
    };
    const onVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (isTabHidden) {
        cancelAnimationFrame(rafId);
      } else if (!isContextLost) {
        rafId = requestAnimationFrame(animate);
      }
    };

    dom.addEventListener("webglcontextlost", onContextLost);
    dom.addEventListener("webglcontextrestored", onContextRestored);
    document.addEventListener("visibilitychange", onVisibilityChange);

    const animate = () => {
      if (isContextLost || isTabHidden) return;
      rafId = requestAnimationFrame(animate);
      const t = (performance.now() - startTime) * 0.001;
      const started = hasStartedRef.current;
      const printing = isPrintingRef.current || (started && isCapturingRef.current);

      hemiLight.intensity = darkRef.current ? 1.05 : 1.35;
      keyLight.intensity = darkRef.current ? 1.65 : 1.45;
      shadowMat.opacity = darkRef.current ? 0.34 : 0.18;

      // Rotate the ENTIRE shared assembly (printer + 3D paper tiles + clip plane)
      const damp = reducedMotion ? 1 : 0.11;
      assembly.rotation.y += (goalYaw - assembly.rotation.y) * damp;
      assembly.rotation.x += (goalPitch - assembly.rotation.x) * damp;

      // Smooth slide from CENTER (before click) -> BOTTOM (after clicking power button)
      const targetAssemblyY = started ? baseAssemblyY : centerAssemblyY;
      currentAssemblyY += (targetAssemblyY - currentAssemblyY) * (reducedMotion ? 1 : 0.085);

      if (printing && !reducedMotion) {
        assembly.position.y = currentAssemblyY + Math.sin(t * 42) * 0.008;
        assembly.position.x = Math.cos(t * 31) * 0.005;
        ledMat.color.setHex(0x38e8ff);
        ledMat.emissive.setHex(0x1cb5ff);
        ledMat.emissiveIntensity = 2.6 + Math.sin(t * 14) * 1.1;
        ledGlow.intensity = 1.35 + Math.sin(t * 14) * 0.4;
      } else {
        assembly.position.y = currentAssemblyY;
        assembly.position.x += (0 - assembly.position.x) * 0.16;
        ledMat.color.setHex(0x2a7bff);
        ledMat.emissive.setHex(0x1a6dff);
        // Stronger inviting pulse when waiting in the center before first click
        ledMat.emissiveIntensity = started
          ? 1.7 + Math.sin(t * 2.4) * 0.45
          : 2.2 + Math.sin(t * 3.6) * 0.9;
        ledGlow.intensity = started ? 0.8 + Math.sin(t * 2.4) * 0.2 : 1.2 + Math.sin(t * 3.6) * 0.35;
      }

      // 3D power button press animation (subtle inviting glow before first click)
      pressPulse *= 0.84;
      const targetPress = isPrintingRef.current ? -0.055 : 0;
      const clickDip = -pressPulse * 0.065;
      btnPressZ += (targetPress + clickDip - btnPressZ) * 0.24;
      powerGroup.position.z = 1.06 + btnPressZ;
      btnBaseMat.emissiveIntensity = hoverButton
        ? 1.1
        : !started
          ? 0.45 + Math.sin(t * 3.6) * 0.3
          : isPrintingRef.current
            ? 0.75 + Math.sin(t * 8) * 0.2
            : 0.15;

      // SCROLL -> PHYSICAL PAPER EXTENSION & RETRACTION
      // Before first power-button click: ZERO paper emerged (`emergedWorld = 0`).
      // On click: slides down & rolls out cleanly to show the top half of the website (Header + Hero).
      const worldPerPx = PAPER_WORLD_WIDTH / docWidthRef.current;
      const totalWorldH = docHeightRef.current * worldPerPx;
      const halfViewportWorld = Math.max(3.1, Math.min(4.7, (rollLineY - SLOT_Y) * 0.84));
      const minEmerged = started ? Math.min(totalWorldH, halfViewportWorld) : 0;
      const maxEmerged = started ? totalWorldH : 0;

      const targetP = started ? Math.min(1, Math.max(0, scrollProgressRef.current)) : 0;
      smoothProgress += (targetP - smoothProgress) * (reducedMotion ? 1 : 0.14);
      const targetEmerged = minEmerged + (maxEmerged - minEmerged) * smoothProgress;
      smoothEmerged += (targetEmerged - smoothEmerged) * (reducedMotion ? 1 : 0.09);

      paperFeed.visible = smoothEmerged > 0.02;
      paperFeed.position.y = SLOT_Y + 0.02 + smoothEmerged;
      paperHoverGroup.position.copy(paperFeed.position);
      if (!paperFeed.visible) {
        paperHoverGroup.visible = false;
      }

      if (hasPointerPos && !isDragging && Math.abs(smoothEmerged - lastHoverCheckEmerged) > 0.02) {
        lastHoverCheckEmerged = smoothEmerged;
        updateHoverCursor();
      }

      // Update world-space clipping plane welded to the EXACT dark outlet slot inside `assembly`
      assembly.updateMatrixWorld(true);
      slotWorldOrigin.set(0, SLOT_Y + 0.01, SLOT_Z).applyMatrix4(assembly.matrixWorld);
      assembly.getWorldQuaternion(quatWorld);
      slotWorldUp.set(0, 1, 0).applyQuaternion(quatWorld).normalize();
      clipPlaneRef.current.setFromNormalAndCoplanarPoint(slotWorldUp, slotWorldOrigin);

      // Dynamic backwards top paper roll:
      // Starts smoothly right as paper approaches the visible top margin (`rollLineY`),
      // grows thicker as more paper winds onto it, and spins backward toward -Z.
      const rollCapacity = rollLineY - (SLOT_Y + 0.02);
      const rolledWorld = Math.max(0, smoothEmerged - rollCapacity + 0.12);
      const dynamicRollLineY = Math.min(rollLineY, SLOT_Y + 0.02 + smoothEmerged);
      const isRolling = started && smoothEmerged > 0.15 && rolledWorld > 0.01;

      topRollPivot.visible = isRolling;
      rollShadowStrip.visible = isRolling;

      if (isRolling) {
        const growth = Math.min(1.58, 1 + rolledWorld * 0.075);
        const effRadius = ROLL_BASE_RADIUS * growth;
        topRollPivot.position.set(0, dynamicRollLineY, SLOT_Z - effRadius);
        topRollPivot.scale.set(1, growth, growth);
        // Spin backward away from viewer (+X rotation curls front face up & back toward -Z)
        topRollPivot.rotation.x = rolledWorld / Math.max(0.24, effRadius);
        rollShadowStrip.position.set(0, dynamicRollLineY - 0.325, SLOT_Z + 0.01);
      }

      rollWorldOrigin.set(0, dynamicRollLineY, SLOT_Z).applyMatrix4(assembly.matrixWorld);
      rollWorldDown.set(0, -1, 0).applyQuaternion(quatWorld).normalize();
      topClipPlaneRef.current.setFromNormalAndCoplanarPoint(rollWorldDown, rollWorldOrigin);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("dblclick", onDoubleClick);
      dom.removeEventListener("webglcontextlost", onContextLost);
      dom.removeEventListener("webglcontextrestored", onContextRestored);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      renderer.dispose();
      bodyGeo.dispose();
      bodyMat.dispose();
      bezelGeo.dispose();
      bezelMat.dispose();
      labelTex.dispose();
      powerIconTex.dispose();
      paperGrainTex.dispose();
      rollOuterGeo.dispose();
      rollOuterMat.dispose();
      innerCoreGeo.dispose();
      innerCoreMat.dispose();
      rollShadowGeo.dispose();
      rollShadowMat.dispose();
      rollShadowTex.dispose();
      foldHighlightGeo.dispose();
      foldHighlightMat.dispose();
      hoverFillGeo.dispose();
      hoverFillMat.dispose();
      hoverBorderGeo.dispose();
      hoverBorderMat.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-10 h-full w-full ${touchRotateMode ? "touch-none" : "touch-pan-y"}`}
      aria-label="Interactive 3D thermal printer with textured website paper. Drag to rotate. Scroll to print. Click the power button to auto-print."
    />
  );
}
