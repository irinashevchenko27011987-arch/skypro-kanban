<template>
  <div class="wrapper">
    <RouterView />
  </div>
</template>

<script setup>
import { provide, ref } from "vue";
import { RouterView } from "vue-router";
import { fetchTasks } from "../services/api";
const userInfo = ref(null);

const tasks = ref([]);
const loading = ref(false);
const error = ref("");
loadUserInfo();
async function getTasks() {
  loading.value = true;
  error.value = "";
  try {
    const response = await fetchTasks({ token: userInfo.value?.token });
    if (response) tasks.value = response;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}
provide("tasks", { tasks, loading, error, getTasks });

function loadUserInfo() {
  try {
    const stored = localStorage.getItem("userInfo");
    if (stored === null) {
      userInfo.value = null;
      return;
    }
    userInfo.value = JSON.parse(stored);
  } catch (e) {
    console.error("Ошибка при чтении userInfo:", e);
    userInfo.value = null;
  }
}

function setUserInfo(value) {
  userInfo.value = value;
  try {
    localStorage.setItem("userInfo", JSON.stringify(value));
  } catch (e) {
    console.error("Ошибка при сохранении userInfo:", e);
  }
}

function removeUserInfo() {
  userInfo.value = null;
  try {
    localStorage.removeItem("userInfo");
  } catch (e) {
    console.error("ошибка:", e);
  }
}
provide("auth", {
  user: userInfo,
  setUser: setUserInfo,
  removeUser: removeUserInfo,
});
</script>

<style lang="scss" scoped></style>
