<template>
  <div class="card shadow p-4">
    <h4 class="text-center mb-3">Book Your Flight</h4>

    <form @submit.prevent="submitBooking">

      <div class="mb-3">
        <label class="form-label">Passenger Name</label>
        <input v-model="form.name" type="text" placeholder="Enter full name" class="form-control" required />
      </div>


      <div class="mb-3">
        <label class="form-label">Destination</label>
        <select v-model="form.destination" class="form-select" required>
          <option disabled value="">Select a destination</option>
          <option v-for="dest in destinations" :key="dest">{{ dest }}</option>
        </select>
      </div>


      <div class="mb-3">
        <label class="form-label">Departure Date</label>
        <input v-model="form.date" type="date" class="form-control" required />
      </div>


      <div class="text-end">
        <button type="submit" class="btn btn-primary">Book Now</button>
        <button type="button" class="btn btn-secondary ms-2" @click="resetForm">Reset</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const form = ref({
  name: '',
  destination: '',
  date: '',
})

const destinations = ref([])


onMounted(() => {
  setTimeout(() => {
    destinations.value = ['Japan', 'China', 'Canada','Philippines', 'Switzerland', 'Thailand', 'Singapore']
  }, 400)
})


const emit = defineEmits(['booked'])

const submitBooking = () => {
  if (!form.value.name || !form.value.destination || !form.value.date) return
  emit('booked', { ...form.value })
  alert('Booked successfully!')
  resetForm()
}

const resetForm = () => {
  form.value = { name: '', destination: '', date: '' }
}
</script>
