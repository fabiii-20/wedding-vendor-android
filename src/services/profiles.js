import axiosInstance from "./index";

const profileService = {};

profileService.changePassword = async (formData) => {
  const url = "/user/password/reset";
  const { data } = await axiosInstance.put(url, formData);
  return data;
};

profileService.getUserProfile = async () => {
  const url = "/user/details";
  const { data } = await axiosInstance.get(url);
  return data;
};

profileService.changeuserProfileDetails = async (formData) => {
  const url = "/user/update/profile";
  const { data } = await axiosInstance.put(url, formData);
  return data;
};

export default profileService;
