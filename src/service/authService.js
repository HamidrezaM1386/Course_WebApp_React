import api from "./api";

// Simple Login
export const loginSimple = async (data) => {
  const response = await api.post("/Sign/Login", data);

  if (response.data.success && response.data.token) {
    localStorage.setItem("token", response.data.token);
  }

  return response.data;
};
// Send Verify Code (Register Step One)
export const sendVerifyMessage = async (data) => {
  const response = await api.post("/Sign/SendVerifyMessage", data);
  return response.data;
};

// Confirm Verify Code (Register Step Two)
export const verifyMessage = async (data) => {
  const response = await api.post("/Sign/VerifyMessage", data);
  return response.data;
};

// Final Register (Register Step Three)
// export const register = async (data) => {
//   const response = await api.post("/Sign/Register", data);
//   return response.data;
// };
// Final Register (Register Step Three)
export const register = async (data) => {
  const response = await api.post("/Sign/Register", data);

  if (response.data.success && response.data.token) {
    localStorage.setItem("token", response.data.token);
  }

  return response.data;
};

// Forgot Password (Forgot Password Step One)
export const forgetPassword = async (data) => {
  const response = await api.post("/Sign/ForgetPassword", data);
  return response.data;
};

// Reset Password (Forgot Password Step Two)
export const resetPassword = async (data) => {
  const response = await api.post("/Sign/Reset", data);
  return response.data;
};

// Login Telegram
export const loginTelegram = async ({ code, phoneOrGmail }) => {
  const response = await api.post(
    `/Sign/LoginTelegram/${code}/${phoneOrGmail}`,
  );
  return response.data;
};
