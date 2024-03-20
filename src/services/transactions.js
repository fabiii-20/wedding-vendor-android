import axiosInstance from "./index";

const transactionService = {};

transactionService.createTransactions = async (formData) => {
  const url = "/transactions/create";
  const { data } = await axiosInstance.post(url, formData);
  return data;
};

export default transactionService;
