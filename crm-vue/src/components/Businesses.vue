<template>
  <div class="p-4">
    <div class="mb-5">
      <h1 class="display-4 fw-bold text-dark mb-2">Businesses</h1>
      <p class="text-muted fs-5">Manage your business accounts and partnerships.</p>
    </div>
    
    <div class="card">
      <div class="card-body">
        <div class="d-flex align-items-center justify-content-between mb-4">
          <h2 class="h4 fw-semibold text-dark mb-0">Business Accounts</h2>
          <button class="btn btn-primary">
            Add Business
          </button>
        </div>
        
        <div class="d-flex flex-column gap-3">
          <div v-for="business in businesses" :key="business.id" class="d-flex align-items-center justify-content-between p-3 bg-light rounded hover-bg-light-subtle" style="transition: background-color 0.2s;">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded d-flex align-items-center justify-content-center icon-bg-secondary" style="width: 3rem; height: 3rem;">
                <span class="fw-bold text-white fs-5">{{ business.initials }}</span>
              </div>
              <div>
                <h3 class="fw-medium text-dark mb-1">{{ business.name }}</h3>
                <p class="small text-muted mb-0">{{ business.industry }}</p>
              </div>
            </div>
            <div class="text-end">
              <p class="small text-muted mb-1">{{ business.size }}</p>
              <span class="badge bg-primary-subtle text-primary-emphasis">{{ business.status }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const businesses = [
  { id: 1, name: 'Acme Corporation', industry: 'Technology', size: '500+ employees', status: 'Active', initials: 'AC' },
  { id: 2, name: 'Tech Solutions Inc', industry: 'Software', size: '100-499 employees', status: 'Active', initials: 'TS' },
  { id: 3, name: 'Global Industries', industry: 'Manufacturing', size: '1000+ employees', status: 'Prospect', initials: 'GI' },
]
</script>
