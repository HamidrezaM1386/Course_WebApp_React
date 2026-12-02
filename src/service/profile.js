import api from "./api";

export const getProfileInfo = async () => {
  const response = await api.get("/SharePanel/GetProfileInfo");
  return response.data;
};

export const updateProfileInfo = async (data) => {
  const formData = new FormData();

  formData.append("FName", data.firstName || "");
  formData.append("LName", data.lastName || "");
  formData.append("UserAbout", "");
  formData.append("LinkedinProfile", "");
  formData.append("TelegramLink", "");
  formData.append("ReceiveMessageEvent", "false");
  formData.append("HomeAddress", "");
  formData.append("NationalCode", "");
  formData.append("Gender", "true");
  formData.append("BirthDay", new Date().toISOString());
  formData.append("Latitude", "0");
  formData.append("Longitude", "0");

  const response = await api.put("/SharePanel/UpdateProfileInfo", formData);
  return response.data;
};

export const uploadProfileImage = async (file) => {
  const formData = new FormData();
  formData.append("formFile", file);

  const response = await api.post("/SharePanel/AddProfileImage", formData);
  return response.data;
};
