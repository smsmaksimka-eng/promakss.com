import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReleaseCard from "@/components/ReleaseCard";
import album from "@/data/album.json";
import aestheticGirl from "@/data/aesthetic-girl.json";
import hedgehog from "@/data/release.json";
import miAmor from "@/data/mi-amor.json";
import neZabyvai from "@/data/ne-zabyvai.json";
import maaToMaa from "@/data/maa-to-maa.json";
import slavicFolk from "@/data/slavic-folk.json";
import deepAndChill from "@/data/deep-and-chill.json";
import sixthElement from "@/data/sixth-element.json";
import ulici from "@/data/ulici.json";
import tolkoMi from "@/data/tolko-mi.json";
import mandem from "@/data/mandem.json";
import again from "@/data/again.json";
import dozhd from "@/data/dozhd.json";
import naOstrie from "@/data/na-ostrie.json";
import salem from "@/data/salem.json";
import naGlubine from "@/data/na-glubine.json";
import nezhnost from "@/data/nezhnost.json";

const sections = [
  {
    title: "НОВЫЕ РЕЛИЗЫ",
    featured: true,
    releases: [nezhnost, naGlubine, salem, naOstrie],
  },
  {
    title: "ЕЩЁ МУЗЫКА",
    featured: false,
    releases: [
      { ...album, links: album }, dozhd, again, ulici, tolkoMi, sixthElement, mandem, slavicFolk,
      deepAndChill, maaToMaa, neZabyvai, hedgehog, aestheticGirl, miAmor,
    ],
  },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-[1120px] space-y-9 px-4 pt-2 md:space-y-12 md:px-6">
        {sections.map(({ title, featured, releases }) => (
          <section key={title} aria-label={title}>
            <h2 className="mb-4 text-lg font-semibold tracking-[0.14em] text-[var(--color-cream)] md:mb-5 md:text-[22px]">
              {title}
            </h2>
            <div className="grid grid-cols-2 items-start gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-5">
              {releases.map((release, index) => (
                <ReleaseCard
                  key={release.cover}
                  release={release}
                  featured={featured}
                  priority={featured && index === 0}
                />
              ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
