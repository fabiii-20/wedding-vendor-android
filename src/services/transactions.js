import axiosInstance from "./index";

const transactionService = {};

transactionService.createTransactions = async (formData) => {
  const url = "/transactions/create";
  const { data } = await axiosInstance.post(url, formData);
  return data;
};

transactionService.fetchTransactions = async (page, filters) => {
  const url = "/transactions/get/all/vendor";
  const { data } = await axiosInstance.get(url, {
    params: {
      page: page,
      limit: 10,
      ...filters,
    },
  });
  return data;
};

export default transactionService;
