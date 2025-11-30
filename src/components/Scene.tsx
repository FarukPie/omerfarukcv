"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { OrbitControls, Environment } from "@react-three/drei";

interface SceneProps {
    children: React.ReactNode;
}

export default function Scene({ children }: SceneProps) {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                dpr={[1, 2]}
            >
                <Suspense fallback={null}>
                    {children}
                    <Environment preset="city" />
                    {/* Ambient light for base visibility */}
                    <ambientLight intensity={0.5} />
                </Suspense>
                {/* Controls can be disabled later if we want a static view or custom interaction */}
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    );
}
