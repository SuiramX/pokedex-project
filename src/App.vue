<template>
  <nav class="main-nav">
    <div class="nav-content">
      <router-link to="/" class="logo">Poké<span>App</span></router-link>
      <div class="links">
        <router-link to="/" class="nav-link">Pokédex</router-link>
        <router-link to="/pokemon/1" class="nav-link">Détails Test</router-link>
      </div>
    </div>
  </nav>

  <router-view v-slot="{ Component }">
    <transition name="fade" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<style>
/* Style global (garder tes variables :root ici) */
:root { --bg-app: #f5f7fa; --primary: #ff3f34; }
body { margin: 0; font-family: 'Inter', sans-serif; background: var(--bg-app); }

.main-nav {
  background: white;
  padding: 15px 0;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  position: sticky; top: 0; z-index: 100;
}
.nav-content {
  max-width: 1200px; margin: 0 auto; display: flex;
  justify-content: space-between; align-items: center; padding: 0 20px;
}
.logo { font-weight: 900; font-size: 1.5rem; text-decoration: none; color: #333; }
.logo span { color: var(--primary); }
.nav-link {
  text-decoration: none; color: #666; font-weight: 600;
  margin-left: 20px; padding: 8px 16px; border-radius: 10px; transition: 0.3s;
}
.router-link-active:not(.logo) { background: var(--primary); color: white; }

/* Transition entre les pages */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>