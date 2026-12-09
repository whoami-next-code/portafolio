import * as THREE from "three";

function createCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  return { canvas, ctx };
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  isColor = true,
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (isColor) {
    texture.colorSpace = THREE.SRGBColorSpace;
  }
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function createMineralStoneTexture(): THREE.CanvasTexture {
  const size = 512;
  const { canvas, ctx } = createCanvas(size, size);
  if (!ctx) return finalizeTexture(canvas);

  ctx.fillStyle = "#EAE3D8";
  ctx.fillRect(0, 0, size, size);

  // Deterministic pseudo-random mineral speckles for warm plaster/stone feel
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 4800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const radius = 0.6 + rand() * 2.2;
    const bright = rand() > 0.5;
    ctx.fillStyle = bright
      ? `rgba(255, 250, 242, ${0.03 + rand() * 0.06})`
      : `rgba(176, 162, 142, ${0.03 + rand() * 0.06})`;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle architectural troweled clouding
  for (let i = 0; i < 24; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 48 + rand() * 90;
    const grad = ctx.createRadialGradient(x, y, 4, x, y, r);
    grad.addColorStop(0, "rgba(216, 204, 186, 0.08)");
    grad.addColorStop(1, "rgba(216, 204, 186, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = finalizeTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

export function createMonitorTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(1024, 512);
  if (!ctx) return finalizeTexture(canvas);

  // Dark IDE backdrop
  ctx.fillStyle = "#15161D";
  ctx.fillRect(0, 0, 1024, 512);

  // Top bar
  ctx.fillStyle = "#1D1E27";
  ctx.fillRect(0, 0, 1024, 34);
  ["#FF6B6B", "#FFD93D", "#6BCB77"].forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(22 + idx * 18, 17, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = "#9A98A6";
  ctx.font = "500 13px monospace";
  ctx.fillText("whoami-studio / core.architecture.ts", 96, 22);

  // Left sidebar
  ctx.fillStyle = "#191A22";
  ctx.fillRect(0, 34, 175, 478);
  const files = [
    "src/",
    "  experience/",
    "    Scene.tsx",
    "    CameraRig.ts",
    "  services/",
    "    erp-core.ts",
    "    ai-agents.ts",
    "    commerce.ts",
  ];
  files.forEach((line, idx) => {
    ctx.fillStyle = idx === 2 ? "#B5A8EE" : "#7A7986";
    ctx.fillText(line, 18, 68 + idx * 28);
  });

  // Code area
  const codeLines: Array<Array<[string, string]>> = [
    [
      ["export ", "#8E7CE8"],
      ["async function ", "#6E9BFF"],
      ["createStudioPlatform", "#F4F0E9"],
      ["(config) {", "#9A98A6"],
    ],
    [
      ["  const ", "#8E7CE8"],
      ["architecture", "#E8E5E0"],
      [" = ", "#9A98A6"],
      ["await ", "#8E7CE8"],
      ["initCore", "#6E9BFF"],
      ["({", "#9A98A6"],
    ],
    [
      ["    frontend: ", "#9A98A6"],
      ['"Next.js + WebGL"', "#A6D6B0"],
      [",", "#9A98A6"],
    ],
    [
      ["    systems: ", "#9A98A6"],
      ['["ERP", "CRM", "Ecommerce"]', "#A6D6B0"],
      [",", "#9A98A6"],
    ],
    [
      ["    automation: ", "#9A98A6"],
      ["createAgentPipeline", "#6E9BFF"],
      ["(config.ai),", "#9A98A6"],
    ],
    [["  });", "#9A98A6"]],
    [],
    [
      ["  return ", "#8E7CE8"],
      ["architecture", "#F4F0E9"],
      [".", "#9A98A6"],
      ["deployEdge", "#6E9BFF"],
      ["({ region: ", "#9A98A6"],
      ['"global"', "#A6D6B0"],
      [" });", "#9A98A6"],
    ],
    [["}", "#9A98A6"]],
  ];

  ctx.font = "500 15px monospace";
  codeLines.forEach((tokens, row) => {
    const y = 78 + row * 32;
    ctx.fillStyle = "#484754";
    ctx.fillText(String(row + 1).padStart(2, "0"), 198, y);
    let x = 238;
    tokens.forEach(([text, color]) => {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    });
  });

  // Right telemetry panel
  ctx.fillStyle = "#1B1C25";
  drawRoundedRect(ctx, 735, 54, 265, 430, 14);
  ctx.fill();
  ctx.strokeStyle = "rgba(181, 168, 238, 0.18)";
  ctx.stroke();

  ctx.fillStyle = "#CDBDFF";
  ctx.font = "600 13px monospace";
  ctx.fillText("TELEMETRY // LIVE", 756, 84);

  // Area curve inside monitor right pane
  const grad = ctx.createLinearGradient(0, 110, 0, 250);
  grad.addColorStop(0, "rgba(85, 65, 165, 0.55)");
  grad.addColorStop(1, "rgba(85, 65, 165, 0)");
  ctx.beginPath();
  ctx.moveTo(756, 240);
  ctx.lineTo(756, 195);
  ctx.bezierCurveTo(800, 165, 835, 205, 880, 148);
  ctx.bezierCurveTo(920, 105, 955, 155, 982, 122);
  ctx.lineTo(982, 240);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(756, 195);
  ctx.bezierCurveTo(800, 165, 835, 205, 880, 148);
  ctx.bezierCurveTo(920, 105, 955, 155, 982, 122);
  ctx.strokeStyle = "#8B7BB8";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Mini bars
  for (let i = 0; i < 8; i++) {
    const bh = 28 + ((i * 23) % 72);
    ctx.fillStyle = i % 2 === 0 ? "#5541A5" : "#346EF6";
    drawRoundedRect(ctx, 760 + i * 27, 410 - bh, 16, bh, 4);
    ctx.fill();
  }

  return finalizeTexture(canvas);
}

export function createLaptopTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(1024, 640);
  if (!ctx) return finalizeTexture(canvas);

  // Light architectural ivory screen
  ctx.fillStyle = "#F4F0E9";
  ctx.fillRect(0, 0, 1024, 640);

  // Browser bar
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, 1024, 52);
  ctx.fillStyle = "#202027";
  ctx.font = "bold 18px sans-serif";
  ctx.fillText("WhoAmI", 40, 33);
  ctx.fillStyle = "#5541A5";
  drawRoundedRect(ctx, 860, 12, 124, 28, 14);
  ctx.fill();

  // Hero split inside laptop
  ctx.fillStyle = "#202027";
  ctx.font = "600 38px serif";
  ctx.fillText("Soluciones Digitales", 48, 142);
  ctx.fillText("a Medida.", 48, 190);
  ctx.fillStyle = "#5B5962";
  ctx.font = "18px sans-serif";
  ctx.fillText("Web · Ecommerce · Sistemas ERP · IA", 48, 232);

  // Code card right
  ctx.fillStyle = "#202027";
  drawRoundedRect(ctx, 560, 90, 410, 210, 20);
  ctx.fill();
  ctx.fillStyle = "#CDBDFF";
  ctx.font = "15px monospace";
  ctx.fillText("const studio = WhoAmI.build({", 590, 142);
  ctx.fillStyle = "#F4F0E9";
  ctx.fillText('  ux: "architectural",', 590, 174);
  ctx.fillText('  commerce: "b2b-b2c",', 590, 206);
  ctx.fillText('  scale: "enterprise"', 590, 238);
  ctx.fillStyle = "#CDBDFF";
  ctx.fillText("});", 590, 270);

  // 3 clean bottom cards
  const labels = ["Desarrollo Web", "Sistemas ERP", "Comercio B2B"];
  labels.forEach((label, idx) => {
    const x = 48 + idx * 316;
    ctx.fillStyle = "#FFFFFF";
    drawRoundedRect(ctx, x, 355, 292, 230, 20);
    ctx.fill();
    ctx.strokeStyle = "#DED8CE";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = idx === 1 ? "#5541A5" : "#346EF6";
    drawRoundedRect(ctx, x + 26, 385, 42, 42, 12);
    ctx.fill();

    ctx.fillStyle = "#202027";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(label, x + 26, 468);
    ctx.fillStyle = "#6B6872";
    ctx.fillRect(x + 26, 496, 200, 10);
    ctx.fillStyle = "#E8E5E0";
    ctx.fillRect(x + 26, 520, 150, 10);
  });

  return finalizeTexture(canvas);
}

export function createCodePanelTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(640, 420);
  if (!ctx) return finalizeTexture(canvas);

  ctx.fillStyle = "rgba(232, 229, 224, 0.92)";
  ctx.fillRect(0, 0, 640, 420);

  // Window header
  ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
  ctx.fillRect(0, 0, 640, 38);
  ["#9C98A6", "#B5B1BE", "#CFCBD6"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 18, 19, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  const rows: Array<[string, string]> = [
    ['import { Platform } from "@whoami/core";', "#5541A5"],
    ["", "#202027"],
    ["export const runtime = Platform.create({", "#202027"],
    ['  architecture: "modular-edge",', "#346EF6"],
    ["  integrations: [ERP, CRM, Payments],", "#202027"],
    ["  aiOrchestration: true,", "#5541A5"],
    ["});", "#202027"],
    ["", "#202027"],
    ["await runtime.syncInventory({ live: true });", "#346EF6"],
  ];

  ctx.font = "500 18px monospace";
  rows.forEach(([text, color], i) => {
    ctx.fillStyle = "rgba(32, 32, 39, 0.35)";
    ctx.fillText(String(i + 1).padStart(2, "0"), 24, 82 + i * 34);
    ctx.fillStyle = color;
    ctx.fillText(text, 68, 82 + i * 34);
  });

  return finalizeTexture(canvas);
}

export function createAnalyticsPanelTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(640, 420);
  if (!ctx) return finalizeTexture(canvas);

  ctx.fillStyle = "#202027";
  ctx.fillRect(0, 0, 640, 420);

  // Header
  ctx.fillStyle = "#2A2A34";
  ctx.fillRect(0, 0, 640, 38);
  ctx.fillStyle = "#CDBDFF";
  ctx.font = "500 14px monospace";
  ctx.fillText("SYSTEM ANALYTICS // REALTIME", 24, 24);

  // Cards
  ctx.fillStyle = "#292935";
  drawRoundedRect(ctx, 24, 58, 360, 165, 16);
  ctx.fill();
  drawRoundedRect(ctx, 404, 58, 212, 165, 16);
  ctx.fill();
  drawRoundedRect(ctx, 24, 242, 270, 154, 16);
  ctx.fill();
  drawRoundedRect(ctx, 314, 242, 302, 154, 16);
  ctx.fill();

  // Area curve top-left
  ctx.beginPath();
  ctx.moveTo(46, 198);
  ctx.bezierCurveTo(110, 130, 175, 175, 240, 118);
  ctx.bezierCurveTo(290, 80, 330, 135, 362, 95);
  ctx.strokeStyle = "#8B7BB8";
  ctx.lineWidth = 4;
  ctx.stroke();

  // Donut chart bottom-left
  ctx.beginPath();
  ctx.arc(110, 320, 42, 0, Math.PI * 2);
  ctx.strokeStyle = "#3A3948";
  ctx.lineWidth = 14;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(110, 320, 42, -Math.PI / 2, Math.PI * 0.95);
  ctx.strokeStyle = "#5541A5";
  ctx.lineWidth = 14;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(110, 320, 42, Math.PI * 0.98, Math.PI * 1.45);
  ctx.strokeStyle = "#346EF6";
  ctx.lineWidth = 14;
  ctx.stroke();

  // Bars bottom-right
  for (let i = 0; i < 9; i++) {
    const bh = 26 + ((i * 19) % 76);
    ctx.fillStyle = i > 5 ? "#346EF6" : "#7E6BC4";
    drawRoundedRect(ctx, 340 + i * 28, 372 - bh, 16, bh, 4);
    ctx.fill();
  }

  return finalizeTexture(canvas);
}

export function createAiFlowPanelTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(640, 420);
  if (!ctx) return finalizeTexture(canvas);

  // Soft translucent surface
  ctx.fillStyle = "rgba(244, 240, 233, 0.88)";
  ctx.fillRect(0, 0, 640, 420);

  ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
  ctx.fillRect(0, 0, 640, 36);

  // Connecting curves from central AI hub (320, 220)
  const nodes: Array<[number, number, string]> = [
    [110, 120, "CRM"],
    [110, 220, "ERP"],
    [110, 325, "API"],
    [530, 120, "WEB"],
    [530, 220, "STORE"],
    [530, 325, "FLOW"],
  ];

  ctx.strokeStyle = "#5541A5";
  ctx.lineWidth = 3;
  nodes.forEach(([nx, ny]) => {
    ctx.beginPath();
    ctx.moveTo(320, 220);
    ctx.bezierCurveTo((320 + nx) / 2, 220, (320 + nx) / 2, ny, nx, ny);
    ctx.stroke();
  });

  // Outer nodes
  nodes.forEach(([nx, ny, label]) => {
    ctx.fillStyle = "#FFFFFF";
    drawRoundedRect(ctx, nx - 54, ny - 24, 108, 48, 12);
    ctx.fill();
    ctx.strokeStyle = "rgba(85, 65, 165, 0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#202027";
    ctx.font = "bold 15px monospace";
    ctx.textAlign = "center";
    ctx.fillText(label, nx, ny + 5);
  });

  // Central AI Hub
  ctx.fillStyle = "#5541A5";
  drawRoundedRect(ctx, 266, 184, 108, 72, 18);
  ctx.fill();
  ctx.fillStyle = "#F4F0E9";
  ctx.font = "bold 24px monospace";
  ctx.textAlign = "center";
  ctx.fillText("AI CORE", 320, 228);

  return finalizeTexture(canvas);
}
