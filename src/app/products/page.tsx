import ProductCollectionsPageheader from '@/components/sections/ProductCollectionsPageheader'
import ProductCollectionsProductgrid from '@/components/sections/ProductCollectionsProductgrid'
import ProductCollectionsFeatures from '@/components/sections/ProductCollectionsFeatures'
import ProductCollectionsGallery from '@/components/sections/ProductCollectionsGallery'

export default function ProductCollectionsPage() {
  return (
    <>
      <ProductCollectionsPageheader />
      <ProductCollectionsProductgrid />
      <ProductCollectionsFeatures />
      <ProductCollectionsGallery />
    </>
  )
}