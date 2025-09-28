import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../components/Dashboard.vue'
import Contacts from '../components/Contacts.vue'
import Businesses from '../components/Businesses.vue'
import Sales from '../components/Sales.vue'
import Opportunities from '../components/Opportunities.vue'
import Tickets from '../components/Tickets.vue'
import Orders from '../components/Orders.vue'
import Quotes from '../components/Quotes.vue'
import Contracts from '../components/Contracts.vue'
import Reports from '../components/Reports.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/dashboard'
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: Dashboard
    },
    {
      path: '/contacts',
      name: 'contacts',
      component: Contacts
    },
    {
      path: '/businesses',
      name: 'businesses',
      component: Businesses
    },
    {
      path: '/sales',
      name: 'sales',
      component: Sales
    },
    {
      path: '/opportunities',
      name: 'opportunities',
      component: Opportunities
    },
    {
      path: '/tickets',
      name: 'tickets',
      component: Tickets
    },
    {
      path: '/orders',
      name: 'orders',
      component: Orders
    },
    {
      path: '/quotes',
      name: 'quotes',
      component: Quotes
    },
    {
      path: '/contracts',
      name: 'contracts',
      component: Contracts
    },
    {
      path: '/reports',
      name: 'reports',
      component: Reports
    }
  ]
})

export default router
