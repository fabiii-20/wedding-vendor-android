export const generateListingFormData = (
  name,
  vendorId,
  catagoryId,
  slotType,
  daysWithIntervals,
  description,
  address,
  price,
  advanceAmount,
  amentiesNames,
  images,
  videos,
  categoryQuestions,
  longitude,
  latitude
) => {
  return {
    name,
    vendorId,
    catagoryId,
    slotType,
    daysWithIntervals,
    description,
    address,
    price,
    advanceAmount,
    amentiesNames,
    images,
    videos,
    categoryQuestions,
    location: {
      longitude,
      latitude,
    },
  };
};
