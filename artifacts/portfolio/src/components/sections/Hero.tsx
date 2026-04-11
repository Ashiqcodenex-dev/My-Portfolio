import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { createTimeline } from "animejs";

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function inSphere(count: number, radius: number): Float32Array {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * 2 * Math.PI;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = radius * Math.cbrt(Math.random());
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    arr[i * 3 + 2] = r * Math.cos(phi);
  }
  return arr;
}

function ParticleField() {
  const ref = useRef<any>();
  const sphere = useMemo(() => inSphere(1667, 1.5), []);

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#7c3aed"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

function ParticleBackground() {
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    setWebgl(isWebGLAvailable());
  }, []);

  if (webgl === null) return null;

  if (!webgl) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-violet-950/40 via-background to-background" />
    );
  }

  return (
    <Canvas camera={{ position: [0, 0, 1] }}>
      <ParticleField />
    </Canvas>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const nameRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (nameRef.current) {
      const text = nameRef.current.innerText;
      nameRef.current.innerHTML = text.replace(
        /\S/g,
        "<span class='letter inline-block'>$&</span>"
      );

      createTimeline().add(".letter", {
        translateY: [50, 0],
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 1000,
        delay: (_el: Element, i: number) => 300 + 40 * i,
      });
    }
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden"
    >
      {/* 3D Particle Background */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 z-0 pointer-events-none opacity-60"
      >
        <ParticleBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background z-10" />
      </motion.div>

      <div className="container px-6 md:px-12 mx-auto relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-primary font-mono text-sm md:text-base tracking-widest mb-6">
              Hi, my name is
            </p>
          </motion.div>

          <h1
            ref={nameRef}
            className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground leading-[1.1] mb-4 break-words"
          >
            Mohammed Ashiq Kakkat.
          </h1>

          <motion.h2
            className="text-3xl md:text-6xl lg:text-7xl font-bold tracking-tight text-muted-foreground leading-[1.1] mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            I build things for the web.
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Passionate MERN Stack & Web Developer with hands-on experience
            building secure, scalable, and user-focused applications.
            Skilled in JavaScript, React, Node.js, MongoDB, WordPress and Shopify.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 1.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-wrap gap-6 items-center"
          >
            <a
              href="#projects"
              data-testid="button-hero-work"
              className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded bg-primary px-8 font-mono font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:scale-105 active:scale-95"
            >
              <span>Check out my work!</span>
            </a>
            <a
              href="#contact"
              data-testid="button-hero-contact"
              className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded border border-border bg-transparent px-8 font-mono font-medium text-foreground transition-all hover:border-primary hover:text-primary active:scale-95"
            >
              <span>Get in touch</span>
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hidden md:flex absolute bottom-12 left-6 md:left-12 flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <span
          className="text-xs font-mono text-muted-foreground uppercase tracking-widest"
          style={{ writingMode: "vertical-rl" }}
        >
          Scroll
        </span>
        <div className="w-[1px] h-16 bg-border relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full h-1/2 bg-primary"
            animate={{ y: [0, 64] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
