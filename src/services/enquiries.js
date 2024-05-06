import axiosInstance from "./index";

const EnquiryService = {};

EnquiryService.fetchenquiries = async (page, filters) => {
  const url = "/enquiry/list/all/vendor";

  const { data } = await axiosInstance.get(url, {
    params: {
      limit: 6,
      page: page,
      ...filters,
    },
  });
  return data;
};

EnquiryService.fetchenquiriesDetails = async (id) => {
  const url = `/enquiry/${id}`;
  const { data } = await axiosInstance.get(url);
  return data;
};

EnquiryService.updateEnquiryStatus = async (id, formData) => {
  const url = `/enquiry/${id}/update`;
  const { data } = await axiosInstance.put(url, formData);
  return data;
};

EnquiryService.createEnquiry = async (formData) => {
  const url = `/enquiry/create`;
  const { data } = await axiosInstance.post(url, formData);
  return data;
};

export default EnquiryService;
