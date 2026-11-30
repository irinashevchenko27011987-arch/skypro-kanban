<template>
  <div class="wrapper">
    <TaskDesk :tasks="tasks" :loading="loading" :error="error" />
    <RouterView />
  </div>
</template>

<script setup>
import { ref, onMounted, provide } from "vue";
import { RouterView } from "vue-router";
import TaskDesk from "../components/TaskDesk.vue";
import { fetchTasks } from "../services/api.js";

const tasks = ref([]);
const loading = ref(false);
const error = ref("");

const getTasks = async () => {
  try {
    loading.value = true;
    error.value = "";
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const data = await fetchTasks({ token: userInfo?.token });
    if (data) tasks.value = data;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};
provide("updateTasks", getTasks);
onMounted(() => {
  getTasks();
});
</script>

<style lang="scss" scoped></style>
