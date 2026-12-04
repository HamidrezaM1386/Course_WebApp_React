import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getProfileInfo,
  updateProfileInfo,
  uploadProfileImage,
} from "../service/profile";

export const useProfileInfo = () => {
  const token = localStorage.getItem("token");
  const isLoggedIn = Boolean(
    token && token !== "undefined" && token !== "null",
  );

  const query = useQuery({
    queryKey: ["profileInfo", token],
    queryFn: getProfileInfo,
    enabled: isLoggedIn,
    retry: false,
  });

  return { ...query, isLoggedIn };
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateProfileInfo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profileInfo"] });
    },
  });
};

export const useUploadProfileImage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: uploadProfileImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profileInfo"] });
    },
  });
};
