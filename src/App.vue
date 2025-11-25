<script setup lang="ts">
import BackgroundAnim from "./components/BackgroundAnim.vue";
import HomeSection from "./components/HomeSection.vue";
</script>
<template>
  <BackgroundAnim />
  <div class="content">
    <HomeSection />
  </div>
</template>

<style>
.content {
  position: relative;
  z-index: 1;
  color: white;
}
h2,
h3,
h4,
p,
span {
  color: rgb(148 163 184);
}
</style>
