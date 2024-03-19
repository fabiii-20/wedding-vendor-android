import axiosInstance from "./index";

const customerService = {};

customerService.fetchCustomers = async (phone) => {
  const url = "/user/get/all/admin";
  const { data } = await axiosInstance.get(url, {
    params: {
      phoneNo: phone,
      userType: "CUSTOMER",
    },
  });
  return data;
};

export default customerService;
