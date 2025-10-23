<template>
  <div class="row">
    <div class="col-md-6 mx-auto">
      <BookingForm @booked="addBooking" />
    </div>
  </div>
</template>

<script setup>
import BookingForm from '../components/BookingForm.vue'

import { ref } from 'vue'
const latestBooking = ref(null)

const addBooking = (data) => {
  latestBooking.value = data
  localStorage.setItem('latestBooking', JSON.stringify(data))
}
</script>
