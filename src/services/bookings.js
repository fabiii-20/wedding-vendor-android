import axiosInstance from "./index";

const bookingsService = {};

bookingsService.fetchbookings = async (status, filters) => {
  const url = "/booking/get/vendor";
  const { data } = await axiosInstance.get(url, {
    params: {
      bookingStatus: status,
      ...filters,
    },
  });
  return data;
};

bookingsService.fetchbookingsDetails = async (id) => {
  const url = `/booking/${id}`;
  const { data } = await axiosInstance.get(url);
  return data;
};

bookingsService.Createbooking = async (formData) => {
  const url = `/booking/create/vendor&admin`;
  const { data } = await axiosInstance.post(url, formData);
  return data;
};

export default bookingsService;
