<template>
  <div class="not-found">
    <div class="content">
      <h1 class="error-code">404</h1>
      <div class="error-message">
        <span class="en">Page Not Found</span>
        <span class="ru">Страница не найдена</span>
      </div>
      <router-link to="/" class="home-button">
        Вернуться на главную
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #eaeef6;
  font-family: "Roboto", sans-serif;
}
.content {
  background-color: #ffffff;
  max-width: 368px;
  width: 100%;
  padding: 50px 40px;
  border-radius: 10px;
  border: 0.7px solid #d4dbe5;
  box-shadow: 0px 4px 67px -12px rgba(0, 0, 0, 0.13);
  text-align: center;
}
.error-code {
  font-size: 72px;
  margin: 0;
  color: var(--primary-color);
}
.error-message {
  margin: 15px 0;
  color: #94a6be;
  font-size: 16px;
}
.ru {
  margin: 15px 0;
  color: var(--primary-color);
  font-size: 20px;
}
.en {
  display: block;
  font-size: 16px;
  letter-spacing: 2px;
}

.home-button {
  display: block;
  line-height: 30px;
  width: 100%;
  height: 30px;
  background-color: var(--primary-color);
  border-radius: 4px;
  margin-top: 20px;
  margin-bottom: 20px;
  border: none;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.2s ease;
}
.home-button:hover {
  background-color: var(--hover-color);
}
</style>
