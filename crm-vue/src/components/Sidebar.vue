<template>
  <aside class="sidebar-custom position-fixed start-0 top-0 h-100" style="width: 18rem; z-index: 1050;">
    <div class="p-4 border-bottom border-white border-opacity-10">
      <h2 class="h3 fw-bold d-flex align-items-center gap-3 text-white mb-1">
        <span class="fs-1">🎮</span>
        MJ Logistics
      </h2>
      <p class="text-white-50 small mb-0">CRM System</p>
    </div>
    
    <nav class="p-3">
      <ul class="nav flex-column">
        <li class="nav-item" v-for="item in navItems" :key="item.path">
          <RouterLink
            :to="item.path"
            class="nav-link d-flex align-items-center gap-3 px-3 py-2"
            :class="{ 'active': $route.path === item.path }"
          >
            <component :is="item.icon" style="width: 1.25rem; height: 1.25rem;" />
            <span>{{ item.label }}</span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  TrendingUp, 
  Target, 
  Ticket, 
  ShoppingCart, 
  FileText, 
  FileSignature, 
  BarChart3 
} from 'lucide-vue-next'

const $route = useRoute()

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/contacts', icon: Users, label: 'Contacts' },
  { path: '/businesses', icon: Building2, label: 'Businesses' },
  { path: '/sales', icon: TrendingUp, label: 'Sales Tracking' },
  { path: '/opportunities', icon: Target, label: 'Opportunities' },
  { path: '/tickets', icon: Ticket, label: 'Ticketing' },
  { path: '/orders', icon: ShoppingCart, label: 'Orders' },
  { path: '/quotes', icon: FileText, label: 'Quotes' },
  { path: '/contracts', icon: FileSignature, label: 'Contracts' },
  { path: '/reports', icon: BarChart3, label: 'Reports' },
]
</script>
