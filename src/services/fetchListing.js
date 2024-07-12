import axiosInstance from "./index";

const ListingService = {};

const url = "/listing";

ListingService.fetchListings = async (page) => {
  console.log("page from listing-->", page);
  const { data } = await axiosInstance.get(url, {
    params: {
      page: page,
      limit: 5,
    },
  });
  return data;
};

ListingService.fetchCategoriesListings = async (date) => {
  const { data } = await axiosInstance.get(url, {
    params: {
      date: date,
    },
  });
  return data;
};

ListingService.fetchListingDetails = async (id) => {
  const { data } = await axiosInstance.get(`${url}/${id}`);
  return data;
};

ListingService.updateBlockedDates = async (id, formData) => {
  const route = `${url}/update/${id}/blocked-dates`;
  const { data } = await axiosInstance.patch(route, formData);
  return data;
};

ListingService.updateScheduleListings = async (id, formData) => {
  const route = `${url}/${id}/schedule`;
  const { data } = await axiosInstance.patch(route, formData);
  return data;
};

ListingService.updateListings = async (id, formData) => {
  const route = `${url}/update/${id}`;
  const { data } = await axiosInstance.patch(route, formData);
  return data;
};

ListingService.deleteListings = async (id, formData) => {
  const route = `${url}/${id}`;
  const { data } = await axiosInstance.delete(route, formData);
  return data;
};

ListingService.updateCustomPrices = async (id, formData) => {
  const route = `${url}/update/${id}/customPricing`;
  const { data } = await axiosInstance.patch(route, formData);
  return data;
};

export default ListingService;
