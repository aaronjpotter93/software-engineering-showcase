<template>
  <div class="p-4">
    <div class="mb-5">
      <h1 class="display-4 fw-bold text-dark mb-2">Opportunities</h1>
      <p class="text-muted fs-5">Track and manage your sales opportunities.</p>
    </div>
    
    <div class="card">
      <div class="card-body">
        <div class="d-flex align-items-center justify-content-between mb-4">
          <h2 class="h4 fw-semibold text-dark mb-0">Active Opportunities</h2>
          <button class="btn btn-primary">
            Add Opportunity
          </button>
        </div>
        
        <div class="d-flex flex-column gap-3">
          <div v-for="opportunity in opportunities" :key="opportunity.id" class="d-flex align-items-center justify-content-between p-3 bg-light rounded hover-bg-light-subtle" style="transition: background-color 0.2s;">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-circle d-flex align-items-center justify-content-center icon-bg-primary" style="width: 2.5rem; height: 2.5rem;">
                <span class="fw-semibold text-primary">{{ opportunity.probability }}%</span>
              </div>
              <div>
                <h3 class="fw-medium text-dark mb-1">{{ opportunity.name }}</h3>
                <p class="small text-muted mb-0">{{ opportunity.company }}</p>
              </div>
            </div>
            <div class="text-end">
              <p class="h5 fw-semibold text-primary mb-1">{{ opportunity.amount }}</p>
              <span class="badge bg-info-subtle text-info-emphasis">{{ opportunity.stage }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const opportunities = [
  { id: 1, name: 'Enterprise Software License', company: 'Acme Corp', amount: '$250,000', probability: 75, stage: 'Proposal' },
  { id: 2, name: 'Cloud Migration Project', company: 'Tech Solutions', amount: '$180,000', probability: 60, stage: 'Qualification' },
  { id: 3, name: 'Consulting Services', company: 'Global Industries', amount: '$95,000', probability: 40, stage: 'Prospecting' },
]
</script>
