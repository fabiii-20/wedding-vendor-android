import axiosInstance from "./index";

const cartService = {};

cartService.createCart = async (formData) => {
  const url = "/cart/create";
  const { data } = await axiosInstance.post(url, formData);
  return data;
};

export default cartService;
