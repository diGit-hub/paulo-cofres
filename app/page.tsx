import CardProduct from "@/components/ui/CardProduct";
import CustomHeader from "@/components/ui/CustomHeader";
import Footer from "@/components/ui/Footer";
import SectionHero from "@/components/ui/SectionHero";
import SectionProducts from "@/components/ui/SectionProducts";
import SectionFeatures from "@/components/ui/SectionFeatures";
import SectionTestimonials from "@/components/ui/SectionTestimonials";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <CustomHeader />
      <main className="flex-1 w-full">
        <SectionHero />
        <SectionProducts />
        <SectionFeatures />
        <SectionTestimonials />
      </main>
      <Footer />
    </div>
  )
}
