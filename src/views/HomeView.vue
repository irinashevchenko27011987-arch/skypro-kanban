<template>
  <div class="wrapper">
    <TaskDesk />
    <RouterView />
  </div>
</template>

<script setup>
import { RouterView } from "vue-router";
import TaskDesk from "../components/TaskDesk.vue";
</script>

<style lang="scss" scoped></style>
