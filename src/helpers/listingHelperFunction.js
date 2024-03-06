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
  categoryQusetions,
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
    categoryQusetions,
    location: {
      longitude,
      latitude,
    },
  };
};
