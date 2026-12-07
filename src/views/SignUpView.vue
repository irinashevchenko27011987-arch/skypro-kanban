<template>
  <div class="wrapper">
    <div class="container-signup">
      <div class="modal">
        <div class="modal__block">
          <div class="modal__ttl">
            <h2>Регистрация</h2>
          </div>
          <form class="modal__form-login" @submit.prevent="handleSignUp">
            <input
              @input="clearErrors"
              :class="{ _error: errors.name }"
              class="modal__input"
              type="text"
              placeholder="Имя"
              v-model="name"
            />
            <input
              @input="clearErrors"
              :class="{ _error: errors.login }"
              class="modal__input"
              type="text"
              placeholder="Логин или эл. почта"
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
              class="modal__btn-signup-ent"
              type="submit"
              :disabled="Boolean(errorMessage)"
            >
              Зарегистрироваться
            </button>
            <div class="modal__form-group">
              <p>
                Уже есть аккаунт?
                <router-link to="/login">Войдите здесь</router-link>
              </p>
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
import { signUp } from "../services/auth.js";

const name = ref("");
const login = ref("");
const password = ref("");
const errors = ref({ name: false, login: false, password: false });
const errorMessage = ref("");
const router = useRouter();
const { setUser } = inject("auth");
function clearErrors() {
  errorMessage.value = "";
  errors.value = { name: false, login: false, password: false };
}
async function handleSignUp() {
  errors.value.name = !name.value.trim();
  errors.value.login = !login.value.trim();
  errors.value.password = !password.value.trim();

  if (!name.value.trim() || !login.value.trim() || !password.value.trim()) {
    errorMessage.value =
      "Введенные вами данные не распознаны. Заполните все поля в форме.";
    return;
  }
  try {
    const user = await signUp({
      name: name.value.trim(),
      login: login.value.trim(),
      password: password.value,
    });
    setUser(user);
    router.push("/");
  } catch (err) {
    errors.value = { name: true, login: true, password: true };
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
.container-signup {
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
  width: 100%;
  border-radius: 8px;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  outline: none;
  padding: 10px 8px;
  margin-bottom: 7px;
  font-size: 14px;
  color: var(--text-main);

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
.modal__btn-signup-ent {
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
  color: #f84d4d;
  text-align: center;
}
</style>
