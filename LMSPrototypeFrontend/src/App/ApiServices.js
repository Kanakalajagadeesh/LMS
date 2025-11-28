import axios from "axios";
import { saveToken, getToken, deleteToken, clearAllTokens } from "../IndexDB/TokenDB";

const API_URL = "http://localhost:8080/api/";

const api = axios.create({
  baseURL: API_URL
});

// -------------------------------------------------------
// 🔹 AUTH METHODS
// -------------------------------------------------------

const register = async (userData) => {
  const response = await api.post("auth/register", userData);
  return response.data;
};

const login = async (userData) => {
  console.log("login async api");
  const response = await api.post("auth/login", userData);

  const body = await response.data?.body;
  console.log(body)
  if (body?.body.token) {
    // Store in IndexedDB
    const data = body;
    
    if (data.success && data.body.token && data.body.refreshToken) {
      console.log("Saving tokens");
      await saveToken("accessToken", data.body.token);
      await saveToken("refreshToken", data.body.refreshToken);
      await saveToken("user", JSON.stringify({
        roles: data.body.roles,
        email: data.body.email,
        token: data.body.token,
        refreshToken: data.body.refreshToken
      }));
    }
    // console.log("Saving tokens")
    // console.log(body.body.token)
    // console.log(body.body.refreshToken)
    // await saveToken("accessToken", body.body.token);
    // await saveToken("refreshToken", body.body.refreshToken)
    // await saveToken("user", JSON.stringify(body.body));

    const indexDbToken = await getToken("accessToken");
    console.log(indexDbToken)
  }

  return response.data;
};

const logout = async (skipServerCall = false) => {
  try {
    const refreshToken = await getToken("refreshToken");
    console.log(refreshToken);
    if (!refreshToken) throw new Error("No refresh token found");
    if (!skipServerCall) {
      await api.post("auth/logout", {},{
        headers: {
          Authorization: `Bearer ${refreshToken}`, // ✅ send refresh token here
        }
      });
    }
  } catch (error) {
    console.warn("Logout error:", error);
  } finally {
    // Clear IndexedDB tokens
    await clearAllTokens();
  }
};

// -------------------------------------------------------
// 🔹 REFRESH TOKEN
// -------------------------------------------------------

const refreshAccessToken = async () => {
  console.log("🔁 Attempting to refresh access token...");

  try {
    const refreshToken = await getToken("refreshToken");
    if (!refreshToken) throw new Error("No refresh token found");

    const response = await axios.post(
      `${API_URL}auth/refresh`,
      {},
      {
        headers: {
          Authorization: `Bearer ${refreshToken}`, // ✅ send refresh token here
        },
        withCredentials: true,
      }
    );

    const body = response.data?.body;
    if (body?.token) {
      await saveToken("accessToken", body.token);

      const userJson = await getToken("user");
      const user = userJson ? JSON.parse(userJson) : {};
      user.token = body.token;
      await saveToken("user", JSON.stringify(user));

      console.log("✅ Token refreshed successfully");
      return body.token;
    }

    throw new Error("No new token in response");
  } catch (err) {
    console.error("❌ Refresh token failed:", err);
    await clearAllTokens();
    throw err;
  }
};

// -------------------------------------------------------
// 🔹 INTERCEPTORS
// -------------------------------------------------------

api.interceptors.request.use(
  (config) =>
    new Promise(async (resolve) => {
      // Skip these endpoints
      if (
        config.url.includes("auth/refresh") ||
        config.url.includes("auth/logout")
      ) {
        return resolve(config);
      }

      try {
        const token = await getToken("accessToken");
        if (token) {
          config.headers["Content-Type"] = "application/json";
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (err) {
        console.warn("Error getting access token from IndexedDB:", err);
      }

      resolve(config);
    }),
  (error) => Promise.reject(error)
);

// api.interceptors.request.use(async (config) => {

//   // Skip adding access token for these endpoints
//   if (
//     config.url.includes("auth/refresh") ||
//     config.url.includes("auth/logout")
//   ) {
//     return config;
//   }

//   const token = await getToken("accessToken");

//   if (token) {
//     config.headers["Content-Type"] = "application/json";
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });


api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      originalRequest.url.includes("auth/refresh") ||
      originalRequest.url.includes("auth/logout")
    ) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const newToken = await refreshAccessToken();
        api.defaults.headers.common.Authorization = `Bearer ${newToken}`;
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        console.log(originalRequest)
        return api(originalRequest);
      } catch (refreshError) {
        console.error("Token refresh failed, logging out...");
        await clearAllTokens();
        // Optionally redirect to login:
        // window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

// -------------------------------------------------------
// 🔹 PROFILE METHODS
// -------------------------------------------------------

export const profile = async (role) => {
  const response = await api.get(`${role}/profile`);
  return response.data;
};

export const updateProfile = async (role, profileData) => {
  const response = await api.put(`${role}/profile/update`, profileData);
  return response.data;
};

// -------------------------------------------------------
// 🔹 EXPORT
// -------------------------------------------------------

const authService = {
  register,
  login,
  logout,
  refreshAccessToken,
};

export default authService;

export { api };


/* import axios from "axios"

const API_URL = "http://localhost:8080/api/"

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
})

// -------------------------------------------------------
// 🔹 AUTH METHODS
// -------------------------------------------------------

const register = async (userData) => {
  const response = await api.post("auth/register", userData)
  return response.data
}

const login = async (userData) => {
  console.log("login async api")
  const response = await api.post("auth/login", userData)
  if (response.data?.body?.token) {
    localStorage.setItem("user", JSON.stringify(response.data.body))
  }
  return response.data
}

const logout = async (skipServerCall = false) => {
  try {
    if (!skipServerCall) {
      await api.post("auth/logout")
    }
  } catch (error) {
    console.warn("Logout error:", error)
  } finally {
    localStorage.removeItem("user")
  }
}


const refreshAccessToken = async () => {
  console.log("Attempting to refresh token...");
  try {
   const response = await api.post(
      "auth/refresh",
      {},
      {
        withCredentials: true, // 👈 send cookies along with request
      }
    );
    if (response.data?.body?.token) {
      const user = JSON.parse(localStorage.getItem("user") || "{}")
      user.token = response.data.body.token
      localStorage.setItem("user", JSON.stringify(user))
      return response.data.body.token
    }
    throw new Error("No token in refresh response")
  } catch (err) {
    console.error("Refresh token failed:", err)
    throw err
  }
}

// -------------------------------------------------------
// 🔹 INTERCEPTORS
// -------------------------------------------------------

// Attach JWT token
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user") || "null")
  if (user?.token) {
    config.headers["Content-Type"] = "application/json"
    config.headers.Authorization = `Bearer ${user.token}`
  }
  return config
})

// Handle expired token (401)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    // 🛑 Skip retry for refresh or logout calls
    if (originalRequest.url.includes("auth/refresh") || originalRequest.url.includes("auth/logout")) {
      return Promise.reject(error)
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      try {
        const newToken = await refreshAccessToken()
        api.defaults.headers.common.Authorization = `Bearer ${newToken}`
        originalRequest.headers.Authorization = `Bearer ${newToken}`
        return api(originalRequest)
      } catch (refreshError) {
        console.error("Token refresh failed, logging out..  .")
        // ❗️Don’t call api.post here — call logout() directly without Axios
        localStorage.removeItem("user")
        // window.location.href = "/login"
      }
    }

    return Promise.reject(error)
  }
)

// -------------------------------------------------------
// 🔹 PROFILE METHODS
// -------------------------------------------------------

export const profile = async (role) => {
  const response = await api.get(`${role}/profile`)
  return response.data
}

export const updateProfile = async (role, profileData) => {
  const response = await api.put(`${role}/profile/update`, profileData)
  return response.data
}

// -------------------------------------------------------
// 🔹 EXPORT
// -------------------------------------------------------

const authService = {
  register,
  login,
  logout,
  refreshAccessToken,
}

export default authService
 */