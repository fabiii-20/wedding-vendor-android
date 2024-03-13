import axiosInstance from "./index";

const bookingsService = {};

bookingsService.fetchbookings = async (status) => {
  const url = "/booking/get/vendor";
  const { data } = await axiosInstance.get(url, {
    params: {
      bookingStatus: status,
    },
  });
  return data;
};

bookingsService.fetchbookingsDetails = async (id) => {
  const url = `/booking/${id}`;
  const { data } = await axiosInstance.get(url);
  return data;
};

export default bookingsService;
