<template>
  <canvas ref="canvasEl"></canvas>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";

const canvasEl = ref<HTMLCanvasElement | null>(null);

const cellSize = 60;
let ctx: CanvasRenderingContext2D;
let width: number;
let height: number;
let mouseX = 0;
let mouseY = 0;
function onMouseMove(event: MouseEvent) {
  mouseX = event.clientX;
  mouseY = event.clientY;
}

function draw() {
  // შავი ფონი

  ctx.fillStyle = "rgba(15, 23, 42, 1)";
  ctx.fillRect(0, 0, width, height);

  const radius = 290; // რადიუსი – შეგიძლია გააზრდო/დააპატარავო
  const grd = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, radius);

  grd.addColorStop(0, "rgba(30, 43, 70, 0.55)"); // ცენტრი — BG-ს ოდნავ 밝은 ვერსია
  grd.addColorStop(1, "rgba(30, 43, 70, 0)");

  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.arc(mouseX, mouseY, radius, 0, Math.PI * 2);
  ctx.fill();

  // ნელა გაქრობა

  requestAnimationFrame(draw);
}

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

onBeforeUnmount(() => {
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
