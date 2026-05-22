// import { BASE_URL } from './all-constants'

// function authHeaders() {
//   const token = localStorage.getItem("token");
//   return {
//     "Content-Type": "application/json",
//     Authorization: `Bearer ${token}`,
//   };
// }

// export const api = {
//   getTasks: () =>
//     fetch(`${BASE_URL}/tasks`, { headers: authHeaders() }).then((r) => r.json()),

//   createTask: (title: string, priority: string) =>
//     fetch(`${BASE_URL}/tasks`, {
//       method: "POST",
//       headers: authHeaders(),
//       body: JSON.stringify({ title, priority }),
//     }).then((r) => r.json()),

//   updateTask: (id: number, fields: Partial<{ title: string; priority: string; done: boolean }>) =>
//     fetch(`${BASE_URL}/tasks/${id}`, {
//       method: "PUT",
//       headers: authHeaders(),
//       body: JSON.stringify(fields),
//     }).then((r) => r.json()),

//   deleteTask: (id: number) =>
//     fetch(`${BASE_URL}/tasks/${id}`, {
//       method: "DELETE",
//       headers: authHeaders(),
//     }).then((r) => r.json()),
// };