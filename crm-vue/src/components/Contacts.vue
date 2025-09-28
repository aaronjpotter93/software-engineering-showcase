<template>
  <div class="p-4">
    <div class="mb-5">
      <h1 class="display-4 fw-bold text-dark mb-2">Contacts</h1>
      <p class="text-muted fs-5">Manage your customer contacts and relationships.</p>
    </div>
    
    <div class="card">
      <div class="card-body">
        <div class="d-flex align-items-center justify-content-between mb-4">
          <h2 class="h4 fw-semibold text-dark mb-0">Contact List</h2>
          <button class="btn btn-primary">
            Add Contact
          </button>
        </div>
        
        <div class="d-flex flex-column gap-3">
          <div v-for="contact in contacts" :key="contact.id" class="d-flex align-items-center justify-content-between p-3 bg-light rounded hover-bg-light-subtle" style="transition: background-color 0.2s;">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-circle d-flex align-items-center justify-content-center icon-bg-primary" style="width: 2.5rem; height: 2.5rem;">
                <span class="fw-semibold text-primary">{{ contact.initials }}</span>
              </div>
              <div>
                <h3 class="fw-medium text-dark mb-1">{{ contact.name }}</h3>
                <p class="small text-muted mb-0">{{ contact.email }}</p>
              </div>
            </div>
            <div class="text-end">
              <p class="small text-muted mb-1">{{ contact.company }}</p>
              <span class="badge bg-success-subtle text-success-emphasis">{{ contact.status }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const contacts = [
  { id: 1, name: 'John Smith', email: 'john@example.com', company: 'Acme Corp', status: 'Active', initials: 'JS' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah@example.com', company: 'Tech Solutions', status: 'Active', initials: 'SJ' },
  { id: 3, name: 'Mike Wilson', email: 'mike@example.com', company: 'Global Industries', status: 'Inactive', initials: 'MW' },
]
</script>
