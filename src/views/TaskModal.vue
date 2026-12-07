<template>
  <div class="pop-browse" id="popBrowse">
    <div class="pop-browse__container">
      <div class="pop-browse__block">
        <div v-if="loading" class="pop-browse__content">
          <div class="loader"></div>
          <p>Загрузка задачи...</p>
        </div>
        <div v-else-if="error && !task" class="pop-browse__content">
          <p class="error-text">{{ error }}</p>
          <RouterLink to="/">Вернуться на главную</RouterLink>
        </div>
        <div v-else-if="task" class="pop-browse__content">
          <div class="pop-browse__top-block">
            <h3 class="pop-browse__ttl">{{ task?.title }}</h3>
            <div
              class="categories__theme theme-top _active-category"
              :class="getTopicClass(task?.topic)"
            >
              <p :class="getTopicClass(task?.topic)">{{ task?.topic }}</p>
            </div>
          </div>
          <div class="pop-browse__status status">
            <p class="status__p subttl">Статус</p>
            <div class="status__themes">
              <template v-if="!isEditing">
                <div class="status__theme _gray">
                  <p class="_gray">{{ task?.status }}</p>
                </div>
              </template>
              <template v-else>
                <div
                  v-for="st in statuses"
                  :key="st"
                  class="status__theme"
                  :class="{ _gray: editStatus === st }"
                  @click="editStatus = st"
                  style="cursor: pointer"
                >
                  <p :class="{ _gray: editStatus === st }">{{ st }}</p>
                </div>
              </template>
            </div>
          </div>
          <div class="pop-browse__wrap">
            <form
              class="pop-browse__form form-browse"
              id="formBrowseCard"
              action="#"
            >
              <div class="form-browse__block">
                <label for="textArea01" class="subttl">Описание задачи</label>
                <textarea
                  class="form-browse__area"
                  name="text"
                  id="textArea01"
                  :readonly="!isEditing"
                  v-model="editDescription"
                  placeholder="Введите описание задачи..."
                ></textarea>
              </div>
            </form>
            <div class="pop-new-card__calendar calendar">
              <p class="calendar__ttl subttl">Даты</p>
              <div class="calendar__block">
                <div class="calendar__nav">
                  <div class="calendar__month">Декабрь 2026</div>
                  <div class="nav__actions">
                    <div class="nav__action" data-action="prev">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="6"
                        height="11"
                        viewBox="0 0 6 11"
                      >
                        <path
                          d="M5.72945 1.95273C6.09018 1.62041 6.09018 1.0833 5.72945 0.750969C5.36622 0.416344 4.7754 0.416344 4.41218 0.750969L0.528487 4.32883C-0.176162 4.97799 -0.176162 6.02201 0.528487 6.67117L4.41217 10.249C4.7754 10.5837 5.36622 10.5837 5.72945 10.249C6.09018 9.9167 6.09018 9.37959 5.72945 9.04727L1.87897 5.5L5.72945 1.95273Z"
                        />
                      </svg>
                    </div>
                    <div class="nav__action" data-action="next">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="6"
                        height="11"
                        viewBox="0 0 6 11"
                      >
                        <path
                          d="M0.27055 9.04727C-0.0901833 9.37959 -0.0901832 9.9167 0.27055 10.249C0.633779 10.5837 1.2246 10.5837 1.58783 10.249L5.47151 6.67117C6.17616 6.02201 6.17616 4.97799 5.47151 4.32883L1.58782 0.75097C1.2246 0.416344 0.633778 0.416344 0.270549 0.75097C-0.0901831 1.0833 -0.090184 1.62041 0.270549 1.95273L4.12103 5.5L0.27055 9.04727Z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                <div class="calendar__content">
                  <div class="calendar__days-names">
                    <div class="calendar__day-name">пн</div>
                    <div class="calendar__day-name">вт</div>
                    <div class="calendar__day-name">ср</div>
                    <div class="calendar__day-name">чт</div>
                    <div class="calendar__day-name">пт</div>
                    <div class="calendar__day-name -weekend-">сб</div>
                    <div class="calendar__day-name -weekend-">вс</div>
                  </div>
                  <div class="calendar__cells">
                    <div class="calendar__cell _other-month">30</div>
                    <div
                      v-for="day in daysInMonth"
                      :key="day"
                      class="calendar__cell _cell-day"
                      :class="{ '_active-day': selectedDay === day }"
                      @click="isEditing && (selectedDay = day)"
                    >
                      {{ day }}
                    </div>
                    <div class="calendar__cell _other-month">1</div>
                    <div class="calendar__cell _other-month">2</div>
                    <div class="calendar__cell _other-month">3</div>
                  </div>
                </div>

                <input type="hidden" id="datepick_value" value="08.09.2023" />
                <div class="calendar__period">
                  <p class="calendar__p date-end">
                    Срок исполнения:
                    <span class="date-control">{{ formatSelectedDate() }}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div class="theme-down__categories theme-down">
            <p class="categories__p subttl">Категория</p>
            <div class="categories__theme _orange _active-category">
              <p class="_orange">Web Design</p>
            </div>
          </div>
          <p v-if="error" class="error-text">{{ error }}</p>
          <div v-if="!isEditing" class="pop-browse__btn-browse">
            <div class="btn-group">
              <button
                type="button"
                class="btn-browse__edit _btn-bor _hover03"
                @click="isEditing = true"
              >
                Редактировать задачу
              </button>
              <button
                type="button"
                class="btn-browse__delete _btn-bor _hover03"
                @click="handleDelete"
              >
                Удалить задачу
              </button>
            </div>
            <button class="btn-browse__close _btn-bg _hover01">
              <RouterLink to="/">Закрыть</RouterLink>
            </button>
          </div>

          <div v-else class="pop-browse__btn-edit">
            <div class="btn-group">
              <button
                type="button"
                class="btn-edit__edit _btn-bg _hover01"
                @click="handleSaveEdit"
              >
                Сохранить
              </button>
              <button
                type="button"
                class="btn-edit__edit _btn-bor _hover03"
                @click="cancelEditing"
              >
                Отменить
              </button>
              <button
                type="button"
                class="btn-edit__delete _btn-bor _hover03"
                @click="handleDelete"
              >
                Удалить задачу
              </button>
            </div>
            <button class="btn-edit__close _btn-bg _hover01">
              <RouterLink to="/">Закрыть</RouterLink>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, inject } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import { fetchTaskById, editTask, deleteTask } from "../services/api.js";

const route = useRoute();
const router = useRouter();
const { user } = inject("auth");
const { getTasks } = inject("tasks");
const task = ref(null);
const isEditing = ref(false);
const editDescription = ref("");
const editStatus = ref("");
const error = ref("");
const loading = ref(false);
const statuses = [
  "Без статуса",
  "Нужно сделать",
  "В работе",
  "Тестирование",
  "Готово",
];
const selectedDay = ref(6);
const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

const getTopicClass = (topic) => {
  if (topic === "Web Design") return "_orange";
  if (topic === "Research") return "_green";
  if (topic === "Copywriting") return "_purple";
  return "_orange";
};
function formatSelectedDate() {
  if (selectedDay.value < 10) {
    return `0${selectedDay.value}.12.26`;
  }
  return `${selectedDay.value}.12.26`;
}
onMounted(async () => {
  loading.value = true;
  try {
    const data = await fetchTaskById({
      token: user.value?.token,
      id: route.params.id,
    });
    task.value = data;
    selectedDay.value = data.date ? new Date(data.date).getDate() : 6;
    editDescription.value = data.description || "";
    editStatus.value = data.status;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

const cancelEditing = () => {
  error.value = "";
  isEditing.value = false;
  editDescription.value = task.value.description || "";
  editStatus.value = task.value.status;
  new Date(task.value.date).getDate();
};

const handleSaveEdit = async () => {
  error.value = "";
  if (!editDescription.value.trim()) {
    error.value = "Описание задачи не может быть пустым";
    return;
  }
  try {
    await editTask({
      token: user.value?.token,
      id: task.value._id,
      taskData: {
        title: task.value.title,
        topic: task.value.topic,
        status: editStatus.value,
        description: editDescription.value.trim(),
        date: new Date(2026, 11, selectedDay.value).toISOString(),
      },
    });
    await getTasks();
    router.push("/");
  } catch (err) {
    error.value = err.message;
  }
};

const handleDelete = async () => {
  error.value = "";
  try {
    await deleteTask({
      token: user.value?.token,
      id: task.value._id,
    });
    await getTasks();
    router.push("/");
  } catch (err) {
    error.value = err.message;
  }
};
</script>

<style lang="scss" scoped>
.pop-browse {
  display: block;
  width: 100%;
  height: 100%;
  min-width: 375px;
  min-height: 100vh;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 7;
}
.pop-browse__container {
  width: 100%;
  height: 100%;
  min-height: 100vh;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.4);
}
.pop-browse__block {
  display: block;
  margin: 0 auto;
  background-color: var(--bg-card);
  max-width: 630px;
  width: 100%;
  padding: 40px 30px 38px;
  border-radius: 10px;
  border: 0.7px solid #d4dbe5;
  position: relative;
}
.pop-browse__content {
  display: block;
  text-align: left;
}
.pop-browse__content .categories__theme {
  opacity: 1;
}
.pop-browse__content .theme-down {
  display: none;
  margin-bottom: 20px;
}
.pop-browse__content .theme-top {
  display: block;
}
.pop-browse__top-block {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.pop-browse__ttl {
  color: var(--text-main);
  font-size: 20px;
  font-weight: 600;
  line-height: 24px;
}
.pop-browse__wrap {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}
.pop-browse__form {
  max-width: 370px;
  width: 100%;
  display: block;
  margin-bottom: 20px;
}
.pop-browse__btn-browse,
.pop-browse__btn-edit {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
}
.pop-browse__btn-browse button,
.pop-browse__btn-edit button {
  height: 30px;
  margin-bottom: 10px;
  padding: 0 14px;
}
.pop-browse__btn-browse .btn-group button,
.pop-browse__btn-edit .btn-group button {
  margin-right: 8px;
}
.form-browse__block {
  display: flex;
  flex-direction: column;
}
.subttl {
  color: var(--text-main);
}
.form-browse__area {
  max-width: 370px;
  width: 100%;
  outline: none;
  padding: 14px;
  background-color: var(--bg-main);
  color: var(--text-main);
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  border-radius: 8px;
  font-size: 14px;
  line-height: 1;
  letter-spacing: -0.14px;
  margin-top: 14px;
  height: 200px;
}
.form-browse__area::-moz-placeholder {
  font-weight: 400;
  font-size: 14px;
  line-height: 1px;
  color: #94a6be;
  letter-spacing: -0.14px;
}
.form-browse__area::placeholder {
  font-weight: 400;
  font-size: 14px;
  line-height: 1px;
  color: #94a6be;
  letter-spacing: -0.14px;
}

.status {
  margin-bottom: 11px;
}
.status__p {
  margin-bottom: 14px;
}
.status__themes {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: flex-start;
}
.status__theme {
  border-radius: 24px;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  color: #94a6be;
  padding: 11px 14px 10px;
  margin-right: 7px;
  margin-bottom: 7px;
}
.status__theme p {
  font-size: 14px;
  line-height: 1;
  letter-spacing: -0.14px;
}
.categories {
  margin-bottom: 20px;
}
.categories__themes {
  display: flex;
  flex-wrap: nowrap;
  align-items: flex-start;
  justify-content: flex-start;
}
.categories__p {
  margin-bottom: 14px;
}
.categories__theme {
  display: inline-block;
  width: auto;
  height: 30px;
  padding: 8px 20px;
  border-radius: 24px;
  margin-right: 7px;
  opacity: 0.4;
}
.categories__theme p {
  font-size: 14px;
  font-weight: 600;
  line-height: 14px;
  white-space: nowrap;
  color: var(--text-main);
}
._active-category {
  opacity: 1 !important;
}
.calendar {
  width: 182px;
  margin-bottom: 20px;
}
.calendar__ttl {
  margin-bottom: 14px;
  padding: 0 7px;
  color: var(--text-main);
}
.calendar__p {
  color: #94a6be;
  font-size: 10px;
  line-height: 1;
}
.calendar__p span {
  color: var(--text-main);
}
.calendar__block {
  display: block;
}
.calendar__month {
  color: #94a6be;
  font-size: 14px;
  line-height: 25px;
  font-weight: 600;
}
.calendar__content {
  margin-bottom: 12px;
}
.calendar__days-names {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-between;
  margin: 7px 0;
  padding: 0 7px;
}
.calendar__day-name {
  color: #94a6be;
  font-size: 10px;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.2px;
}
.calendar__cells {
  width: 182px;
  height: 126px;
  display: flex;
  flex-wrap: wrap;
}
.calendar__cell {
  width: 22px;
  height: 22px;
  margin: 2px;
  border-radius: 50%;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: center;
  color: #94a6be;
  font-size: 10px;
  line-height: 1;
  letter-spacing: -0.2px;
  cursor: pointer;
}
.calendar__nav {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
  padding: 0 7px;
}
.calendar__period {
  padding: 0 7px;
}
._active-day {
  background-color: #94a6be;
  color: #ffffff;
}
.nav {
  &__actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  &__action {
    width: 18px;
    height: 25px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    & svg {
      fill: #94a6be;
    }
  }
}
._orange {
  background-color: #ffe4c2;
  color: #ff6d00;
}

._green {
  background-color: #b4fdd1;
  color: #06b16e;
}

._purple {
  background-color: #e9d4ff;
  color: #9a48f1;
}

._gray {
  background: #94a6be;
  color: #ffffff;
}
.error-text {
  color: #f84d4d;
  text-align: center;
}
.loader {
  width: 50px;
  height: 50px;
  border: 5px solid #eaeef6;
  border-top: 5px solid var(--primary-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 15px;
}
</style>
