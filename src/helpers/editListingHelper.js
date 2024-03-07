export const editListingFormData = (daysWithIntervals) => {
  return {
    daysWithIntervals,
  };
};

export const editAllListingFormdata = (editData, images) => {
  const {
    editName,
    editcategoryName,
    editDescription,
    editprice,
    editadvanceAmount,
    editselectedImages,
    editcoordinates,
    editLocation,
    editlinks,
    editAmenities,
    editcategoryQusetions,
    longitude,
    latitude,
  } = editData;

  const location =
    typeof editLocation === "object"
      ? {
          latitude: editLocation?.geometry?.location?.lat,
          longitude: editLocation?.geometry?.location?.lng,
        }
      : editcoordinates;

  return {
    name: editName,
    categoryId: editcategoryName?._id,
    description: editDescription,
    price: editprice,
    advanceAmount: editadvanceAmount,
    address:
      typeof editLocation === "object"
        ? editLocation?.formattedAddress
        : editLocation,
    amentiesNames: editAmenities,
    images: images,
    videos: editlinks,
    categoryQusetions: editcategoryQusetions,
    location,
  };
};
