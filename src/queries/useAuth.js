import { useMutation } from "@tanstack/react-query";
import {
  loginSimple,
  sendVerifyMessage,
  verifyMessage,
  register,
  forgetPassword,
  resetPassword,
  loginTelegram,
} from "../service/authService";

// Login Hooks
export const useLogin = (options = {}) => {
  return useMutation({ mutationFn: loginSimple, ...options });
};

export const useLoginTelegram = (options = {}) => {
  return useMutation({ mutationFn: loginTelegram, ...options });
};

// Register Hooks
export const useSendVerifyMessage = (options = {}) => {
  return useMutation({ mutationFn: sendVerifyMessage, ...options });
};

export const useVerifyMessage = (options = {}) => {
  return useMutation({ mutationFn: verifyMessage, ...options });
};

export const useRegister = (options = {}) => {
  return useMutation({ mutationFn: register, ...options });
};

// Forgot Hooks
export const useForgetPassword = (options = {}) => {
  return useMutation({ mutationFn: forgetPassword, ...options });
};

export const useResetPassword = (options = {}) => {
  return useMutation({ mutationFn: resetPassword, ...options });
};
