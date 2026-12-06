import axios from "axios";
const API_URL = "https://wedev-api.sky.pro/api/kanban";
export async function fetchTasks({ token }) {
  try {
    const response = await axios.get(API_URL, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });
    return response.data.tasks;
  } catch (error) {
    throw new Error(error.response?.data?.error || "Ошибка при загрузке задач");
  }
}

export async function fetchTaskById({ token, id }) {
  try {
    const response = await axios.get(`${API_URL}/${id}`, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });
    return response.data.task;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || "Ошибка при получении задачи",
    );
  }
}
export async function postTask({ token, taskData }) {
  try {
    const response = await axios.post(API_URL, taskData, {
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "",
      },
    });
    return response.data.tasks;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || "Ошибка при создании задачи",
    );
  }
}
export async function editTask({ token, id, taskData }) {
  try {
    const response = await axios.put(`${API_URL}/${id}`, taskData, {
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "",
      },
    });
    return response.data.tasks;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || "Ошибка при редактировании задачи",
    );
  }
}
export async function deleteTask({ token, id }) {
  try {
    const response = await axios.delete(`${API_URL}/${id}`, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });
    return response.data.tasks;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || "Ошибка при удалении задачи",
    );
  }
}
