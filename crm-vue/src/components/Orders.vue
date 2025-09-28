<template>
  <div class="p-4">
    <div class="mb-5">
      <h1 class="display-4 fw-bold text-dark mb-2">Orders</h1>
      <p class="text-muted fs-5">Track customer orders and fulfillment.</p>
    </div>
    
    <div class="card">
      <div class="card-body">
        <div class="d-flex align-items-center justify-content-between mb-4">
          <h2 class="h4 fw-semibold text-dark mb-0">Order Management</h2>
          <button class="btn btn-primary">
            New Order
          </button>
        </div>
        
        <div class="d-flex flex-column gap-3">
          <div v-for="order in orders" :key="order.id" class="d-flex align-items-center justify-content-between p-3 bg-light rounded hover-bg-light-subtle" style="transition: background-color 0.2s;">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-circle d-flex align-items-center justify-content-center icon-bg-green" style="width: 2.5rem; height: 2.5rem;">
                <span class="fw-semibold text-success">#{{ order.number }}</span>
              </div>
              <div>
                <h3 class="fw-medium text-dark mb-1">{{ order.customer }}</h3>
                <p class="small text-muted mb-0">{{ order.items }} items</p>
              </div>
            </div>
            <div class="text-end">
              <p class="h5 fw-semibold text-primary mb-1">{{ order.total }}</p>
              <span class="badge bg-success-subtle text-success-emphasis">{{ order.status }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const orders = [
  { id: 1, number: '1001', customer: 'Acme Corp', items: 3, total: '$2,500', status: 'Shipped' },
  { id: 2, number: '1002', customer: 'Tech Solutions', items: 1, total: '$850', status: 'Processing' },
  { id: 3, number: '1003', customer: 'Global Industries', items: 5, total: '$4,200', status: 'Delivered' },
]
</script>
