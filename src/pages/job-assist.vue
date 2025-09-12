<script setup lang="ts">
import { onMounted, ref } from 'vue'
import instance from '../network'

const getJobAssist = async () => {
  const res = await instance.get('/completion')
  result.value = res.data
}

const result = ref()

onMounted(() => {
  getJobAssist()
})

</script>

<template>
    <div>{{ result?.toString() }}</div>
</template>