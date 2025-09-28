<template>
  <div class="p-4">
    <div class="mb-5">
      <h1 class="display-4 fw-bold text-dark mb-2">Contracts</h1>
      <p class="text-muted fs-5">Manage customer contracts and agreements.</p>
    </div>
    
    <div class="card">
      <div class="card-body">
        <div class="d-flex align-items-center justify-content-between mb-4">
          <h2 class="h4 fw-semibold text-dark mb-0">Contract Management</h2>
          <button class="btn btn-primary">
            New Contract
          </button>
        </div>
        
        <div class="d-flex flex-column gap-3">
          <div v-for="contract in contracts" :key="contract.id" class="d-flex align-items-center justify-content-between p-3 bg-light rounded hover-bg-light-subtle" style="transition: background-color 0.2s;">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-circle d-flex align-items-center justify-content-center icon-bg-purple" style="width: 2.5rem; height: 2.5rem;">
                <span class="fw-semibold text-white">C{{ contract.number }}</span>
              </div>
              <div>
                <h3 class="fw-medium text-dark mb-1">{{ contract.customer }}</h3>
                <p class="small text-muted mb-0">{{ contract.type }}</p>
              </div>
            </div>
            <div class="text-end">
              <p class="h5 fw-semibold text-primary mb-1">{{ contract.value }}</p>
              <span class="badge bg-success-subtle text-success-emphasis">{{ contract.status }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const contracts = [
  { id: 1, number: '001', customer: 'Acme Corp', type: 'Software License', value: '$250,000', status: 'Active' },
  { id: 2, number: '002', customer: 'Tech Solutions', type: 'Service Agreement', value: '$180,000', status: 'Active' },
  { id: 3, number: '003', customer: 'Global Industries', type: 'Consulting Contract', value: '$95,000', status: 'Expired' },
]
</script>
