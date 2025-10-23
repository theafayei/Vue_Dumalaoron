<template>
  <div class="container py-4">
    <h1 class="text-center text-primary mb-4">FlyHi Reservation</h1>

    <nav class="text-center mb-4">
      <RouterLink to="/" class="btn btn-outline-primary me-2">Book a Trip</RouterLink>
      <RouterLink to="/bookings" class="btn btn-outline-secondary">My Trips</RouterLink>
    </nav>

    <RouterView />
  </div>
</template>

<style>
.btn-outline-primary:hover,
.btn-outline-secondary:hover {
  background-color: transparent !important;
  color: inherit !important;
  border-color: inherit !important;
  transition: none !important;
}
</style>
