<script setup>
  import { RouterView } from 'vue-router';
  import { useMainStore } from '@/stores/main';

  import LoadPage from './components/LoadPage.vue'
  import NavigatorBar from './components/NavigatorBar.vue'

  const mainStore = useMainStore();

</script>

<template>
  <header>
    <NavigatorBar></NavigatorBar>
  </header>
  <LoadPage v-if="mainStore.load"></LoadPage>
  <RouterView />
  <footer class="py-5 bg-light">
      <div class="container text-center">
          <div class="navbar-brand mb-4 d-block">KAIROS</div>
          <p class="text-muted small">Optimización de atención al cliente bajo estándares internacionales.</p>
          <hr class="my-4 opacity-25">
          <p class="text-muted x-small mb-0">© 2025 Kairos PQRS Solution. Diseñado para Call Centers de Élite.</p>
      </div>
  </footer>
</template>
<style>
</style>
