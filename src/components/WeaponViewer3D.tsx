import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Weapon, WeaponDismantlePart } from '../types';
import { 
  RotateCw, Eye, Sparkles, Sliders, Crosshair, 
  ShieldAlert, RefreshCw, Volume2, VolumeX, Wrench, 
  Target, Info, Layers, Zap, Flame, Compass, ChevronRight
} from 'lucide-react';
import { 
  playWeaponSound, 
  playTargetHitSound, 
  playReloadSound,
  playMechanicalCycle,
  playGtaUiSound
} from '../utils/realisticAudio';

interface WeaponViewer3DProps {
  weapon: Weapon;
  onSelectMission?: (missionId: string) => void;
}

interface ShotMark {
  x: number;
  y: number;
  ring: 'bullseye' | 'torso' | 'outer' | 'miss';
  score: number;
}

// Procedural Canvas Texture Generators for Realistic PBR Shading
function generateBrushedSteelTexture(marking?: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Base charcoal gunmetal
  ctx.fillStyle = '#22252a';
  ctx.fillRect(0, 0, 512, 512);

  // Micro-fine brushed scratches
  ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
  for (let i = 0; i < 600; i++) {
    const y = Math.random() * 512;
    const len = 40 + Math.random() * 120;
    const x = Math.random() * 512;
    ctx.fillRect(x, y, len, 1);
  }

  // Darker shadow streaks
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  for (let i = 0; i < 400; i++) {
    const y = Math.random() * 512;
    const len = 30 + Math.random() * 90;
    const x = Math.random() * 512;
    ctx.fillRect(x, y, len, 1);
  }

  // Authentic Stamped Serial & Caliber Markings
  if (marking) {
    ctx.font = 'bold 18px monospace';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fillText(marking, 30, 260);
    ctx.font = '12px monospace';
    ctx.fillStyle = 'rgba(200, 200, 200, 0.18)';
    ctx.fillText('SAN ANDREAS DEFENSE • MIL-SPEC 1992', 30, 285);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function generateWoodGrainTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Warm Russian Birch / Walnut base
  ctx.fillStyle = '#6b3717';
  ctx.fillRect(0, 0, 512, 512);

  // Wavy growth rings
  for (let y = 0; y < 512; y += 3) {
    const darkness = Math.sin(y * 0.05 + Math.sin(y * 0.01) * 3) * 0.5 + 0.5;
    ctx.fillStyle = `rgba(40, 18, 5, ${0.1 + darkness * 0.25})`;
    ctx.fillRect(0, y, 512, 2);
  }

  // Lacquer finish streaks
  ctx.fillStyle = 'rgba(255, 210, 150, 0.06)';
  for (let i = 0; i < 150; i++) {
    const y = Math.random() * 512;
    ctx.fillRect(0, y, 512, 1.5);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function generateKnurledGripTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#17191d';
  ctx.fillRect(0, 0, 128, 128);

  // Diamond checkering pattern
  ctx.strokeStyle = '#0a0b0d';
  ctx.lineWidth = 1.5;
  for (let i = -128; i < 256; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(i + 128, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  return texture;
}

export const WeaponViewer3D: React.FC<WeaponViewer3DProps> = ({ weapon, onSelectMission }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<'inspect' | 'range' | 'fieldstrip'>('inspect');
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [lightPreset, setLightPreset] = useState<'gold' | 'neon' | 'nightvision' | 'studio'>('gold');
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  
  // Ballistics & Firing Range State
  const [currentRounds, setCurrentRounds] = useState<number>(weapon.stats.clipSize);
  const [isReloading, setIsReloading] = useState<boolean>(false);
  const [isFiring, setIsFiring] = useState<boolean>(false);
  const [shotHistory, setShotHistory] = useState<ShotMark[]>([]);
  const [selectedDismantlePart, setSelectedDismantlePart] = useState<WeaponDismantlePart | null>(null);
  const [targetDistanceMeters, setTargetDistanceMeters] = useState<number>(25);

  // Keep Three.js references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const weaponGroupRef = useRef<THREE.Group | null>(null);
  const muzzleLightRef = useRef<THREE.PointLight | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePosition = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Sub-mesh references for Field-Strip animation
  const partMeshesRef = useRef<{
    slide?: THREE.Object3D;
    barrel?: THREE.Object3D;
    magazine?: THREE.Object3D;
    stock?: THREE.Object3D;
    grip?: THREE.Object3D;
    forend?: THREE.Object3D;
  }>({});

  // Reset ammo count when weapon changes
  useEffect(() => {
    setCurrentRounds(weapon.stats.clipSize);
    setShotHistory([]);
    setSelectedDismantlePart(weapon.dismantleParts?.[0] || null);
  }, [weapon]);

  // Initialize Three.js scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080c14);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0.35, 3.1);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Floor Grid
    const gridHelper = new THREE.GridHelper(7, 24, 0x10b981, 0x192336);
    gridHelper.position.y = -0.85;
    scene.add(gridHelper);

    // Muzzle flash point light
    const muzzleLight = new THREE.PointLight(0xffa500, 0, 7);
    muzzleLight.position.set(1.3, 0.05, 0);
    scene.add(muzzleLight);
    muzzleLightRef.current = muzzleLight;

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Auto rotation in inspect mode
      if (weaponGroupRef.current && isRotating && !isDraggingRef.current && viewMode !== 'fieldstrip') {
        weaponGroupRef.current.rotation.y += 0.007;
      }

      // Smooth Field-Strip component separation lerp
      const parts = partMeshesRef.current;
      if (viewMode === 'fieldstrip') {
        if (parts.magazine) parts.magazine.position.y = THREE.MathUtils.lerp(parts.magazine.position.y, -0.65, 0.08);
        if (parts.slide) parts.slide.position.y = THREE.MathUtils.lerp(parts.slide.position.y, 0.35, 0.08);
        if (parts.barrel) parts.barrel.position.x = THREE.MathUtils.lerp(parts.barrel.position.x, 1.25, 0.08);
        if (parts.stock) parts.stock.position.x = THREE.MathUtils.lerp(parts.stock.position.x, -1.0, 0.08);
      } else {
        // Return to natural assembly positions
        if (parts.magazine) parts.magazine.position.y = THREE.MathUtils.lerp(parts.magazine.position.y, parts.magazine.userData.origY ?? 0, 0.1);
        if (parts.slide) parts.slide.position.y = THREE.MathUtils.lerp(parts.slide.position.y, parts.slide.userData.origY ?? 0, 0.1);
        if (parts.barrel) parts.barrel.position.x = THREE.MathUtils.lerp(parts.barrel.position.x, parts.barrel.userData.origX ?? 0, 0.1);
        if (parts.stock) parts.stock.position.x = THREE.MathUtils.lerp(parts.stock.position.x, parts.stock.userData.origX ?? 0, 0.1);
      }

      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newWidth, height: newHeight } = entry.contentRect;
        if (newWidth > 0 && newHeight > 0) {
          camera.aspect = newWidth / newHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(newWidth, newHeight);
        }
      }
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update Lighting Presets
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    // Clear old lights
    const lightsToRemove: THREE.Object3D[] = [];
    scene.traverse((child) => {
      if (child instanceof THREE.Light && child !== muzzleLightRef.current) {
        lightsToRemove.push(child);
      }
    });
    lightsToRemove.forEach((light) => scene.remove(light));

    if (lightPreset === 'gold') {
      const amb = new THREE.AmbientLight(0xffeedd, 1.4);
      const key = new THREE.DirectionalLight(0xf59e0b, 2.8);
      key.position.set(3, 4, 3);
      const rim = new THREE.DirectionalLight(0x10b981, 1.8);
      rim.position.set(-3, -2, -3);
      scene.add(amb, key, rim);
    } else if (lightPreset === 'neon') {
      const amb = new THREE.AmbientLight(0x201535, 1.2);
      const key = new THREE.DirectionalLight(0xd946ef, 3.2);
      key.position.set(3, 3, 2);
      const rim = new THREE.DirectionalLight(0x06b6d4, 3.2);
      rim.position.set(-3, -1, -2);
      scene.add(amb, key, rim);
    } else if (lightPreset === 'nightvision') {
      const amb = new THREE.AmbientLight(0x052e16, 1.8);
      const key = new THREE.DirectionalLight(0x22c55e, 4.0);
      key.position.set(2, 3, 3);
      const rim = new THREE.DirectionalLight(0x15803d, 1.8);
      rim.position.set(-2, -2, -2);
      scene.add(amb, key, rim);
    } else {
      const amb = new THREE.AmbientLight(0xffffff, 1.6);
      const key = new THREE.DirectionalLight(0xffffff, 2.4);
      key.position.set(3, 4, 3);
      const fill = new THREE.DirectionalLight(0x94a3b8, 1.4);
      fill.position.set(-3, 1, 2);
      scene.add(amb, key, fill);
    }
  }, [lightPreset]);

  // Construct Realistic PBR 3D Weapon Model with Component Tagging
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (weaponGroupRef.current) {
      scene.remove(weaponGroupRef.current);
    }

    const group = new THREE.Group();
    weaponGroupRef.current = group;
    partMeshesRef.current = {};

    // Procedural PBR Textures
    const steelTex = generateBrushedSteelTexture(weapon.name.toUpperCase());
    const darkSteelTex = generateBrushedSteelTexture();
    const woodTex = generateWoodGrainTexture();
    const knurledTex = generateKnurledGripTexture();

    const steelMat = new THREE.MeshStandardMaterial({
      map: steelTex,
      roughness: 0.32,
      metalness: 0.88,
      wireframe: isWireframe,
    });

    const darkSteelMat = new THREE.MeshStandardMaterial({
      map: darkSteelTex,
      roughness: 0.38,
      metalness: 0.92,
      wireframe: isWireframe,
    });

    const woodMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.65,
      metalness: 0.08,
      wireframe: isWireframe,
    });

    const gripMat = new THREE.MeshStandardMaterial({
      map: knurledTex,
      roughness: 0.75,
      metalness: 0.15,
      wireframe: isWireframe,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.22,
      metalness: 0.96,
      wireframe: isWireframe,
    });

    switch (weapon.modelType) {
      case 'ak47': {
        // Receiver & Dust Cover
        const receiverGeo = new THREE.BoxGeometry(0.72, 0.17, 0.1);
        const receiver = new THREE.Mesh(receiverGeo, steelMat);
        group.add(receiver);
        partMeshesRef.current.slide = receiver;
        receiver.userData.origY = 0;

        // Curved Banana Magazine (Separable)
        const magGeo = new THREE.BoxGeometry(0.12, 0.36, 0.08);
        const mag = new THREE.Mesh(magGeo, darkSteelMat);
        mag.position.set(0.1, -0.22, 0);
        mag.rotation.z = -0.3;
        mag.userData.origY = -0.22;
        group.add(mag);
        partMeshesRef.current.magazine = mag;

        // Wooden Buttstock (Separable)
        const stockGeo = new THREE.BoxGeometry(0.52, 0.19, 0.09);
        const stock = new THREE.Mesh(stockGeo, woodMat);
        stock.position.set(-0.58, -0.05, 0);
        stock.rotation.z = -0.15;
        stock.userData.origX = -0.58;
        group.add(stock);
        partMeshesRef.current.stock = stock;

        // Wooden Handguard
        const foregripGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.38, 14);
        const foregrip = new THREE.Mesh(foregripGeo, woodMat);
        foregrip.rotation.z = Math.PI / 2;
        foregrip.position.set(0.5, 0.02, 0);
        group.add(foregrip);

        // Barrel & Front Sight (Separable)
        const barrelGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.65, 14);
        const barrel = new THREE.Mesh(barrelGeo, darkSteelMat);
        barrel.rotation.z = Math.PI / 2;
        barrel.position.set(0.8, 0.04, 0);
        barrel.userData.origX = 0.8;
        group.add(barrel);
        partMeshesRef.current.barrel = barrel;

        // Sight Post
        const sightGeo = new THREE.BoxGeometry(0.04, 0.09, 0.02);
        const sight = new THREE.Mesh(sightGeo, darkSteelMat);
        sight.position.set(1.04, 0.1, 0);
        group.add(sight);

        // Pistol Grip
        const gripGeo = new THREE.BoxGeometry(0.08, 0.22, 0.07);
        const grip = new THREE.Mesh(gripGeo, woodMat);
        grip.position.set(-0.18, -0.16, 0);
        grip.rotation.z = -0.35;
        group.add(grip);
        break;
      }

      case 'm4': {
        // Upper & Lower Receiver
        const receiverGeo = new THREE.BoxGeometry(0.68, 0.18, 0.1);
        const receiver = new THREE.Mesh(receiverGeo, darkSteelMat);
        group.add(receiver);
        partMeshesRef.current.slide = receiver;
        receiver.userData.origY = 0;

        // Carry Handle
        const handleGeo = new THREE.BoxGeometry(0.25, 0.09, 0.05);
        const handle = new THREE.Mesh(handleGeo, darkSteelMat);
        handle.position.set(-0.06, 0.14, 0);
        group.add(handle);

        // Straight STANAG Magazine (Separable)
        const magGeo = new THREE.BoxGeometry(0.1, 0.34, 0.07);
        const mag = new THREE.Mesh(magGeo, steelMat);
        mag.position.set(0.12, -0.22, 0);
        mag.userData.origY = -0.22;
        group.add(mag);
        partMeshesRef.current.magazine = mag;

        // Telescopic Stock (Separable)
        const stockGeo = new THREE.BoxGeometry(0.42, 0.17, 0.08);
        const stock = new THREE.Mesh(stockGeo, darkSteelMat);
        stock.position.set(-0.55, -0.02, 0);
        stock.userData.origX = -0.55;
        group.add(stock);
        partMeshesRef.current.stock = stock;

        // Ribbed Handguard Barrel
        const foregripGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.36, 12);
        const foregrip = new THREE.Mesh(foregripGeo, darkSteelMat);
        foregrip.rotation.z = Math.PI / 2;
        foregrip.position.set(0.48, 0.01, 0);
        group.add(foregrip);

        // Barrel & Flash Hider (Separable)
        const barrelGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.65, 12);
        const barrel = new THREE.Mesh(barrelGeo, steelMat);
        barrel.rotation.z = Math.PI / 2;
        barrel.position.set(0.82, 0.01, 0);
        barrel.userData.origX = 0.82;
        group.add(barrel);
        partMeshesRef.current.barrel = barrel;

        // Pistol Grip
        const gripGeo = new THREE.BoxGeometry(0.08, 0.22, 0.07);
        const grip = new THREE.Mesh(gripGeo, gripMat);
        grip.position.set(-0.16, -0.16, 0);
        grip.rotation.z = -0.32;
        group.add(grip);
        break;
      }

      case 'deagle': {
        // Massive Heavy Slide (Separable)
        const slideGeo = new THREE.BoxGeometry(0.68, 0.16, 0.11);
        const slide = new THREE.Mesh(slideGeo, steelMat);
        slide.position.set(0.06, 0.08, 0);
        slide.userData.origY = 0.08;
        group.add(slide);
        partMeshesRef.current.slide = slide;

        // Polygonal Muzzle Crown
        const muzzleGeo = new THREE.BoxGeometry(0.12, 0.15, 0.11);
        const muzzle = new THREE.Mesh(muzzleGeo, darkSteelMat);
        muzzle.position.set(0.42, 0.08, 0);
        group.add(muzzle);

        // Frame
        const frameGeo = new THREE.BoxGeometry(0.48, 0.14, 0.1);
        const frame = new THREE.Mesh(frameGeo, darkSteelMat);
        frame.position.set(-0.02, -0.02, 0);
        group.add(frame);

        // Grip & Knurled Panels
        const gripGeo = new THREE.BoxGeometry(0.14, 0.28, 0.095);
        const grip = new THREE.Mesh(gripGeo, gripMat);
        grip.position.set(-0.16, -0.18, 0);
        grip.rotation.z = -0.28;
        group.add(grip);

        // Magazine (Separable)
        const magGeo = new THREE.BoxGeometry(0.11, 0.3, 0.08);
        const mag = new THREE.Mesh(magGeo, steelMat);
        mag.position.set(-0.14, -0.32, 0);
        mag.rotation.z = -0.28;
        mag.userData.origY = -0.32;
        group.add(mag);
        partMeshesRef.current.magazine = mag;
        break;
      }

      case 'spas12': {
        // Receiver
        const recGeo = new THREE.BoxGeometry(0.65, 0.18, 0.11);
        const rec = new THREE.Mesh(recGeo, darkSteelMat);
        group.add(rec);
        partMeshesRef.current.slide = rec;
        rec.userData.origY = 0;

        // Long Combat Barrel (Separable)
        const barrelGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.85, 14);
        const barrel = new THREE.Mesh(barrelGeo, steelMat);
        barrel.rotation.z = Math.PI / 2;
        barrel.position.set(0.72, 0.04, 0);
        barrel.userData.origX = 0.72;
        group.add(barrel);
        partMeshesRef.current.barrel = barrel;

        // Extended Magazine Tube
        const tubeGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.75, 14);
        const tube = new THREE.Mesh(tubeGeo, darkSteelMat);
        tube.rotation.z = Math.PI / 2;
        tube.position.set(0.68, -0.04, 0);
        group.add(tube);

        // Perforated Shroud
        const shroudGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.42, 12);
        const shroud = new THREE.Mesh(shroudGeo, darkSteelMat);
        shroud.rotation.z = Math.PI / 2;
        shroud.position.set(0.52, 0.04, 0);
        group.add(shroud);

        // Top Folding Stock (Separable)
        const stockGeo = new THREE.BoxGeometry(0.48, 0.06, 0.08);
        const stock = new THREE.Mesh(stockGeo, darkSteelMat);
        stock.position.set(-0.48, 0.1, 0);
        stock.userData.origX = -0.48;
        group.add(stock);
        partMeshesRef.current.stock = stock;
        break;
      }

      case 'shotgun': {
        // Milled Receiver
        const recGeo = new THREE.BoxGeometry(0.55, 0.16, 0.09);
        const rec = new THREE.Mesh(recGeo, steelMat);
        group.add(rec);
        partMeshesRef.current.slide = rec;

        // Smoothbore Barrel (Separable)
        const barrelGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.8, 14);
        const barrel = new THREE.Mesh(barrelGeo, darkSteelMat);
        barrel.rotation.z = Math.PI / 2;
        barrel.position.set(0.65, 0.03, 0);
        barrel.userData.origX = 0.65;
        group.add(barrel);
        partMeshesRef.current.barrel = barrel;

        // Wooden Forend Pump
        const pumpGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.28, 12);
        const pump = new THREE.Mesh(pumpGeo, woodMat);
        pump.rotation.z = Math.PI / 2;
        pump.position.set(0.45, -0.04, 0);
        group.add(pump);

        // Wooden Stock (Separable)
        const stockGeo = new THREE.BoxGeometry(0.58, 0.17, 0.08);
        const stock = new THREE.Mesh(stockGeo, woodMat);
        stock.position.set(-0.52, -0.06, 0);
        stock.rotation.z = -0.15;
        stock.userData.origX = -0.52;
        group.add(stock);
        partMeshesRef.current.stock = stock;
        break;
      }

      case 'sniper': {
        // Heavy Free-Floating Match Receiver
        const recGeo = new THREE.BoxGeometry(0.62, 0.18, 0.1);
        const rec = new THREE.Mesh(recGeo, darkSteelMat);
        group.add(rec);
        partMeshesRef.current.slide = rec;

        // Free-Floating Bull Barrel (Separable)
        const barrelGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.1, 16);
        const barrel = new THREE.Mesh(barrelGeo, steelMat);
        barrel.rotation.z = Math.PI / 2;
        barrel.position.set(0.85, 0.03, 0);
        barrel.userData.origX = 0.85;
        group.add(barrel);
        partMeshesRef.current.barrel = barrel;

        // High-Magnification Scope (Separable)
        const scopeGeo = new THREE.CylinderGeometry(0.045, 0.04, 0.45, 14);
        const scope = new THREE.Mesh(scopeGeo, darkSteelMat);
        scope.rotation.z = Math.PI / 2;
        scope.position.set(0.05, 0.16, 0);
        group.add(scope);

        // Ergonomic Walnut Target Stock (Separable)
        const stockGeo = new THREE.BoxGeometry(0.65, 0.22, 0.09);
        const stock = new THREE.Mesh(stockGeo, woodMat);
        stock.position.set(-0.58, -0.06, 0);
        stock.userData.origX = -0.58;
        group.add(stock);
        partMeshesRef.current.stock = stock;
        break;
      }

      case 'minigun': {
        // 6-Barrel Cluster
        const cluster = new THREE.Group();
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2;
          const bGeo = new THREE.CylinderGeometry(0.02, 0.02, 1.1, 10);
          const b = new THREE.Mesh(bGeo, steelMat);
          b.rotation.z = Math.PI / 2;
          b.position.set(0.45, Math.sin(angle) * 0.1, Math.cos(angle) * 0.1);
          cluster.add(b);
        }
        group.add(cluster);

        // Drive Motor Housing
        const motorGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.5, 16);
        const motor = new THREE.Mesh(motorGeo, darkSteelMat);
        motor.rotation.z = Math.PI / 2;
        motor.position.set(-0.25, 0, 0);
        group.add(motor);
        break;
      }

      default: {
        // Standard Pistol / Handgun
        const slideGeo = new THREE.BoxGeometry(0.52, 0.13, 0.08);
        const slide = new THREE.Mesh(slideGeo, steelMat);
        slide.position.set(0.05, 0.06, 0);
        slide.userData.origY = 0.06;
        group.add(slide);
        partMeshesRef.current.slide = slide;

        const gripGeo = new THREE.BoxGeometry(0.1, 0.24, 0.07);
        const grip = new THREE.Mesh(gripGeo, gripMat);
        grip.position.set(-0.1, -0.1, 0);
        grip.rotation.z = -0.3;
        group.add(grip);

        const magGeo = new THREE.BoxGeometry(0.08, 0.22, 0.06);
        const mag = new THREE.Mesh(magGeo, steelMat);
        mag.position.set(-0.1, -0.22, 0);
        mag.rotation.z = -0.3;
        mag.userData.origY = -0.22;
        group.add(mag);
        partMeshesRef.current.magazine = mag;
        break;
      }
    }

    scene.add(group);
  }, [weapon.modelType, isWireframe]);

  // Mouse & Touch Drag Rotation
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !weaponGroupRef.current) return;
    const deltaX = e.clientX - previousMousePosition.current.x;
    const deltaY = e.clientY - previousMousePosition.current.y;

    weaponGroupRef.current.rotation.y += deltaX * 0.01;
    weaponGroupRef.current.rotation.x += deltaY * 0.01;

    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (!cameraRef.current) return;
    cameraRef.current.position.z = Math.max(1.3, Math.min(5.5, cameraRef.current.position.z + e.deltaY * 0.0025));
  };

  // Ballistic Fire Action & Recoil Physics
  const handleFireRound = (targetArea?: { x: number; y: number }) => {
    if (isFiring || isReloading) return;

    if (currentRounds <= 0) {
      if (audioEnabled) playMechanicalCycle('pistol-slide'); // Dry fire click
      return;
    }

    setIsFiring(true);
    setCurrentRounds((prev) => prev - 1);

    // Play physical modeled gunshot sound
    if (audioEnabled) {
      const isSilenced = weapon.id === 'silenced-9mm';
      playWeaponSound(weapon.modelType, isSilenced);
    }

    // Muzzle flash burst
    if (muzzleLightRef.current) {
      muzzleLightRef.current.intensity = 8.5;
    }

    // Real mechanical recoil animation on 3D mesh
    if (weaponGroupRef.current) {
      const origX = weaponGroupRef.current.position.x;
      const origRotZ = weaponGroupRef.current.rotation.z;
      
      weaponGroupRef.current.position.x -= 0.12;
      weaponGroupRef.current.rotation.z += 0.08;

      setTimeout(() => {
        if (weaponGroupRef.current) {
          weaponGroupRef.current.position.x = origX;
          weaponGroupRef.current.rotation.z = origRotZ;
        }
        if (muzzleLightRef.current) {
          muzzleLightRef.current.intensity = 0;
        }
        setIsFiring(false);
      }, 95);
    }

    // Target ballistic hit simulation
    const accuracyFactor = weapon.stats.accuracy / 100;
    const spreadAngle = (1 - accuracyFactor) * (targetDistanceMeters / 25) * 35; // Spread in mm

    let hitX = targetArea ? targetArea.x : 50;
    let hitY = targetArea ? targetArea.y : 50;

    // Add random ballistic dispersion
    hitX += (Math.random() - 0.5) * spreadAngle;
    hitY += (Math.random() - 0.5) * spreadAngle;
    hitX = Math.max(5, Math.min(95, hitX));
    hitY = Math.max(5, Math.min(95, hitY));

    // Distance from center
    const distFromCenter = Math.hypot(hitX - 50, hitY - 50);
    let ring: 'bullseye' | 'torso' | 'outer' | 'miss' = 'miss';
    let score = 0;

    if (distFromCenter < 8) {
      ring = 'bullseye';
      score = 10;
    } else if (distFromCenter < 22) {
      ring = 'torso';
      score = 8;
    } else if (distFromCenter < 38) {
      ring = 'outer';
      score = 5;
    } else {
      ring = 'miss';
      score = 0;
    }

    if (audioEnabled) {
      setTimeout(() => playTargetHitSound(ring === 'bullseye'), 80);
    }

    setShotHistory((prev) => [
      { x: hitX, y: hitY, ring, score },
      ...prev.slice(0, 19), // Keep last 20 shots
    ]);
  };

  // Reload Action
  const handleReload = () => {
    if (isReloading || currentRounds === weapon.stats.clipSize) return;
    setIsReloading(true);

    if (audioEnabled) playReloadSound();

    setTimeout(() => {
      setCurrentRounds(weapon.stats.clipSize);
      setIsReloading(false);
    }, 900);
  };

  // Reset Camera View
  const handleResetView = () => {
    if (cameraRef.current) cameraRef.current.position.set(0, 0.35, 3.1);
    if (weaponGroupRef.current) {
      weaponGroupRef.current.rotation.set(0, 0, 0);
      weaponGroupRef.current.position.set(0, 0, 0);
    }
  };

  const ballistics = weapon.ballistics;

  return (
    <div id="weapon-3d-viewer-container" className="flex flex-col xl:flex-row gap-6 bg-[#0a0f1c] border border-emerald-900/40 rounded-xl p-5 shadow-2xl relative overflow-hidden">
      {/* Background CRT Scanlines */}
      <div className="absolute inset-0 gta-scanlines opacity-30 pointer-events-none" />

      {/* Main Left Stage: 3D Canvas or Shooting Range */}
      <div className="flex-1 flex flex-col relative min-h-[440px] lg:min-h-[520px] bg-[#060911] border border-slate-800 rounded-lg overflow-hidden">
        {/* Top HUD Spec Header */}
        <div className="absolute top-3 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-gta-menu text-sm tracking-wider text-emerald-400">
              {viewMode === 'range' ? 'AMMU-NATION BALLISTIC FIRING RANGE' : viewMode === 'fieldstrip' ? 'MECHANICAL FIELD-STRIP BLUEPRINT' : '3D ARMORY SPECIFICATION'}
            </span>
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              id="toggle-audio-btn"
              onClick={() => setAudioEnabled(!audioEnabled)}
              className="p-1.5 rounded bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 transition"
              title={audioEnabled ? 'Mute Realistic Audio' : 'Enable Realistic Audio'}
            >
              {audioEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
            </button>
            <span className="text-xs text-slate-400 font-mono bg-slate-900/80 px-2 py-1 rounded border border-slate-800">
              {ballistics?.caliber || weapon.category}
            </span>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="absolute top-12 left-4 z-10 flex items-center gap-1.5 pointer-events-auto bg-slate-950/80 p-1 rounded-lg border border-slate-800">
          <button
            id="view-mode-inspect-btn"
            onClick={() => { setViewMode('inspect'); playGtaUiSound('select'); }}
            className={`px-3 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
              viewMode === 'inspect' ? 'bg-emerald-600 text-black font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" /> 3D Inspect
          </button>

          <button
            id="view-mode-range-btn"
            onClick={() => { setViewMode('range'); playGtaUiSound('select'); }}
            className={`px-3 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
              viewMode === 'range' ? 'bg-amber-500 text-black font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Target className="w-3.5 h-3.5" /> Firing Range
          </button>

          <button
            id="view-mode-fieldstrip-btn"
            onClick={() => { setViewMode('fieldstrip'); setIsRotating(false); playGtaUiSound('select'); }}
            className={`px-3 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
              viewMode === 'fieldstrip' ? 'bg-cyan-500 text-black font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" /> Field-Strip
          </button>
        </div>

        {/* 3D WebGL Canvas Viewport */}
        <div
          ref={mountRef}
          className={`w-full h-full cursor-grab active:cursor-grabbing select-none ${viewMode === 'range' ? 'hidden' : 'block'}`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        />

        {/* Ballistic Firing Range Overlay View */}
        {viewMode === 'range' && (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 select-none relative bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/60 via-[#060911] to-[#04060a]">
            {/* Target Distance Selector */}
            <div className="absolute top-14 right-4 z-10 flex items-center gap-1 text-xs font-mono text-slate-400">
              <span>Distance:</span>
              {[15, 25, 50, 100].map((dist) => (
                <button
                  key={dist}
                  id={`target-dist-${dist}`}
                  onClick={() => setTargetDistanceMeters(dist)}
                  className={`px-2 py-0.5 rounded text-[11px] transition ${
                    targetDistanceMeters === dist ? 'bg-amber-500 text-black font-bold' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {dist}m
                </button>
              ))}
            </div>

            {/* Interactive B-27 Silhouette Target */}
            <div
              id="ballistic-target-board"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                handleFireRound({ x, y });
              }}
              className="relative w-[280px] sm:w-[320px] h-[360px] sm:h-[400px] bg-[#141b29] border-4 border-slate-700 rounded-2xl shadow-2xl cursor-crosshair overflow-hidden group hover:border-emerald-500/60 transition"
            >
              {/* Silhouette Human Body Outline */}
              <div className="absolute inset-x-12 bottom-0 top-10 bg-slate-800/80 rounded-t-full border border-slate-600 flex flex-col items-center justify-center">
                {/* 10-Ring / Bullseye Center */}
                <div className="w-24 h-24 rounded-full border-2 border-dashed border-red-500/50 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-red-600/30 border-2 border-red-500 flex items-center justify-center">
                    <Crosshair className="w-5 h-5 text-red-400 animate-pulse" />
                  </div>
                </div>
                <span className="text-[11px] font-mono text-slate-400 mt-2">B-27 QUALIFICATION</span>
              </div>

              {/* Bullet Hole Marks */}
              {shotHistory.map((shot, idx) => (
                <div
                  key={idx}
                  className="absolute w-3.5 h-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-yellow-300 pointer-events-none animate-in fade-in zoom-in-75 duration-100"
                  style={{
                    left: `${shot.x}%`,
                    top: `${shot.y}%`,
                    backgroundColor: shot.ring === 'bullseye' ? '#ef4444' : '#f59e0b',
                    boxShadow: '0 0 6px rgba(245, 158, 11, 0.8)',
                  }}
                />
              ))}

              {/* Aiming crosshair hint on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none transition text-emerald-400 text-xs font-mono">
                [ CLICK TARGET TO FIRE ]
              </div>
            </div>

            {/* Target Stats & Grouping Analysis */}
            <div className="mt-4 flex items-center gap-6 text-xs font-mono text-slate-400">
              <div>Shots Fired: <strong className="text-white">{shotHistory.length}</strong></div>
              <div>Bullseyes: <strong className="text-red-400">{shotHistory.filter(s => s.ring === 'bullseye').length}</strong></div>
              <div>Torso: <strong className="text-amber-400">{shotHistory.filter(s => s.ring === 'torso').length}</strong></div>
              <div>Accuracy: <strong className="text-emerald-400">
                {shotHistory.length > 0 ? Math.round((shotHistory.filter(s => s.ring !== 'miss').length / shotHistory.length) * 100) : 100}%
              </strong></div>
            </div>
          </div>
        )}

        {/* Bottom Interactive Controls */}
        <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-auto bg-[#080c14]/90 backdrop-blur-md px-3.5 py-2.5 rounded-lg border border-slate-800">
          <div className="flex items-center gap-2">
            {viewMode !== 'range' && (
              <>
                <button
                  id="toggle-rotation-btn"
                  onClick={() => setIsRotating(!isRotating)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
                    isRotating ? 'bg-emerald-600 text-black font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  {isRotating ? 'Spin: ON' : 'Spin: OFF'}
                </button>

                <button
                  id="toggle-wireframe-btn"
                  onClick={() => setIsWireframe(!isWireframe)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
                    isWireframe ? 'bg-amber-500 text-black font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" /> Wireframe
                </button>
              </>
            )}

            {/* Fire Round Button */}
            <button
              id="test-fire-btn"
              onClick={() => handleFireRound()}
              disabled={isFiring || isReloading}
              className="px-4 py-1.5 rounded text-xs font-bold bg-red-600 hover:bg-red-500 active:scale-95 text-white flex items-center gap-1.5 transition shadow-lg shadow-red-900/40 disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {currentRounds > 0 ? `FIRE (${currentRounds}/${weapon.stats.clipSize})` : 'EMPTY (CLICK RELOAD)'}
            </button>

            {/* Reload Button */}
            <button
              id="reload-weapon-btn"
              onClick={handleReload}
              disabled={isReloading || currentRounds === weapon.stats.clipSize}
              className="px-3 py-1.5 rounded text-xs font-semibold bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 flex items-center gap-1.5 transition border border-slate-700 disabled:opacity-40"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isReloading ? 'animate-spin text-emerald-400' : ''}`} />
              Reload
            </button>

            <button
              id="reset-camera-btn"
              onClick={handleResetView}
              className="px-2.5 py-1.5 rounded text-xs text-slate-400 hover:text-white bg-slate-800/80 transition"
              title="Reset 3D Camera"
            >
              Reset
            </button>
          </div>

          {/* Lighting Mode Selector */}
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Sliders className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Lighting:</span>
            {(['gold', 'neon', 'nightvision', 'studio'] as const).map((preset) => (
              <button
                key={preset}
                id={`light-preset-${preset}`}
                onClick={() => setLightPreset(preset)}
                className={`px-2 py-0.5 rounded text-[11px] uppercase transition ${
                  lightPreset === preset
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Realistic Ballistics & Engineering Specs */}
      <div className="w-full xl:w-[440px] flex flex-col justify-between space-y-4">
        <div>
          {/* Header Info */}
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs font-semibold tracking-wider text-emerald-400 uppercase font-mono">
                {weapon.category} • Slot {weapon.slot}
              </span>
              <h2 className="text-2xl lg:text-3xl font-bold font-gta-menu text-white tracking-wide mt-0.5">
                {weapon.name}
              </h2>
              <p className="text-xs text-amber-400 font-mono mt-0.5">
                Real: {weapon.realLifeCounterpart}
              </p>
            </div>

            {weapon.dualWieldable && (
              <span className="px-2.5 py-1 rounded bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-xs font-bold font-mono">
                Hitman Dual-Wield
              </span>
            )}
          </div>

          <p className="text-xs text-slate-300 mt-3 leading-relaxed">
            {weapon.description}
          </p>

          {/* Field-Strip Parts Viewer when in Fieldstrip mode */}
          {viewMode === 'fieldstrip' && weapon.dismantleParts && (
            <div className="mt-4 p-3.5 bg-[#0e1526] border border-cyan-800/40 rounded-xl space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-400 font-mono flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5" /> Component Breakdown
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Select part to inspect</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {weapon.dismantleParts.map((part) => (
                  <button
                    key={part.name}
                    onClick={() => { setSelectedDismantlePart(part); playGtaUiSound('select'); }}
                    className={`px-2 py-1 rounded text-[11px] font-mono transition ${
                      selectedDismantlePart?.name === part.name
                        ? 'bg-cyan-500 text-black font-bold'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    {part.name}
                  </button>
                ))}
              </div>

              {selectedDismantlePart && (
                <div className="mt-2 pt-2 border-t border-slate-800 text-xs space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-cyan-300 font-bold">{selectedDismantlePart.name}</span>
                    <span className="text-slate-400 font-mono">{selectedDismantlePart.material}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-normal">
                    {selectedDismantlePart.description}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Realistic Real-World Ballistics Grid */}
          {ballistics && (
            <div className="mt-4 p-3.5 bg-[#080d18] border border-slate-800 rounded-xl space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 font-mono flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" /> Ballistic & Engineering Specs
                </span>
                <span className="text-[10px] text-slate-500 font-mono">1992 Ordnance Data</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="bg-[#05080f] p-2 rounded border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block">Caliber</span>
                  <span className="text-emerald-300 font-bold text-[11px] truncate block">{ballistics.caliber}</span>
                </div>
                <div className="bg-[#05080f] p-2 rounded border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block">Muzzle Velocity</span>
                  <span className="text-white font-bold text-[11px]">{ballistics.muzzleVelocity}</span>
                </div>
                <div className="bg-[#05080f] p-2 rounded border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block">Kinetic Energy</span>
                  <span className="text-amber-300 font-bold text-[11px]">{ballistics.muzzleEnergyJoules.toLocaleString()} Joules</span>
                </div>
                <div className="bg-[#05080f] p-2 rounded border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block">Effective Range</span>
                  <span className="text-white font-bold text-[11px]">{ballistics.effectiveRange}</span>
                </div>
                <div className="bg-[#05080f] p-2 rounded border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block">Cyclic Rate</span>
                  <span className="text-slate-300 text-[11px]">{ballistics.cyclicRateRpm}</span>
                </div>
                <div className="bg-[#05080f] p-2 rounded border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block">Operating Action</span>
                  <span className="text-slate-300 text-[11px] truncate block">{ballistics.operationAction}</span>
                </div>
              </div>

              {/* 1992 Ammu-Nation Retail Price */}
              <div className="flex items-center justify-between pt-1 border-t border-slate-800/80 text-xs font-mono">
                <span className="text-slate-400">Ammu-Nation Retail:</span>
                <span className="text-emerald-400 font-bold">
                  {ballistics.ammuNationPrice > 0 ? `$${ballistics.ammuNationPrice.toLocaleString()}` : 'Special Military Issue'}
                </span>
                <span className="text-slate-500 text-[11px]">Ammo: {ballistics.ammoBoxCost}</span>
              </div>
            </div>
          )}

          {/* In-Game Stats Progress Bars */}
          <div className="mt-4 space-y-2">
            {[
              { label: 'Damage', val: weapon.stats.damage, color: 'bg-red-500' },
              { label: 'Fire Rate', val: weapon.stats.fireRate, color: 'bg-amber-400' },
              { label: 'Range', val: weapon.stats.range, color: 'bg-blue-400' },
              { label: 'Accuracy', val: weapon.stats.accuracy, color: 'bg-emerald-400' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center justify-between text-xs">
                <span className="w-20 text-slate-400 font-mono">{stat.label}</span>
                <div className="flex-1 mx-3 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${stat.color} rounded-full transition-all duration-300`}
                    style={{ width: `${stat.val}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-slate-300 font-semibold">{stat.val}</span>
              </div>
            ))}
          </div>

          {/* Hitman Skill Benefit */}
          <div className="mt-4 p-3 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-xs">
            <span className="font-bold text-emerald-400 block font-mono">Hitman Skill Benefit:</span>
            <p className="text-emerald-200/90 mt-0.5 leading-relaxed">{weapon.hitmanSkillBenefit}</p>
          </div>
        </div>

        {/* Recommended Missions Synergy */}
        {weapon.recommendedMissions.length > 0 && onSelectMission && (
          <div className="pt-2 border-t border-slate-800">
            <span className="text-xs font-semibold text-slate-400 block font-mono mb-2">
              Recommended for Missions:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {weapon.recommendedMissions.map((missionId) => (
                <button
                  key={missionId}
                  id={`recommended-mission-${missionId}`}
                  onClick={() => { onSelectMission(missionId); playGtaUiSound('select'); }}
                  className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-emerald-400 hover:text-emerald-300 text-xs font-mono flex items-center gap-1 transition"
                >
                  <span>{missionId.replace(/-/g, ' ')}</span>
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
