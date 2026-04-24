<template>
  <div class="load">
    <div class="spinner">
        <img :src="rutaImagen">
    </div>
  </div>
</template>

<script setup>
import { libs } from "../../../libs/bl/js/globalConfig.js";
// import { ref } from 'vue';

const rutaImagen = `${libs}/img/icono.png`; 

</script>

<style scoped>
.load {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.spinner {
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top: 4px solid #fff;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>