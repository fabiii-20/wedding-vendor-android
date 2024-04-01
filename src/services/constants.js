import axiosInstance from "./index";

const constantService = {};

constantService.fetchEventType = async () => {
  const url = "/eventType/get/all";
  const { data } = await axiosInstance.get(url);
  return data;
};

export default constantService;
