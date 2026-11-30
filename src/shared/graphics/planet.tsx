"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { ShaderMaterial } from "three";

const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform float uTime;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0.0, 0.0, 0.0)), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
          mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
      mix(mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
          mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
      f.z
    );
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 samplePosition = normalize(vPosition) * 3.2 + vec3(uTime * 0.02, 0.15, 0.0);
    float field = noise(samplePosition);
    float shore = smoothstep(0.4, 0.55, field);
    vec3 ocean = vec3(0.02, 0.16, 0.26);
    vec3 shallow = vec3(0.08, 0.62, 0.58);
    vec3 land = vec3(0.04, 0.26, 0.22);
    vec3 color = mix(ocean, mix(shallow, land, shore), smoothstep(0.36, 0.5, field));
    float fresnel = pow(1.0 - max(dot(normal, vec3(0.0, 0.0, 1.0)), 0.0), 2.3);
    color += vec3(0.28, 0.82, 0.9) * fresnel;
    gl_FragColor = vec4(color, 1.0);
  }
`;

export function Planet({ radius = 1.35, rings = true }: { radius?: number; rings?: boolean }) {
  const material = useRef<ShaderMaterial>(null);
  const group = useRef<import("three").Group>(null);

  useFrame(({ clock }) => {
    if (material.current) material.current.uniforms.uTime.value = clock.elapsedTime;
    if (group.current) group.current.rotation.y = clock.elapsedTime * 0.05;
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <shaderMaterial
          ref={material}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={{ uTime: { value: 0 } }}
        />
      </mesh>
      <mesh scale={1.06}>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshBasicMaterial color="#8eecff" transparent opacity={0.14} depthWrite={false} />
      </mesh>
      {rings ? (
        <mesh rotation={[1.2, 0.15, 0.35]}>
          <ringGeometry args={[radius * 1.38, radius * 1.72, 128]} />
          <meshBasicMaterial color="#e6d3b0" transparent opacity={0.62} side={2} depthWrite={false} />
        </mesh>
      ) : null}
    </group>
  );
}
