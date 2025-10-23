You sent
<template>
  <div class="card shadow p-4">
    <h4 class="text-center mb-3">My Booked Trips</h4>

    <ul class="list-group">
      <li
        v-for="(b, index) in bookings"
        :key="index"
        class="list-group-item d-flex justify-content-between align-items-center"
      >
        <div v-if="editIndex !== index">
          <strong>{{ b.name }}</strong> to <em>{{ b.destination }}</em>
          <br />
          <small class="text-muted">Departure: {{ b.date }}</small>
        </div>


        <div v-else class="flex-grow-1 me-3">
          <input v-model="editForm.name" type="text" class="form-control mb-2" placeholder="Passenger Name" />
          <input v-model="editForm.destination" type="text" class="form-control mb-2" placeholder="Destination" />
          <input v-model="editForm.date" type="date" class="form-control" />
        </div>

        <div>

          <button
            v-if="editIndex !== index"
            class="btn btn-sm btn-warning me-2"
            @click="startEdit(index)"
          >
            Edit
          </button>
          <button
            v-if="editIndex !== index"
            class="btn btn-sm btn-danger"
            @click="removeBooking(index)"
          >
            Cancel
          </button>

          <div v-else>
            <button class="btn btn-sm btn-success me-2" @click="saveEdit(index)">Save</button>
            <button class="btn btn-sm btn-secondary" @click="cancelEdit"> Cancel</button>
          </div>
        </div>
      </li>
    </ul>

    <p v-if="bookings.length === 0" class="text-center mt-3 text-muted">
      No trips booked yet.
    </p>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const bookings = ref([])
const editIndex = ref(null)
const editForm = ref({ name: '', destination: '', date: '' })


onMounted(() => {
  const saved = localStorage.getItem('bookings')
  if (saved) bookings.value = JSON.parse(saved)
})


watch(bookings, (val) => {
  localStorage.setItem('bookings', JSON.stringify(val))
}, { deep: true })


const removeBooking = (index) => {
  bookings.value.splice(index, 1)
}


const startEdit = (index) => {
  editIndex.value = index
  editForm.value = { ...bookings.value[index] }
}


const saveEdit = (index) => {
  if (!editForm.value.name || !editForm.value.destination || !editForm.value.date) return
  bookings.value[index] = { ...editForm.value }
  editIndex.value = null
  editForm.value = { name: '', destination: '', date: '' }
}


const cancelEdit = () => {
  editIndex.value = null
  editForm.value = { name: '', destination: '', date: '' }
}


const props = defineProps(['newBooking'])
watch(() => props.newBooking, (val) => {
  if (val && val.name) bookings.value.push(val)
})
</script>
