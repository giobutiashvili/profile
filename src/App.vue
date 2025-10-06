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
  padding: 40px;
  display: grid;
  place-items: center; /* optional, centralizes content */
}
</style>
