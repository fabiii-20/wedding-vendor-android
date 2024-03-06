import axiosInstance from "./index";

const ListingService = {};

const url = "/listing";

ListingService.fetchListings = async () => {
  const { data } = await axiosInstance.get(url);
  return data;
};

ListingService.fetchListingDetails = async (id) => {
  const { data } = await axiosInstance.get(`${url}/${id}`);
  return data;
};

export default ListingService;
