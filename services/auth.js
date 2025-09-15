import api from "./api"; // Make sure to import api

export const authAPI = {
  login: (email, password) => {
    return api.post("/auth/login", { email, password }).then((res) => res.data);
  },
  register: (userData) => {
    return api.post("/auth/register", userData).then((res) => res.data);
  },
  verifyToken: (token) => {
    return api
      .get("/auth/verify", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => res.data.user);
  },
};
