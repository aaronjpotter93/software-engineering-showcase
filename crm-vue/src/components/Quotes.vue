<template>
  <div class="p-4">
    <div class="mb-5">
      <h1 class="display-4 fw-bold text-dark mb-2">Quotes</h1>
      <p class="text-muted fs-5">Manage customer quotes and proposals.</p>
    </div>
    
    <div class="card">
      <div class="card-body">
        <div class="d-flex align-items-center justify-content-between mb-4">
          <h2 class="h4 fw-semibold text-dark mb-0">Quote Management</h2>
          <button class="btn btn-primary">
            Create Quote
          </button>
        </div>
        
        <div class="d-flex flex-column gap-3">
          <div v-for="quote in quotes" :key="quote.id" class="d-flex align-items-center justify-content-between p-3 bg-light rounded hover-bg-light-subtle" style="transition: background-color 0.2s;">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-circle d-flex align-items-center justify-content-center icon-bg-blue" style="width: 2.5rem; height: 2.5rem;">
                <span class="fw-semibold text-primary">Q{{ quote.number }}</span>
              </div>
              <div>
                <h3 class="fw-medium text-dark mb-1">{{ quote.customer }}</h3>
                <p class="small text-muted mb-0">{{ quote.description }}</p>
              </div>
            </div>
            <div class="text-end">
              <p class="h5 fw-semibold text-primary mb-1">{{ quote.amount }}</p>
              <span class="badge bg-warning-subtle text-warning-emphasis">{{ quote.status }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const quotes = [
  { id: 1, number: '001', customer: 'Acme Corp', description: 'Enterprise Software License', amount: '$250,000', status: 'Pending' },
  { id: 2, number: '002', customer: 'Tech Solutions', description: 'Cloud Migration Project', amount: '$180,000', status: 'Approved' },
  { id: 3, number: '003', customer: 'Global Industries', description: 'Consulting Services', amount: '$95,000', status: 'Draft' },
]
</script>
