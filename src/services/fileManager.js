import axiosInstance from "./index";

const fileManagerService = {};
const apiRoute = "/filemanager";

const uploadImages = async (data) => {
  const res = await axiosInstance({
    url: `${apiRoute}/images/upload`,
    method: "POST",
    data,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

fileManagerService.uploadImages = uploadImages;

fileManagerService.getImageUrl = async (file, category) => {
  console.log(file);
  const formData = new FormData();
  formData.append("files", {
    uri: file,
    type: "image/png",
    name: "image.png",
  });
  formData.append("imageFor", "user");
  const urls = await uploadImages(formData);

  return urls;
};

fileManagerService.getImagesUrl = async (files, category) => {
  console.log(files);
  const formData = new FormData();

  files.forEach((file) => {
    formData.append("files", {
      uri: file.url,
      type: "image/png",
      name: "image.png",
    });
  });

  formData.append("imageFor", "user");

  const urls = await uploadImages(formData);

  if (urls) {
    return urls;
  }

  return [];
};

fileManagerService.updateImagesUrl = async (files) => {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append("files", {
      uri: file.uri,
      type: "image/png",
      name: "image.png",
    });
  });

  formData.append("imageFor", "user");

  const urls = await uploadImages(formData);

  if (urls) {
    return urls;
  }

  return [];
};

export default fileManagerService;
