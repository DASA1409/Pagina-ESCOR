const BASE_URL = 'https://cdn.imagin.studio/getImage'

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function getCarImageUrl(make, model, angle = '01') {
  const params = new URLSearchParams({
    customer: 'img',
    make: slugify(make),
    modelFamily: slugify(model),
    angle,
    zoomType: 'fullscreen',
  })
  return `${BASE_URL}?${params.toString()}`
}

export function getVehicleImageUrl(vehicle, angle = '01') {
  return vehicle.imageUrl || getCarImageUrl(vehicle.make, vehicle.model, angle)
}

export function getCarImageGallery(make, model) {
  return [getCarImageUrl(make, model)]
}

export function getVehicleImageGallery(vehicle) {
  const uploadedImages = Array.isArray(vehicle.imageUrls)
    ? [...new Set(vehicle.imageUrls
      .filter((imageUrl) => typeof imageUrl === 'string' && imageUrl.trim())
      .map((imageUrl) => imageUrl.trim()))].slice(0, 5)
    : []

  if (uploadedImages.length) return uploadedImages
  return [vehicle.imageUrl || getCarImageUrl(vehicle.make, vehicle.model)]
}
