import axiosInstance from "./index";

const cartService = {};

cartService.createCart = async (formData) => {
  const url = "/cart/create/vendor";
  const { data } = await axiosInstance.post(url, formData);
  return data;
};

cartService.fetchCartItems = async (page) => {
  const url = "/cart/list/all-vendor";
  const { data } = await axiosInstance.get(url, {
    params: {
      page: page,
      limit: 5,
    },
  });
  return data;
};
cartService.DeleteCartItems = async (id) => {
  const url = `/cart/${id}/delete`;
  const { data } = await axiosInstance.delete(url);

  return data;
};

export default cartService;
