import axiosInstance from "./index";

const cartService = {};

cartService.createCart = async (formData) => {
  const url = "/cart/create/vendor";
  const { data } = await axiosInstance.post(url, formData);
  return data;
};

cartService.fetchCartItems = async () => {
  const url = "/cart/list/all-vendor";
  const { data } = await axiosInstance.get(url);
  return data;
};
cartService.DeleteCartItems = async (id) => {
  const url = `/cart/${id}/delete`;
  const { data } = await axiosInstance.delete(url);

  return data;
};

cartService.UpdateCartItems = async (id, formData) => {
  const url = `/cart/${id}/update`;
  const { data } = await axiosInstance.put(url, formData);

  return data;
};

cartService.ClearAllCartItems = async () => {
  const url = `/cart/delete/all`;
  const { data } = await axiosInstance.delete(url);

  return data;
};

export default cartService;
