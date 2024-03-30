import axiosInstance from "./index";

const bookingsService = {};

bookingsService.fetchbookings = async (status, filters, page) => {
  const url = "/booking/get/vendor";
  const { data } = await axiosInstance.get(url, {
    params: {
      page: page,
      limit: 2,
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

bookingsService.fetchbookingsReports = async (fromDate) => {
  const url = "/booking/report/vendor/{vendorId}";
  const { data } = await axiosInstance.get(url, {
    params: {
      ...fromDate,
    },
  });
  return data;
};

export default bookingsService;
