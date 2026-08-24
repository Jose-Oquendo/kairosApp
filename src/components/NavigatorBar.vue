<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const router = useRouter();

async function logout() {
    await authStore.handleLogout();
    await router.push({ name: 'Login' })
};

</script>
<template>
    <transition name="fade" mode="out-in" appear>
        <nav class="mynavbar navbar navbar-expand-lg navbar-dark">
            <div class="container-fluid">
                <a class="navbar-brand mx-4 h1" href="#">Kairos</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="offcanvas offcanvas-end text-bg-dark" tabindex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
                    <div class="offcanvas-header">
                        <h5 class="offcanvas-title" id="offcanvasNavbarLabel">Menú</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                    </div>
                    <div class="offcanvas-body">
                        <ul class="navbar-nav justify-content-end flex-grow-1 pe-3">
                            <template v-if="authStore.isLoggedIn">
                                <li class="nav-item">
                                    <RouterLink class="nav-link" to="/dashboard">Dashboard</RouterLink>
                                </li>
                                <li class="nav-item" v-if="authStore.role === 'Administrador'">
                                    <RouterLink class="nav-link" to="/employees">Empleados</RouterLink>
                                </li>
                                <!-- MÓDULO CLIENTES
                                <li class="nav-item" v-if="['Administrador', 'Supervisor', 'Operador T1'].includes(authStore.role)">
                                    <RouterLink class="nav-link" to="/clients">Clientes CRM</RouterLink>
                                </li>
                                 -->
                                <!-- MÓDULO PQRS: Operaciones Core -->
                                <li class="nav-item dropdown" v-if="['Administrador', 'Supervisor', 'Agente T2'].includes(authStore.role)">
                                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Gestión PQRS
                                    </a>
                                    <ul class="dropdown-menu dropdown-menu-dark">
                                        <li><RouterLink class="dropdown-item" to="/pqrs">Crear Nueva</RouterLink></li>
                                        <li><RouterLink class="dropdown-item" to="/pqrs/report">Informe PQRS</RouterLink></li>
                                    </ul>
                                </li>
                                <li class="nav-item">
                                    <button class="btn nav-link" @click="logout">Salir</button>
                                </li>
                            </template>
                            <template v-else>
                                <li class="nav-item">
                                    <RouterLink class="nav-link active" aria-current="page" href="#" to="/">Inicio</RouterLink>
                                </li>
                                <li class="nav-item">
                                    <RouterLink class="nav-link" to="/login">Entrar</RouterLink>
                                </li>
                            </template>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    </transition>
</template>
<style scoped>
    .mynavbar {
        background-color: var(--kairos-dark);
        color: var(--text-light);
        z-index: 50;
    }
</style>
