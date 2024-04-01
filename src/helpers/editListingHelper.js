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
    editcategoryQuestions,
    longitude,
    latitude,
    editeventType,
    editAddons,
  } = editData;

  const location =
    typeof editLocation === "object"
      ? {
          latitude: editLocation?.geometry?.location?.lat,
          longitude: editLocation?.geometry?.location?.lng,
        }
      : {
          longitude: editcoordinates?.coordinates[1],
          latitude: editcoordinates?.coordinates[0],
          locationName: editcoordinates?.locationName,
        };

  return {
    name: editName,
    categoryId: editcategoryName?._id,
    description: editDescription,
    advanceAmount: Number(editadvanceAmount),
    address:
      typeof editLocation === "object"
        ? editLocation?.formattedAddress
        : editLocation,
    amenitiesNames: editAmenities,
    images: images,
    videos: editlinks,
    categoryQuestions: editcategoryQuestions,
    location,
    eventTypes: editeventType,
    addOns: editAddons,
  };
};
