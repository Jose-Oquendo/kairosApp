<script setup>
import { useAuthStore } from '@/stores/auth';
import { RouterLink } from 'vue-router';

const authStore = useAuthStore();
</script>

<template>
  <main class="home-container">
    <div class="container home">
      <section class="hero-section">
          <div class="row align-items-center g-5">
              <div class="col-lg-6">
                  <div class="badge-promo">
                      <i class="bi bi-stars me-2" style="width:16px"></i>
                      Gestión Inteligente de PQRS
                  </div>
                  <h1 class="hero-title">
                      Transforma tu <span>Call Center</span> en un motor de eficiencia.
                  </h1>
                  <p class="hero-subtitle">
                      Centraliza quejas, reclamos y solicitudes en una sola plataforma con seguimiento de SLAs en tiempo real y automatización de respuestas.
                  </p>
                  <div class="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
                      <RouterLink class="btn btn-brand btn-main" to="/login">Empezar <i class="bi bi-arrow-right-circle ms-5"></i></RouterLink>
                  </div>
              </div>
              <div class="col-lg-6">
                  <div class="img-wrapper">
                      <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop"
                            alt="Equipo de trabajo monitoreando métricas"
                            class="img-fluid feature-img">
                  </div>
              </div>
          </div>
      </section>

      <section class="stats-container mt-5">
          <div class="my-3 d-flex flex-wrap gap-4 text-muted justify-content-center justify-content-lg-start">
              <span class="d-flex align-items-center gap-2 small fw-medium text-white">
                  <i class="bi bi-check text-primary" style="width:18px"></i> Cumplimiento Legal
              </span>
              <span class="d-flex align-items-center gap-2 small fw-medium text-white">
                  <i class="bi bi-check text-primary" style="width:18px"></i> Sin Tarjeta de Crédito
              </span>
          </div>
          <div class="stats-card">
              <div class="row g-4 text-center">
                  <div class="col-md-4 stat-item">
                      <h3>-40%</h3>
                      <p class="mb-0">Tiempo de espera promedio</p>
                  </div>
                  <div class="col-md-4 stat-item border-start border-secondary">
                      <h3>98%</h3>
                      <p class="mb-0">Satisfacción del cliente</p>
                  </div>
                  <div class="col-md-4 stat-item border-start border-secondary">
                      <h3>24/7</h3>
                      <p class="mb-0">Monitoreo de SLAs</p>
                  </div>
              </div>
          </div>
      </section>

      <section class="my-5">
          <div class="row justify-content-center text-center mb-5">
              <div class="col-lg-8">
                  <h6 class="text-kr-green fw-bold text-uppercase ls-wide">Capacidades del Sistema</h6>
                  <h3 class="fw-bold mt-2 text-white">Diseñado para Operaciones de Alto Volumen</h3>
              </div>
          </div>

          <div class="row g-4">
              <div class="col-md-4">
                  <div class="info-card shadow">
                      <div class="icon-box">
                          <i class="bi bi-clock-history"></i>
                      </div>
                      <h4 class="fw-bold mb-3">Tiempos de Respuesta</h4>
                      <p class="text-muted mb-0">Alertas visuales y semáforos de prioridad para evitar multas y retrasos legales en cada PQRS.</p>
                  </div>
              </div>
              <div class="col-md-4">
                  <div class="info-card shadow">
                      <div class="icon-box">
                          <i class="bi bi-columns-gap"></i>
                      </div>
                      <h4 class="fw-bold mb-3">Dashboard en Vivo</h4>
                      <p class="text-muted mb-0">Visualiza el flujo de trabajo de cada agente y detecta cuellos de botella antes de que afecten el servicio.</p>
                  </div>
              </div>
              <div class="col-md-4">
                  <div class="info-card shadow">
                      <div class="icon-box">
                          <i class="bi bi-chat-left-text"></i>
                      </div>
                      <h4 class="fw-bold mb-3">Omnicanalidad</h4>
                      <p class="text-muted mb-0">Recibe solicitudes desde web, correo o chat y gestiónalas en un solo lugar con trazabilidad completa.</p>
                  </div>
              </div>
          </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.home {
  text-align: center;
  padding: 1em;
}

body {
    font-family: 'Inter', sans-serif;
    color: var(--text-main);
    line-height: 1.6;
    overflow-x: hidden;
}

/* Navbar Styling */
.navbar {
    background-color: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid #e2e8f0;
    padding: 1rem 0;
}

.navbar-brand {
    font-weight: 800;
    letter-spacing: -0.5px;
    color: var(--kairos-dark) !important;
}

.badge-promo {
    display: inline-flex;
    align-items: center;
    padding: 0.5rem 1.25rem;
    border-radius: 9999px;
    background-color: var(--kairos-light);
    color: var(--kairos-blue);
    font-weight: 600;
    font-size: var(--text-sm);
    margin-bottom: 1.5rem;
    border: 1px solid rgba(37, 99, 235, 0.1);
}

.hero-title {
    font-size: var(--text-xl);
    font-weight: 800;
    line-height: 1.1;
    margin-bottom: 1.5rem;
    color: var(--light);
    letter-spacing: -0.02em;
}

.hero-title span {
    color: var(--kairos-green);
    position: relative;
}

.hero-subtitle {
    font-size: var(--text-md);
    color: var(--text-muted);
    margin-bottom: 2.5rem;
    max-width: 540px;
}

/* Buttons */
.btn-main {
    padding: 0.8rem 2rem;
    font-weight: 600;
    border-radius: 12px;
    transition: all 0.2s ease;
    color: var(--light);
    border-color: var(--light);
}

.btn-brand {
  background-color: var(--kairos-green);
  color: white;
  border: none;
  box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
}

.btn-brand:hover {
    background-color: var(--kairos-blue);
    transform: translateY(-2px);
    color: white;
    box-shadow: 0 10px 15px -3px rgba(37, 99, 235, 0.3);
}

/* Feature Image */
.img-wrapper {
    position: relative;
    z-index: 1;
}

.img-wrapper::before {
    content: "";
    position: absolute;
    width: 47%;
    height: 100%;
    background: var(--kairos-light);
    border-radius: 50%;
    filter: blur(80px);
    z-index: -1;
    top: -7%;
    right: 25%;
}

.feature-img {
    border-radius: 24px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
    border: 8px solid white;
}

/* Stats Section */
.stats-container {
    margin-top: 20px;
    position: relative;
    z-index: 10;
}

.stats-card {
    background: var(--kairos-light);
    color: var(--kairos-dark);
    padding: 3rem;
    border-radius: 24px;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2);
}

.stat-item h3 {
    font-size: var(--text-md);
    font-weight: 800;
    margin-bottom: 0.25rem;
    color: var(--kairos-green);
}

/* Info Cards */
.info-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2.5rem;
    border-radius: 20px;
    background: white;
    border: 1px solid #f1f5f9;
    height: 100%;
    transition: all 0.3s ease;
}

.info-card:hover {
    border-color: var(--kairos-green);
    transform: translateY(-8px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05);
}

.icon-box {
    width: 56px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--kairos-light);
    color: var(--kairos-green);
    border-radius: 14px;
    margin-bottom: 1.5rem;
}

@media (max-width: 991px) {
    .hero-section { padding: 80px 0 40px; text-align: center; }
    .hero-subtitle { margin-left: auto; margin-right: auto; }
    .stats-container { margin-top: 40px; }
    .stat-item { border: none !important; margin-bottom: 1.5rem; }
}
</style>
