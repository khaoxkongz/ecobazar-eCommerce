import { BannerSection } from "@/modules/web/components/banner-section"
import { BestSellerSection } from "@/modules/web/components/best-seller-section"
import { BlogSection } from "@/modules/web/components/blog-section"
import { CategoriesSection } from "@/modules/web/components/categories-section"
import { FeatureSection, SecondaryFeatureSection } from "@/modules/web/components/feature-section"
import { HeroSection } from "@/modules/web/components/hero-section"
import { LogoCloudSection } from "@/modules/web/components/logo-cloud-section"
import { ProductFeatureSection } from "@/modules/web/components/product-feature-section"
import { WcsSection } from "@/modules/web/components/wcs-section"
import { WcuSection } from "@/modules/web/components/wcu-section"

import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/")({
  component: HomeComponent,
  head: () => ({
    meta: [
      { title: "Ecobazar eCommerce" },
      { name: "description", content: "Ecobazar eCommerce is a web application" },
    ],
  }),
})

function HomeComponent() {
  return (
    <div className="flex flex-1 flex-col gap-10">
      <HeroSection className="py-16" />
      <FeatureSection className="py-10" />
      <ProductFeatureSection className="py-10" />

      <div>
        <CategoriesSection className="py-10" />
        <WcuSection className="py-10" />
      </div>

      <SecondaryFeatureSection className="py-20" />
      <BannerSection className="py-10" />
      <BestSellerSection className="py-10" />
      <BlogSection className="py-20" />
      <WcsSection className="py-20" />
      <LogoCloudSection className="pb-20" />
    </div>
  )
}
