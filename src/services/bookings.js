import axiosInstance from "./index";

const bookingsService = {};

bookingsService.fetchbookings = async (status, filters, page) => {
  console.log("from booking service--->", page);
  const url = "/booking/get/vendor";
  const { data } = await axiosInstance.get(url, {
    params: {
      page: page,
      limit: page ? 2 : null,
      bookingStatus: status,
      ...filters,
    },
  });
  return data;
};

bookingsService.fetchbookingsDetails = async (id, itemId) => {
  const url = `/booking/${id}/item`;
  const { data } = await axiosInstance.get(url, {
    params: {
      itemId: itemId,
    },
  });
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

bookingsService.updateBookingStatus = async (id, formData) => {
  const url = `/booking/${id}/updateStatus/admin-vendor`;
  const { data } = await axiosInstance.patch(url, formData);
  return data;
};

export default bookingsService;
