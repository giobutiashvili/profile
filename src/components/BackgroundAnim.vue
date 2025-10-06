<template>
  <canvas ref="canvasEl"></canvas>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";

// 1️⃣ Canvas reference
const canvasEl = ref<HTMLCanvasElement | null>(null);

// 2️⃣ Cell interface
interface Cell {
  x: number;
  y: number;
  opacity: number;
  size: number;
}

// 3️⃣ Variables
let activeCells: Cell[] = [];
const cellSize = 40;
let ctx: CanvasRenderingContext2D;
let width: number;
let height: number;

// 4️⃣ Mouse tracking
function onMouseMove(e: MouseEvent) {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  const cellX = Math.floor(mouseX / cellSize) * cellSize;
  const cellY = Math.floor(mouseY / cellSize) * cellSize;

  const exists = activeCells.some((c) => c.x === cellX && c.y === cellY);
  if (!exists) {
    activeCells.push({ x: cellX, y: cellY, opacity: 1, size: cellSize * 0.6 });
  }
}

// 5️⃣ Animation loop
function draw() {
  // Clear canvas with background
  ctx.fillStyle = "rgb(14,26,20)";
  ctx.fillRect(0, 0, width, height);

  activeCells.forEach((cell, index) => {
    // Shadow / glow effect
    ctx.shadowColor = "rgba(0,255,150,0.7)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // Fill style with opacity
    ctx.fillStyle = `rgba(200,200,200,${cell.opacity})`;

    // Pulse / scale effect
    cell.size += (cellSize - cell.size) * 0.05;

    // Draw square centered in cell
    const offset = (cellSize - cell.size) / 2;
    ctx.fillRect(cell.x + offset, cell.y + offset, cell.size, cell.size);

    // Fade out
    cell.opacity -= 0.02;
    if (cell.opacity <= 0) activeCells.splice(index, 1);
  });

  requestAnimationFrame(draw);
}

// 6️⃣ Setup canvas
onMounted(() => {
  const canvas = canvasEl.value!;
  ctx = canvas.getContext("2d")!;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", onMouseMove);

  draw();
});

// 7️⃣ Cleanup
onBeforeUnmount(() => {
  window.removeEventListener("resize", () => {});
  window.removeEventListener("mousemove", onMouseMove);
});
</script>

<style scoped>
canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}
</style>
