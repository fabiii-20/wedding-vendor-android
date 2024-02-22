import axiosInstance from "./index";

const ListingService = {};

ListingService.fetchListings = async () => {
  const url = "/listing";
  const { data } = await axiosInstance.get(url);
  return data;
};

export default ListingService;
