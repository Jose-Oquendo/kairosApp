<template>
    <section class="welcome-page">
        <div class="mycard text-center p-4">
            <h1>Bem-vindo ao Kairos!</h1>
            <p>
                Descubra uma nova forma de gerenciar seu tempo e produtividade.
            </p>
            <router-link to="/register" class="btn btn-primary">
                Comece Agora
            </router-link>
        </div>
    </section>
</template>

<script>
export default {
    name: "WelcomePage",
};
</script>

<style scoped>
.welcome-page {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 80vh;
    background: #f5f7fa;
}

</style>