<template>
  <div class="p-4">
    <!-- Header -->
    <div class="mb-5">
      <h1 class="display-4 fw-bold text-dark mb-2">Dashboard</h1>
      <p class="text-muted fs-5">Welcome back! Here's what's happening with your business today.</p>
    </div>

    <!-- Metrics Grid -->
    <div class="row g-4 mb-5">
      <div class="col-12 col-md-6 col-lg-3" v-for="metric in metrics" :key="metric.title">
        <div class="metric-card h-100">
          <div class="d-flex align-items-center gap-3">
            <div class="p-3 icon-bg-primary rounded">
              <component :is="metric.icon" style="width: 1.5rem; height: 1.5rem; color: var(--primary-600);" />
            </div>
            <div class="flex-fill">
              <h3 class="small fw-medium text-muted mb-1">{{ metric.title }}</h3>
              <p class="h3 fw-bold text-dark mb-1">{{ metric.value }}</p>
              <span :class="`small ${
                metric.changeType === 'positive' ? 'text-success' : 'text-danger'
              }`">
                {{ metric.change }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="row g-4">
      <!-- Sales Pipeline -->
      <div class="col-12 col-lg-6">
        <div class="card h-100">
          <div class="card-body">
            <h3 class="h5 fw-semibold text-dark mb-3">Sales Pipeline</h3>
            <div class="d-flex flex-column gap-3">
              <div 
                v-for="stage in pipelineStages" 
                :key="stage.stage" 
                class="d-flex align-items-center justify-content-between p-3 bg-light rounded hover-bg-light-subtle"
                style="cursor: pointer; transition: background-color 0.2s;"
              >
                <div class="d-flex align-items-center gap-3">
                  <h4 class="fw-medium text-dark mb-0">{{ stage.stage }}</h4>
                  <span class="badge bg-primary-subtle text-primary-emphasis px-2 py-1 rounded-pill">
                    {{ stage.count }}
                  </span>
                </div>
                <div class="h5 fw-semibold text-primary mb-0">
                  {{ stage.value }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activities -->
      <div class="col-12 col-lg-6">
        <div class="card h-100">
          <div class="card-body">
            <h3 class="h5 fw-semibold text-dark mb-3">Recent Activities</h3>
            <div class="d-flex flex-column gap-3">
              <div 
                v-for="activity in recentActivities" 
                :key="activity.text" 
                class="d-flex align-items-start gap-3 p-3 hover-bg-light-subtle rounded"
                style="cursor: pointer; transition: background-color 0.2s;"
              >
                <div class="p-2 bg-light rounded">
                  <component :is="activity.icon" style="width: 1rem; height: 1rem; color: var(--gray-600);" />
                </div>
                <div class="flex-fill">
                  <p class="small text-dark mb-1">{{ activity.text }}</p>
                  <span class="small text-muted">{{ activity.time }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { 
  Users, 
  Building2, 
  DollarSign, 
  Ticket, 
  Phone,
  Mail,
  Calendar
} from 'lucide-vue-next'

const metrics = [
  {
    icon: Users,
    title: 'Total Contacts',
    value: '2,847',
    change: '+12% this month',
    changeType: 'positive'
  },
  {
    icon: Building2,
    title: 'Active Businesses',
    value: '1,234',
    change: '+8% this month',
    changeType: 'positive'
  },
  {
    icon: DollarSign,
    title: 'Pipeline Value',
    value: '$4.2M',
    change: '+23% this month',
    changeType: 'positive'
  },
  {
    icon: Ticket,
    title: 'Open Tickets',
    value: '156',
    change: '+5% this week',
    changeType: 'negative'
  }
]

const pipelineStages = [
  { stage: 'Prospecting', count: 45, value: '$890K' },
  { stage: 'Qualification', count: 32, value: '$1.2M' },
  { stage: 'Proposal', count: 28, value: '$1.8M' },
  { stage: 'Negotiation', count: 15, value: '$2.1M' },
  { stage: 'Closed Won', count: 12, value: '$3.5M' }
]

const recentActivities = [
  {
    icon: Phone,
    text: 'Call with Epic Games - Discussed partnership opportunities',
    time: '2 hours ago'
  },
  {
    icon: Mail,
    text: 'Quote sent to Activision Blizzard - $250K deal',
    time: '4 hours ago'
  },
  {
    icon: Calendar,
    text: 'Meeting scheduled with Ubisoft - Product demo',
    time: '1 day ago'
  }
]
</script>
