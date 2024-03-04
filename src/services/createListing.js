import axiosInstance from "./index";

const ListService = {};

ListService.createListings = async (formData) => {
  const url = "/listing/create/admin";
  const { data } = await axiosInstance.post(url, formData);
  return data;
};

export default ListService;
