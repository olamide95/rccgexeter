import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";

export const metadata = { title: "Gallery — RCCG Glory of God Parish, Exeter" };

export default async function GalleryPage() {
  const c = await getContent();
  return (
    <>
      <PageHero crumb="Gallery" heading="Life at *Glory House.*" image={c.media.galleryHero}
        lede="Sundays, conventions, outreach days and the ordinary moments in between." />
      <section className="bg-limestone py-20 md:py-28">
        <div className="container-grid"><Gallery items={c.gallery} feature /></div>
      </section>
    </>
  );
}
