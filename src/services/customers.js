import axiosInstance from "./index";

const customerService = {};

customerService.fetchCustomers = async (phone) => {
  const url = "/user/search/vendor";
  const { data } = await axiosInstance.get(url, {
    params: {
      phoneNo: phone,
    },
  });
  return data;
};

customerService.createCustomers = async (formData) => {
  const url = "/user/create/byVendor";
  const { data } = await axiosInstance.post(url, formData);
  return data;
};

export default customerService;
