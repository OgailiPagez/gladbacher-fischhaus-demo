import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Specialties } from "@/components/sections/specialties";
import { MenuPreview } from "@/components/sections/menu-preview";
import { GalleryPreview } from "@/components/sections/gallery-preview";
import { Reviews } from "@/components/sections/reviews";
import { ContactCta } from "@/components/sections/contact-cta";

export default function HomePage() {
  return (
    <>
      {/* Rhythmus dunkel → hell → dunkel … für bewusste, luxuriöse Gliederung */}
      <Hero /> {/* dunkel */}
      <Features /> {/* hell */}
      <Specialties /> {/* dunkel */}
      <MenuPreview /> {/* hell */}
      <GalleryPreview /> {/* dunkel */}
      <Reviews /> {/* hell */}
      <ContactCta /> {/* dunkel */}
    </>
  );
}
