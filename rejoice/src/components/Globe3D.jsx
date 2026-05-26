import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Connection points (latitude, longitude, city name)
const connections = [
  // USA to India
  { start: { lat: 37.0902, lon: -95.7129, name: 'USA' }, end: { lat: 20.5937, lon: 78.9629, name: 'India' }, color: '#00ff88' },
  // USA to UK
  { start: { lat: 37.0902, lon: -95.7129, name: 'USA' }, end: { lat: 55.3781, lon: -3.4360, name: 'UK' }, color: '#00d4ff' },
  // India to Singapore
  { start: { lat: 20.5937, lon: 78.9629, name: 'India' }, end: { lat: 1.3521, lon: 103.8198, name: 'Singapore' }, color: '#ff00ff' },
  // UK to Germany
  { start: { lat: 55.3781, lon: -3.4360, name: 'UK' }, end: { lat: 51.1657, lon: 10.4515, name: 'Germany' }, color: '#ffaa00' },
  // Singapore to Australia
  { start: { lat: 1.3521, lon: 103.8198, name: 'Singapore' }, end: { lat: -25.2744, lon: 133.7751, name: 'Australia' }, color: '#00ffff' },
  // USA to Japan
  { start: { lat: 37.0902, lon: -95.7129, name: 'USA' }, end: { lat: 36.2048, lon: 138.2529, name: 'Japan' }, color: '#ff0088' },
];

// Convert lat/lon to 3D coordinates
function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  
  return new THREE.Vector3(x, y, z);
}

// Create smooth parabolic curve
function createCurve(start, end, altitude = 0.4) {
  const startVec = latLonToVector3(start.lat, start.lon, 2);
  const endVec = latLonToVector3(end.lat, end.lon, 2);
  
  const distance = startVec.distanceTo(endVec);
  const midPoint = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
  midPoint.normalize().multiplyScalar(2 + altitude * distance);
  
  const curve = new THREE.QuadraticBezierCurve3(startVec, midPoint, endVec);
  return curve;
}

// Animated connection arc
function ConnectionArc({ start, end, color }) {
  const lineRef = useRef();
  const particleRef = useRef();
  const glowRef = useRef();
  
  const curve = useMemo(() => createCurve(start, end), [start, end]);
  const points = useMemo(() => curve.getPoints(100), [curve]);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const t = (time * 0.15) % 1;
    
    if (particleRef.current) {
      const point = curve.getPoint(t);
      particleRef.current.position.copy(point);
      
      // Pulse effect
      const scale = 1 + Math.sin(time * 3) * 0.3;
      particleRef.current.scale.setScalar(scale);
    }
    
    // Animated line drawing effect
    if (lineRef.current) {
      const drawProgress = (Math.sin(time * 0.5) + 1) / 2;
      lineRef.current.geometry.setDrawRange(0, Math.floor(points.length * drawProgress));
    }
  });
  
  return (
    <group>
      {/* Connection line */}
      <line ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={points.length}
            array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial 
          color={color} 
          transparent 
          opacity={0.6} 
          linewidth={2}
          blending={THREE.AdditiveBlending}
        />
      </line>
      
      {/* Animated particle */}
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshBasicMaterial 
          color={color} 
          transparent
          opacity={0.9}
        />
      </mesh>
      
      {/* Particle glow */}
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial 
          color={color} 
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// Location marker with pulse
function LocationMarker({ lat, lon, color }) {
  const markerRef = useRef();
  const glowRef = useRef();
  const position = useMemo(() => latLonToVector3(lat, lon, 2.02), [lat, lon]);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const pulse = 1 + Math.sin(time * 2) * 0.2;
    
    if (markerRef.current) {
      markerRef.current.scale.setScalar(pulse);
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(pulse * 1.5);
    }
  });
  
  return (
    <group position={position}>
      {/* Core marker */}
      <mesh ref={markerRef}>
        <sphereGeometry args={[0.02, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      
      {/* Glow effect */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshBasicMaterial 
          color={color} 
          transparent 
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// Earth with realistic appearance
function Earth() {
  const earthRef = useRef();
  const cloudsRef = useRef();
  const atmosphereRef = useRef();
  
  // Create textures using canvas (procedural)
  const earthTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    
    // Create gradient for ocean/land
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#0a1929');
    gradient.addColorStop(0.5, '#1a3a52');
    gradient.addColorStop(1, '#0a1929');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add some noise for land masses
    for (let i = 0; i < 5000; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 30 + 10;
      ctx.fillStyle = `rgba(34, 139, 34, ${Math.random() * 0.3})`;
      ctx.fillRect(x, y, size, size);
    }
    
    return new THREE.CanvasTexture(canvas);
  }, []);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (earthRef.current) {
      earthRef.current.rotation.y = time * 0.05;
    }
    
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = time * 0.06;
    }
  });
  
  return (
    <group>
      {/* Main Earth sphere */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial
          map={earthTexture}
          roughness={0.9}
          metalness={0.1}
          emissive="#0a1929"
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Clouds layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[2.01, 64, 64]} />
        <meshStandardMaterial
          transparent
          opacity={0.15}
          color="#ffffff"
          roughness={1}
          metalness={0}
        />
      </mesh>
      
      {/* Atmosphere glow */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[2.15, 64, 64]} />
        <meshBasicMaterial
          color="#4a9eff"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Grid overlay */}
      <mesh>
        <sphereGeometry args={[2.005, 32, 32]} />
        <meshBasicMaterial
          color="#00ff88"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>
      
      {/* Connection arcs */}
      {connections.map((conn, idx) => (
        <ConnectionArc
          key={idx}
          start={conn.start}
          end={conn.end}
          color={conn.color}
        />
      ))}
      
      {/* Location markers */}
      {connections.flatMap(conn => [
        <LocationMarker key={`start-${conn.start.name}`} lat={conn.start.lat} lon={conn.start.lon} color={conn.color} />,
        <LocationMarker key={`end-${conn.end.name}`} lat={conn.end.lat} lon={conn.end.lon} color={conn.color} />
      ])}
    </group>
  );
}

// Loading fallback
function Loader() {
  return (
    <mesh>
      <sphereGeometry args={[2, 32, 32]} />
      <meshBasicMaterial color="#1a1a1a" wireframe />
    </mesh>
  );
}

// Main Globe component
export default function Globe3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 3, 5]} intensity={1.5} />
        <pointLight position={[-5, -3, -5]} intensity={0.5} color="#4a9eff" />
        
        {/* Stars background */}
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={0.5}
        />
        
        {/* Earth with suspense fallback */}
        <Suspense fallback={<Loader />}>
          <Earth />
        </Suspense>
        
        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={3}
          maxDistance={8}
          autoRotate
          autoRotateSpeed={0.3}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
          dampingFactor={0.05}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
