"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";

interface NpcSpec {
  id: string;
  name: string;
  location: string;
  x: number;
  z: number;
  color: number;
  greeting: string;
  question: string;
  options: { label: string; feedback: string; points: number }[];
  missionId?: string;
  missionTitle?: string;
}

const NPCS: NpcSpec[] = [
  {
    id: "selam",
    name: "Selam",
    location: "University Campus",
    x: -14,
    z: -10,
    color: 0x5a2347,
    greeting: "Hi! Near the university courtyard, some students are talking about a group chat rumor.",
    question: "If you see someone mocking a classmate in a group chat, what helps most first?",
    options: [
      { label: "Stay calm and say 'That's not okay, stop sharing this.'", feedback: "Great choice! A calm boundary slows down group pile-ons without escalating.", points: 15 },
      { label: "Screenshot and forward it to ask others what happened.", feedback: "Forwarding screenshots spreads the harm further. Never redistribute harmful content.", points: 0 },
    ],
    missionId: "group-chat",
    missionTitle: "Mission 1: The Group Chat",
  },
  {
    id: "beka",
    name: "Beka",
    location: "Community Cafe",
    x: 14,
    z: -10,
    color: 0xb9684a,
    greeting: "Welcome to the Community Cafe! My friends keep saying sharing social passwords proves loyalty.",
    question: "What do you tell Beka about passwords and live location tracking?",
    options: [
      { label: "Trust means respecting privacy—never demand passwords or secret tracking.", feedback: "Exactly! Healthy relationships are built on consent and boundaries, never surveillance.", points: 15 },
      { label: "It's fine if you only check once in a while.", feedback: "Even occasional surveillance violates digital consent and builds distrust.", points: 0 },
    ],
    missionId: "control-challenge",
    missionTitle: "Mission 2: The Control Challenge",
  },
  {
    id: "makeda",
    name: "Makeda",
    location: "Youth Hub",
    x: -14,
    z: 12,
    color: 0x4f6b4e,
    greeting: "Hey, thanks for stopping by the Youth Hub. Someone made a fake account using my photos.",
    question: "How can an ally support Makeda safely?",
    options: [
      { label: "Listen without blame and ask what support she wants.", feedback: "Supportive allies believe the person, avoid victim-blaming, and keep them in control.", points: 15 },
      { label: "Go confront the suspect's friends immediately.", feedback: "Taking over without asking can escalate danger and take away her agency.", points: 0 },
    ],
    missionId: "be-the-ally",
    missionTitle: "Mission 3: Be the Ally",
  },
  {
    id: "hanna",
    name: "Hanna",
    location: "Digital Learning Center",
    x: 14,
    z: 12,
    color: 0x7a3b63,
    greeting: "Welcome to the Digital Learning Center! We help young people lock down their accounts.",
    question: "Which habit best protects your social accounts from unauthorized access?",
    options: [
      { label: "Unique strong passwords + Two-Factor Authentication (2FA).", feedback: "Yes! Combining unique passwords with 2FA blocks most account takeovers.", points: 15 },
      { label: "Using the same easy-to-remember password everywhere.", feedback: "Reusing passwords means one leak puts every account at risk.", points: 0 },
    ],
  },
  {
    id: "abebe",
    name: "Abebe",
    location: "Public Park",
    x: 0,
    z: -18,
    color: 0x2d1124,
    greeting: "Enjoying the Public Park? Prevention starts with everyday respect.",
    question: "What is the fourth stage of the HerShield Prevention Cycle?",
    options: [
      { label: "Support without taking control.", feedback: "Correct! Always center the affected person's own choices and safety.", points: 15 },
      { label: "Take control and decide for them.", feedback: "Even with good intentions, taking away someone's choices reduces their agency.", points: 0 },
    ],
  },
];

export default function HerShieldCityGame() {
  const mountRef = useRef<HTMLDivElement>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const [nearbyNpc, setNearbyNpc] = useState<NpcSpec | null>(null);
  const [activeNpc, setActiveNpc] = useState<NpcSpec | null>(null);
  const [selectedFeedback, setSelectedFeedback] = useState<string | null>(null);
  const [cityPoints, setCityPoints] = useState(0);
  const [talkedIds, setTalkedIds] = useState<string[]>([]);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4ece2);
    scene.fog = new THREE.Fog(0xf4ece2, 35, 80);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 150);

    // Lighting
    const hemi = new THREE.HemisphereLight(0xfff8f0, 0x8fa88c, 1.0);
    scene.add(hemi);
    const dir = new THREE.DirectionalLight(0xffffff, 0.9);
    dir.position.set(18, 28, 16);
    dir.castShadow = true;
    scene.add(dir);

    // Ground & Ethiopian-inspired plaza roads
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(90, 90),
      new THREE.MeshStandardMaterial({ color: 0xdfe8dc })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const roadMat = new THREE.MeshStandardMaterial({ color: 0xe6d7c6 });
    const roadH = new THREE.Mesh(new THREE.PlaneGeometry(70, 5), roadMat);
    roadH.rotation.x = -Math.PI / 2;
    roadH.position.y = 0.02;
    scene.add(roadH);

    const roadV = new THREE.Mesh(new THREE.PlaneGeometry(5, 70), roadMat);
    roadV.rotation.x = -Math.PI / 2;
    roadV.position.y = 0.02;
    scene.add(roadV);

    // Central plaza circle
    const plaza = new THREE.Mesh(
      new THREE.CircleGeometry(6, 32),
      new THREE.MeshStandardMaterial({ color: 0xf0a98a })
    );
    plaza.rotation.x = -Math.PI / 2;
    plaza.position.y = 0.03;
    scene.add(plaza);

    // 5 Landmarks
    const addBuilding = (x: number, z: number, w: number, h: number, d: number, color: number) => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ color })
      );
      mesh.position.set(x, h / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
    };

    // University Campus
    addBuilding(-18, -14, 7, 5, 6, 0x5a2347);
    // Community Cafe
    addBuilding(18, -14, 6, 3.8, 5, 0xb9684a);
    // Youth Hub
    addBuilding(-18, 16, 7, 4.2, 6, 0x4f6b4e);
    // Digital Learning Center
    addBuilding(18, 16, 6.5, 4.8, 5.5, 0x7a3b63);
    // Public Park trees
    const addTree = (x: number, z: number) => {
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.35, 2, 8),
        new THREE.MeshStandardMaterial({ color: 0x6b4423 })
      );
      trunk.position.set(x, 1, z);
      scene.add(trunk);
      const crown = new THREE.Mesh(
        new THREE.SphereGeometry(1.4, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0x4f6b4e })
      );
      crown.position.set(x, 2.7, z);
      scene.add(crown);
    };
    addTree(-5, -20);
    addTree(5, -20);
    addTree(-8, 4);
    addTree(8, -4);

    // Player character
    const player = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.45, 0.9, 6, 12),
      new THREE.MeshStandardMaterial({ color: 0x2d1124 })
    );
    body.position.y = 1.0;
    body.castShadow = true;
    player.add(body);
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xf0a98a })
    );
    head.position.y = 1.95;
    player.add(head);
    player.position.set(0, 0, 2);
    scene.add(player);

    // NPCs
    const npcMeshes: { spec: NpcSpec; group: THREE.Group }[] = [];
    for (const npc of NPCS) {
      const g = new THREE.Group();
      const b = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.42, 0.85, 6, 12),
        new THREE.MeshStandardMaterial({ color: npc.color })
      );
      b.position.y = 0.95;
      g.add(b);
      const h = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 14, 14),
        new THREE.MeshStandardMaterial({ color: 0xf8f1e7 })
      );
      h.position.y = 1.85;
      g.add(h);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.8, 1.0, 24),
        new THREE.MeshBasicMaterial({ color: 0x5a2347, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.05;
      g.add(ring);

      g.position.set(npc.x, 0, npc.z);
      scene.add(g);
      npcMeshes.push({ spec: npc, group: g });
    }

    // Camera orbit state
    let yaw = 0;
    let dragging = false;
    let lastX = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      yaw -= (e.clientX - lastX) * 0.008;
      lastX = e.clientX;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      keysRef.current[k] = true;
      if (k === "e") {
        setNearbyNpc((curr) => {
          if (curr) {
            setActiveNpc(curr);
            setSelectedFeedback(null);
          }
          return curr;
        });
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const keys = keysRef.current;
      let moveForward = 0;
      let moveRight = 0;
      if (keys["w"] || keys["arrowup"]) moveForward += 1;
      if (keys["s"] || keys["arrowdown"]) moveForward -= 1;
      if (keys["d"] || keys["arrowright"]) moveRight += 1;
      if (keys["a"] || keys["arrowleft"]) moveRight -= 1;

      if (moveForward !== 0 || moveRight !== 0) {
        const speed = 10 * dt;
        const sin = Math.sin(yaw);
        const cos = Math.cos(yaw);
        const dx = (-sin * moveForward + cos * moveRight) * speed;
        const dz = (-cos * moveForward - sin * moveRight) * speed;
        player.position.x = THREE.MathUtils.clamp(player.position.x + dx, -30, 30);
        player.position.z = THREE.MathUtils.clamp(player.position.z + dz, -30, 30);
        player.rotation.y = Math.atan2(dx, dz);
      }

      // Check nearest NPC
      let closest: NpcSpec | null = null;
      let minDist = 3.6;
      for (const item of npcMeshes) {
        const dist = player.position.distanceTo(item.group.position);
        if (dist < minDist) {
          minDist = dist;
          closest = item.spec;
        }
      }
      setNearbyNpc((prev) => (prev?.id === closest?.id ? prev : closest));

      // Third-person camera follow
      const camDist = 9;
      const camHeight = 5.5;
      camera.position.set(
        player.position.x + Math.sin(yaw) * camDist,
        player.position.y + camHeight,
        player.position.z + Math.cos(yaw) * camDist
      );
      camera.lookAt(player.position.x, player.position.y + 1.4, player.position.z);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  const handleNpcChoice = async (npc: NpcSpec, opt: { label: string; feedback: string; points: number }) => {
    setSelectedFeedback(opt.feedback);
    if (!talkedIds.includes(npc.id)) {
      setTalkedIds((prev) => [...prev, npc.id]);
    }
    if (opt.points > 0) {
      setCityPoints((p) => p + opt.points);
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "city_npc",
          category: npc.id,
          points: opt.points,
          metadata: { location: npc.location },
        }),
      }).catch(() => {});
    }
  };

  const holdKey = (k: string, down: boolean) => {
    keysRef.current[k] = down;
  };

  return (
    <div className="space-y-4">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e9dfd5] bg-white p-4 shadow-sm">
        <div className="text-xs text-plum-soft">
          <strong className="text-plum-deep">Controls:</strong> Use <kbd className="rounded bg-cream px-1.5 py-0.5 font-mono">WASD</kbd> or Arrow keys to walk, drag mouse to orbit camera, press <kbd className="rounded bg-cream px-1.5 py-0.5 font-mono">E</kbd> near an NPC to talk.
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="rounded-full bg-sage-soft px-3 py-1 text-sage-deep">
            NPCs Met: {talkedIds.length} / {NPCS.length}
          </span>
          <span className="rounded-full bg-plum px-3 py-1 text-cream">
            City XP: {cityPoints}
          </span>
        </div>
      </div>

      {/* 3D Viewport */}
      <div className="relative h-[460px] w-full overflow-hidden rounded-3xl border border-[#e9dfd5] bg-sage-soft shadow-md">
        {webglError ? (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <p className="font-serif text-xl text-plum-deep">3D WebGL unavailable in this browser view</p>
            <p className="mt-2 max-w-md text-sm text-plum-soft">
              You can still talk to all 5 HerShield City characters using the quick-select buttons below.
            </p>
          </div>
        ) : (
          <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        )}

        {/* Nearby NPC Prompt */}
        {nearbyNpc && !activeNpc && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-plum px-5 py-2.5 text-xs font-semibold text-cream shadow-lg">
            <span>Near {nearbyNpc.name} ({nearbyNpc.location}) — </span>
            <button
              type="button"
              onClick={() => {
                setActiveNpc(nearbyNpc);
                setSelectedFeedback(null);
              }}
              className="underline text-peach"
            >
              Press E or Click to Talk
            </button>
          </div>
        )}

        {/* On-screen mobile D-pad */}
        <div className="absolute bottom-4 right-4 grid grid-cols-3 gap-1 rounded-2xl bg-white/85 p-2 shadow backdrop-blur">
          <div />
          <button
            type="button"
            onPointerDown={() => holdKey("w", true)}
            onPointerUp={() => holdKey("w", false)}
            onPointerLeave={() => holdKey("w", false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-cream font-bold text-plum-deep"
          >
            ↑
          </button>
          <div />
          <button
            type="button"
            onPointerDown={() => holdKey("a", true)}
            onPointerUp={() => holdKey("a", false)}
            onPointerLeave={() => holdKey("a", false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-cream font-bold text-plum-deep"
          >
            ←
          </button>
          <button
            type="button"
            onPointerDown={() => holdKey("s", true)}
            onPointerUp={() => holdKey("s", false)}
            onPointerLeave={() => holdKey("s", false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-cream font-bold text-plum-deep"
          >
            ↓
          </button>
          <button
            type="button"
            onPointerDown={() => holdKey("d", true)}
            onPointerUp={() => holdKey("d", false)}
            onPointerLeave={() => holdKey("d", false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-cream font-bold text-plum-deep"
          >
            →
          </button>
        </div>
      </div>

      {/* Quick Teleport / Talk to NPCs */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {NPCS.map((npc) => (
          <button
            key={npc.id}
            type="button"
            onClick={() => {
              setActiveNpc(npc);
              setSelectedFeedback(null);
            }}
            className="rounded-2xl border border-[#e9dfd5] bg-white p-3.5 text-left transition hover:border-plum"
          >
            <p className="font-serif text-base text-plum-deep">{npc.name}</p>
            <p className="text-xs text-sage-deep">{npc.location}</p>
            <p className="mt-2 text-[11px] font-semibold text-plum">
              {talkedIds.includes(npc.id) ? "✓ Spoken" : "Talk →"}
            </p>
          </button>
        ))}
      </div>

      {/* NPC Dialogue Modal */}
      {activeNpc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-plum-deep/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-[#e5dad0] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-sage-deep">{activeNpc.location}</p>
                <h3 className="font-serif text-2xl text-plum-deep">{activeNpc.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveNpc(null)}
                className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-plum-deep"
              >
                ✕
              </button>
            </div>
            <p className="mt-3 rounded-2xl bg-cream p-4 text-sm text-plum-deep">{activeNpc.greeting}</p>
            <p className="mt-4 text-sm font-semibold text-plum-deep">{activeNpc.question}</p>

            <div className="mt-3 space-y-2">
              {activeNpc.options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleNpcChoice(activeNpc, opt)}
                  className="w-full rounded-2xl border border-[#e5dad0] bg-white p-3 text-left text-sm text-plum-deep transition hover:border-plum hover:bg-cream/50"
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {selectedFeedback && (
              <div className="mt-4 rounded-2xl bg-sage-soft p-4 text-sm text-plum-deep">
                {selectedFeedback}
              </div>
            )}

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              {activeNpc.missionId && (
                <Link
                  href={`/missions/${activeNpc.missionId}`}
                  className="rounded-full bg-plum px-5 py-2 text-xs font-semibold text-cream hover:bg-plum-soft"
                >
                  Play {activeNpc.missionTitle} →
                </Link>
              )}
              <button
                type="button"
                onClick={() => setActiveNpc(null)}
                className="rounded-full border border-[#d6c9bd] px-4 py-2 text-xs font-semibold text-plum-deep"
              >
                Back to City
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
