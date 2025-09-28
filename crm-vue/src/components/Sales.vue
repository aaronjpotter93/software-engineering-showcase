<template>
  <div class="p-4">
    <div class="mb-5">
      <h1 class="display-4 fw-bold text-dark mb-2">Sales Tracking</h1>
      <p class="text-muted fs-5">Monitor your sales performance and pipeline.</p>
    </div>
    
    <div class="row g-4">
      <div class="col-12 col-lg-6">
        <div class="card h-100">
          <div class="card-body">
            <h3 class="h5 fw-semibold text-dark mb-3">Sales Overview</h3>
            <div class="d-flex flex-column gap-3">
              <div class="d-flex justify-content-between align-items-center">
                <span class="text-muted">This Month</span>
                <span class="fw-semibold text-success">$125,000</span>
              </div>
              <div class="d-flex justify-content-between align-items-center">
                <span class="text-muted">Last Month</span>
                <span class="fw-semibold text-dark">$98,000</span>
              </div>
              <div class="d-flex justify-content-between align-items-center">
                <span class="text-muted">Target</span>
                <span class="fw-semibold text-primary">$150,000</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="col-12 col-lg-6">
        <div class="card h-100">
          <div class="card-body">
            <h3 class="h5 fw-semibold text-dark mb-3">Top Performers</h3>
            <div class="d-flex flex-column gap-2">
              <div v-for="performer in topPerformers" :key="performer.name" class="d-flex justify-content-between align-items-center">
                <span class="text-dark">{{ performer.name }}</span>
                <span class="fw-semibold text-primary">{{ performer.sales }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const topPerformers = [
  { name: 'John Smith', sales: '$45,000' },
  { name: 'Sarah Johnson', sales: '$38,000' },
  { name: 'Mike Wilson', sales: '$32,000' },
]
</script>
