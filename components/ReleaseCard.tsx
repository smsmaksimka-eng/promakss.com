"use client";

import Image from "next/image";
import { FaYandex } from "react-icons/fa";
import { SiSpotify, SiVk, SiYoutube } from "react-icons/si";
import { reachMetrikaGoal, streamGoals } from "@/lib/yandex-metrika";

const platforms = [
  { key: "yandex", label: "Яндекс Музыка", icon: FaYandex },
  { key: "vk", label: "VK Музыка", icon: SiVk },
  { key: "youtube", label: "YouTube", icon: SiYoutube },
  { key: "spotify", label: "Spotify", icon: SiSpotify },
] as const;

type Release = {
  title: string;
  cover: string;
  description?: string;
  links: Record<keyof typeof streamGoals, string>;
};

const releaseGoals: Record<string, string | undefined> = {
  "/releases/voices-of-planets.png": "release_voices_of_planets",
  "/releases/aesthetic-girl.png": "release_aesthetic_girl",
  "/releases/mi-amor.png": "release_mi_amor",
  "/releases/ne-zabyvai.png": "release_ne_zabyvai",
  "/releases/maa-to-maa.png": "release_maa_to_maa",
  "/releases/slavic-folk.png": "release_slavic_folk",
  "/releases/hedgehog-in-the-fog.png": "release_hedgehog_in_the_fog",
};

export default function ReleaseCard({ release, featured, priority }: {
  release: Release;
  featured: boolean;
  priority: boolean;
}) {
  return (
    <article className={`min-w-0 rounded-2xl border p-2 text-[var(--color-cream)] lg:px-2.5 lg:pt-2.5 ${
      featured
        ? "border-[#b9853d]/65 bg-[rgba(25,23,21,0.78)] shadow-[0_0_18px_rgba(205,155,73,0.13)]"
        : "border-[#b9853d]/35 bg-[rgba(25,23,21,0.64)]"
    }`}>
      <div className="relative aspect-square overflow-hidden rounded-xl">
        <Image
          src={release.cover}
          alt={`Обложка «${release.title}»`}
          fill
          priority={priority}
          sizes="(min-width: 1120px) 231px, (min-width: 1024px) calc(25vw - 49px), (min-width: 768px) calc(33.33vw - 45px), calc(50vw - 40px)"
          className="object-cover"
        />
      </div>
      <h3 className="mt-2 break-words text-base font-semibold leading-tight tracking-[0.02em] lg:text-lg lg:leading-tight">{release.title}</h3>
      {release.description && (
        <p className="mt-1 break-words text-xs leading-[1.35] opacity-70 lg:text-[13px]">{release.description}</p>
      )}
      <div className="mt-1.5 grid grid-cols-4">
        {platforms.filter(({ key }) => release.links[key]).map(({ key, label, icon: Icon }) => (
          <a
            key={key}
            href={release.links[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${release.title} — ${label}`}
            className="flex h-11 items-center justify-center rounded-lg text-[#d3a457] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-current"
            onClick={() => {
              const goal = releaseGoals[release.cover];
              if (goal) reachMetrikaGoal(goal);
              reachMetrikaGoal(streamGoals[key]);
            }}
          >
            <Icon aria-hidden="true" className="h-5 w-5" />
          </a>
        ))}
      </div>
    </article>
  );
}
