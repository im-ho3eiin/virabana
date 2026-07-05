import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import FeaturedProjects from "@/components/sections/featured-projects";
import AboutCompany from "@/components/sections/about-company";
import LatestBlog from "@/components/sections/latest-blog";
import CTA from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedProjects />
      <AboutCompany />
      <LatestBlog />
      <CTA />
    </>
  );
}
