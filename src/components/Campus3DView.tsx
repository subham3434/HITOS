import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Box, ChevronUp, ChevronDown, RotateCcw, Layers } from 'lucide-react';

export const Campus3DView: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [collapsedDock, setCollapsedDock] = useState(false);
  const [selectedBuilding, setSelectedBuilding] = useState('IT Engineering Building');
  const [wireframeMode, setWireframeMode] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Software WebGL guard
    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);
    scene.fog = new THREE.FogExp2(0x0f172a, 0.015);

    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(25, 20, 30);
    camera.lookAt(0, 2, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Studio Environment Lighting
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Lights
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444455, 0.8);
    hemiLight.position.set(0, 50, 0);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(20, 40, 20);
    dirLight.castShadow = !isSoftwareGl;
    scene.add(dirLight);

    // Ground Plane
    const groundGeo = new THREE.PlaneGeometry(100, 100);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8, metalness: 0.2 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Haldia Institute of Technology 3D Campus Buildings Group (Composite 3-12 parts)
    const campusGroup = new THREE.Group();

    // 1. IT Department Building (Hero Subject)
    const itBuildingGroup = new THREE.Group();
    const itBaseMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3, metalness: 0.5, wireframe: wireframeMode });
    const itBody = new THREE.Mesh(new THREE.BoxGeometry(8, 10, 6), itBaseMat);
    itBody.position.set(0, 5, 0);
    itBody.castShadow = true;
    itBody.receiveShadow = true;
    itBuildingGroup.add(itBody);

    // IT Roof structure
    const itRoofMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.2, metalness: 0.7, wireframe: wireframeMode });
    const itRoof = new THREE.Mesh(new THREE.BoxGeometry(8.6, 1, 6.6), itRoofMat);
    itRoof.position.set(0, 10.5, 0);
    itBuildingGroup.add(itRoof);
    itBuildingGroup.position.set(-8, 0, -5);
    campusGroup.add(itBuildingGroup);

    // 2. Central Library Building
    const libGroup = new THREE.Group();
    const libMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4, metalness: 0.3, wireframe: wireframeMode });
    const libBody = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 8, 16), libMat);
    libBody.position.set(0, 4, 0);
    libBody.castShadow = true;
    libGroup.add(libBody);
    libGroup.position.set(10, 0, -4);
    campusGroup.add(libGroup);

    // 3. Admin Block
    const adminGroup = new THREE.Group();
    const adminMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.4, wireframe: wireframeMode });
    const adminBody = new THREE.Mesh(new THREE.BoxGeometry(10, 7, 5), adminMat);
    adminBody.position.set(0, 3.5, 0);
    adminBody.castShadow = true;
    adminGroup.add(adminBody);
    adminGroup.position.set(0, 0, -12);
    campusGroup.add(adminGroup);

    // 4. Student Hostels (Instanced or multiple blocks)
    for (let i = 0; i < 3; i++) {
      const hostelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.5, wireframe: wireframeMode });
      const hostel = new THREE.Mesh(new THREE.BoxGeometry(4, 6, 3), hostelMat);
      hostel.position.set(-12 + i * 10, 3, 10);
      hostel.castShadow = true;
      campusGroup.add(hostel);
    }

    scene.add(campusGroup);

    // Animation Loop
    let animationFrameId: number;
    let angle = 0;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      angle += 0.003;
      camera.position.x = Math.cos(angle) * 35;
      camera.position.z = Math.sin(angle) * 35;
      camera.lookAt(0, 3, 0);
      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      container.innerHTML = '';
    };
  }, [wireframeMode]);

  return (
    <div className="relative w-full h-[650px] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
      {/* 3D Canvas Mount */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top Left Title Badge */}
      <div className="absolute top-6 left-6 bg-slate-900/80 backdrop-blur-md border border-slate-700/60 rounded-xl px-4 py-3 text-white pointer-events-none shadow-lg">
        <h3 className="text-sm font-bold tracking-tight">Haldia Institute of Technology 3D Campus</h3>
        <p className="text-xs text-blue-400">Information Technology Department & Student Hub</p>
      </div>

      {/* Collapsible Bottom Control Dock */}
      <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-xl transition-all duration-300 z-20 ${
        collapsedDock ? 'translate-y-24 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}>
        <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-4 shadow-2xl text-white flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Campus Explorer Controls</span>
            <button 
              onClick={() => setCollapsedDock(true)}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
            >
              Hide Controls <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <button 
              onClick={() => setSelectedBuilding('IT Engineering Building')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedBuilding === 'IT Engineering Building' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              IT Building
            </button>
            <button 
              onClick={() => setSelectedBuilding('Central Library')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedBuilding === 'Central Library' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Library
            </button>
            <button 
              onClick={() => setWireframeMode(!wireframeMode)}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 flex items-center justify-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5 text-blue-400" /> {wireframeMode ? 'Solid View' : 'Wireframe'}
            </button>
          </div>
        </div>
      </div>

      {/* Expand Dock Button when collapsed */}
      {collapsedDock && (
        <button 
          onClick={() => setCollapsedDock(false)}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2 z-20 transition-all"
        >
          Show Campus Controls <ChevronUp className="w-4 h-4" />
        </button>
      )}

      {/* Building Interior / Department Inspection Modal */}
      {selectedBuilding && (
        <div className="absolute top-6 right-6 w-80 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-5 shadow-2xl text-white z-20 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h4 className="text-sm font-bold text-blue-400">{selectedBuilding}</h4>
            <span className="text-[10px] bg-blue-600/30 text-blue-300 px-2 py-0.5 rounded-full font-semibold">HIT Haldia</span>
          </div>
          <div className="text-xs space-y-2 text-slate-300">
            <p><strong>Floors:</strong> Ground + 4 Storeys</p>
            <p><strong>Key Facilities:</strong></p>
            <ul className="list-disc pl-4 space-y-1 text-slate-400">
              <li>Advanced AI & Machine Learning Lab</li>
              <li>Cloud Computing & DevOps Cluster</li>
              <li>Department Library & Seminar Hall</li>
              <li>Faculty Research Chambers</li>
            </ul>
          </div>
          <button 
            onClick={() => alert(`Inspecting interior floor plan of ${selectedBuilding}... All systems operational.`)}
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
          >
            Explore Interior Labs
          </button>
        </div>
      )}
    </div>
  );
};
