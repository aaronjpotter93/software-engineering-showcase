<template>
  <div class="p-4">
    <div class="mb-5">
      <h1 class="display-4 fw-bold text-dark mb-2">Ticketing</h1>
      <p class="text-muted fs-5">Manage customer support tickets and issues.</p>
    </div>
    
    <div class="card">
      <div class="card-body">
        <div class="d-flex align-items-center justify-content-between mb-4">
          <h2 class="h4 fw-semibold text-dark mb-0">Support Tickets</h2>
          <button class="btn btn-primary">
            Create Ticket
          </button>
        </div>
        
        <div class="d-flex flex-column gap-3">
          <div v-for="ticket in tickets" :key="ticket.id" class="d-flex align-items-center justify-content-between p-3 bg-light rounded hover-bg-light-subtle" style="transition: background-color 0.2s;">
            <div class="d-flex align-items-center gap-3">
              <div :class="`rounded-circle ${getPriorityClass(ticket.priority)}`" style="width: 0.75rem; height: 0.75rem;"></div>
              <div>
                <h3 class="fw-medium text-dark mb-1">{{ ticket.title }}</h3>
                <p class="small text-muted mb-0">{{ ticket.customer }}</p>
              </div>
            </div>
            <div class="text-end">
              <p class="small text-muted mb-1">{{ ticket.status }}</p>
              <span class="small text-muted">{{ ticket.created }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const tickets = [
  { id: 1, title: 'Login Issue', customer: 'john@example.com', priority: 'high', status: 'Open', created: '2 hours ago' },
  { id: 2, title: 'Feature Request', customer: 'sarah@example.com', priority: 'medium', status: 'In Progress', created: '1 day ago' },
  { id: 3, title: 'Billing Question', customer: 'mike@example.com', priority: 'low', status: 'Resolved', created: '3 days ago' },
]

const getPriorityClass = (priority: string) => {
  switch (priority) {
    case 'high': return 'bg-danger'
    case 'medium': return 'bg-warning'
    case 'low': return 'bg-success'
    default: return 'bg-secondary'
  }
}
</script>
