<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
const goToLogin = () => {
  router.push('/login')
}

</script>
<template>
  <div>Home Page</div>
  <div>
    <button @click="goToLogin">Go to Login</button>
  </div>
</template>
