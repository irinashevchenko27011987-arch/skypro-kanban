<template>
  <div class="wrapper">
    <div class="container-signin">
      <div class="modal">
        <div class="modal__block">
          <div class="modal__ttl">
            <h2>Вход</h2>
          </div>
          <form class="modal__form-login" @submit.prevent="handleSignIn">
            <input
              @input="clearErrors"
              :class="{ _error: errors.login }"
              class="modal__input"
              type="text"
              placeholder="Эл. почта"
              v-model="login"
            />
            <input
              @input="clearErrors"
              :class="{ _error: errors.password }"
              class="modal__input"
              type="password"
              placeholder="Пароль"
              v-model="password"
            />
            <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>
            <button
              class="modal__btn-enter"
              type="submit"
              :disabled="Boolean(errorMessage)"
            >
              Войти
            </button>
            <div class="modal__form-group">
              <p>Нужно зарегистрироваться?</p>
              <router-link to="/register">Регистрируйтесь здесь</router-link>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from "vue";
import { useRouter } from "vue-router";
import { signIn } from "../services/auth.js";

const errors = ref({ login: false, password: false });
const login = ref("");
const password = ref("");
const errorMessage = ref("");
const router = useRouter();
const { setUser } = inject("auth");
function clearErrors() {
  errorMessage.value = "";
  errors.value = { login: false, password: false };
}

async function handleSignIn() {
  errors.value.password = !password.value.trim();

  if (errors.value.login || errors.value.password) {
    errorMessage.value =
      "Введенные вами данные не распознаны. Заполните все поля в форме.";
    return;
  }
  if (!login.value.trim() || !password.value.trim()) {
    errorMessage.value =
      "Введенные вами данные не корректны. Чтобы завершить регистрацию, заполните все поля в форме.";
    return;
  }
  try {
    const user = await signIn({
      login: login.value.trim(),
      password: password.value,
    });
    setUser(user);
    router.push("/");
  } catch (err) {
    errors.value = { login: true, password: true };
    errorMessage.value =
      "Введенные вами данные не распознаны. Проверьте свой логин и пароль и повторите попытку входа.";
  }
}
</script>

<style lang="scss" scoped>
.wrapper {
  width: 100%;
  height: 100%;
  background-color: var(--bg-main);
}
.container-signin {
  width: 100vw;
  min-height: 100vh;
  margin: 0 auto;
}
.modal {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
}
.modal__block {
  background-color: var(--bg-card);
  max-width: 368px;
  width: 100%;
  padding: 50px 60px;
  border-radius: 10px;
  border: 0.7px solid var(--border-color);
  box-shadow: 0px 4px 67px -12px rgba(0, 0, 0, 0.13);
}
.modal__ttl h2 {
  text-align: center;
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  letter-spacing: -0.6px;
  margin-bottom: 20px;
  color: var(--text-main);
}
.modal__form-login {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.modal__input {
  color: var(--text-main);
  width: 100%;
  border-radius: 8px;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  outline: none;
  padding: 10px 8px;
  margin-bottom: 7px;
  font-size: 14px;

  &::placeholder {
    color: #94a6be;
  }
  &._error {
    border: 0.7px solid #f84d4d;
  }
}
.modal__input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 1000px var(--bg-card) inset;
  -webkit-text-fill-color: var(--text-main);
}
.modal__btn-enter {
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

  &:hover {
    background-color: var(--hover-color);
  }
  &:disabled {
    background-color: #94a6be;
    cursor: not-allowed;
  }
}
.modal__form-group {
  text-align: center;
  p,
  a {
    color: rgba(148, 166, 190, 0.4);
    font-size: 14px;
    line-height: 150%;
  }
  a {
    text-decoration: underline;
  }
}
.error-text {
  color: red;
  text-align: center;
}
</style>
