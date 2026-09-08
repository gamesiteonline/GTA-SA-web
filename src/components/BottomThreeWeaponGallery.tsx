import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Crosshair, Rotate3D, Sparkles } from 'lucide-react';
import { Weapon } from '../types';

export function BottomThreeWeaponGallery({ weapons }: { weapons: Weapon[] }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const [selectedId, setSelectedId] = useState(weapons[0]?.id || 'ak-47');
  const selected = weapons.find(item => item.id === selectedId) || weapons[0];
  const drag = useRef({ active: false, x: 0 });
  useEffect(() => {
    const mount = mountRef.current; if (!mount) return;
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0x050a10);
    const camera = new THREE.PerspectiveCamera(38, mount.clientWidth / mount.clientHeight, .1, 100); camera.position.set(0, .4, 5.5);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(mount.clientWidth, mount.clientHeight); mount.replaceChildren(renderer.domElement);
    const group = new THREE.Group(); groupRef.current = group; scene.add(group);
    const grid = new THREE.GridHelper(9, 28, 0x1de9a6, 0x173a47); grid.position.y = -1.15; scene.add(grid);
    scene.add(new THREE.HemisphereLight(0xa7ffe7, 0x05060b, 1.7)); const key = new THREE.DirectionalLight(0x20e6a0, 3); key.position.set(3, 4, 3); scene.add(key); const rim = new THREE.PointLight(0xd946ef, 16, 8); rim.position.set(-3, 1, -2); scene.add(rim);
    const metal = new THREE.MeshStandardMaterial({ color: 0x252d35, metalness: .92, roughness: .22 }); const dark = new THREE.MeshStandardMaterial({ color: 0x101417, metalness: .5, roughness: .5 }); const wood = new THREE.MeshStandardMaterial({ color: 0x7a3e1e, roughness: .45 });
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(.12, .14, 2.5, 24), metal); barrel.rotation.z = Math.PI / 2; barrel.position.x = .8; group.add(barrel);
    const receiver = new THREE.Mesh(new THREE.BoxGeometry(1.55, .42, .38), metal); receiver.position.x = -.35; group.add(receiver);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(.35, .95, .35), dark); grip.position.set(-.65, -.62, 0); grip.rotation.z = -.18; group.add(grip);
    const stock = new THREE.Mesh(new THREE.BoxGeometry(1.05, .32, .35), wood); stock.position.set(-1.45, .02, 0); stock.rotation.z = .05; group.add(stock);
    const mag = new THREE.Mesh(new THREE.BoxGeometry(.3, .8, .3), dark); mag.position.set(-.1, -.55, 0); mag.rotation.z = -.18; group.add(mag);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, .012, 8, 96), new THREE.MeshBasicMaterial({ color: 0x1de9a6, transparent: true, opacity: .55 })); ring.rotation.x = Math.PI / 2; ring.position.y = -1.1; scene.add(ring);
    const clock = new THREE.Clock(); let raf = 0; const animate = () => { raf = requestAnimationFrame(animate); const t = clock.getElapsedTime(); if (!drag.current.active) group.rotation.y += .006; group.position.y = Math.sin(t * 1.2) * .05; ring.rotation.z += .003; renderer.render(scene, camera); }; animate();
    const resize = () => { const { clientWidth, clientHeight } = mount; camera.aspect = clientWidth / clientHeight; camera.updateProjectionMatrix(); renderer.setSize(clientWidth, clientHeight); }; const observer = new ResizeObserver(resize); observer.observe(mount);
    const down = (event: PointerEvent) => { drag.current = { active: true, x: event.clientX }; mount.setPointerCapture(event.pointerId); }; const move = (event: PointerEvent) => { if (!drag.current.active) return; group.rotation.y += (event.clientX - drag.current.x) * .012; drag.current.x = event.clientX; }; const up = () => { drag.current.active = false; }; mount.addEventListener('pointerdown', down); mount.addEventListener('pointermove', move); mount.addEventListener('pointerup', up); mount.addEventListener('pointerleave', up);
    return () => { cancelAnimationFrame(raf); observer.disconnect(); mount.removeEventListener('pointerdown', down); mount.removeEventListener('pointermove', move); mount.removeEventListener('pointerup', up); mount.removeEventListener('pointerleave', up); renderer.dispose(); };
  }, [selectedId]);
  return <section className="bottom-three-gallery"><div className="three-gallery-heading"><div><div className="section-kicker"><Sparkles size={14} /> THREE.JS WEAPONS LAB</div><h2 className="text-3xl font-bold text-white mt-1">San Andreas Arsenal // 3D Bay</h2><p className="text-slate-400 text-sm mt-1 max-w-2xl">A second interactive weapons bay at the bottom of the compendium. Drag the model to rotate it, or choose a weapon profile to change the material readout.</p></div><div className="three-badge"><Rotate3D size={16} /> DRAG TO ROTATE</div></div><div className="three-gallery-body"><div ref={mountRef} className="three-gallery-canvas" aria-label="Interactive Three.js weapon model" /><aside className="three-gallery-rail"><div className="eyebrow">LOADOUT SELECTOR</div>{weapons.slice(0, 10).map(item => <button key={item.id} onClick={() => setSelectedId(item.id)} className={item.id === selected?.id ? 'selected' : ''}><Crosshair size={14} /><span>{item.name}<small>{item.category}</small></span></button>)}{selected && <div className="three-readout"><b>{selected.name}</b><span>{selected.realLifeCounterpart}</span><span>Damage {selected.stats.damage}% // Range {selected.stats.range}%</span></div>}</aside></div></section>;
}
