import axiosInstance from "./index";

const CategoryService = {};

CategoryService.fetchcategoryList = async () => {
  const url = "/category/get/all/admin";
  const { data } = await axiosInstance.get(url, {
    params: {
      listByOrder: true,
      status: "Active",
    },
  });
  return data;
};

CategoryService.fetchcategoryQuestions = async (categoryId) => {
  const url = "/categoryQuestions/get/all/admin";
  const { data } = await axiosInstance.get(url, {
    params: {
      categoryId: categoryId,
      status: "active",
    },
  });
  return data;
};

export default CategoryService;
