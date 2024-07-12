import axiosInstance from "../index";

const authService = {};

authService.userRegister = async (formData) => {
  const url = "/auth/create";
  const { data } = await axiosInstance.post(url, formData);
  return data;
};

authService.LoginwithID = async (formData) => {
  const url = "/auth/login";
  const { data } = await axiosInstance.post(url, formData);
  return data;
};

export default authService;
