<template>
  <div class="row">
    <div class="col-md-8 mx-auto">
      <BookingList :newBooking="newBooking" />
    </div>
  </div>
</template>

<script setup>
import BookingList from '../components/BookingList.vue'
import { ref, onMounted } from 'vue'

const newBooking = ref(null)

onMounted(() => {
  const saved = localStorage.getItem('latestBooking')
  if (saved) {
    newBooking.value = JSON.parse(saved)
  }
})
</script>
