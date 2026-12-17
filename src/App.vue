<script setup>
import { computed, defineAsyncComponent } from 'vue';
import { useRoute } from 'vue-router';
import MainLayout from './layouts/MainLayout.vue';
import { Analytics } from '@vercel/analytics/vue';

const AdminLayout = defineAsyncComponent(() => import('./layouts/AdminLayout.vue'));

const route = useRoute();
const layouts = {
  MainLayout,
  AdminLayout
};

const layout = computed(() => {
  return layouts[route.meta.layout] || MainLayout;
});
</script>

<template>
  <Analytics />
  <div id="app">
    <component :is="layout">
      <router-view />
    </component>
  </div>
</template>

<style>
/* Global reset or shared styles can go here */
</style>

