import type { Metadata } from "next";
import { SimplePageShell } from "@/components/SimplePageShell";
import { PHOTO_CREDITS } from "@/lib/carPhotos";

export const metadata: Metadata = {
  title: "Photo credits - Car Compare",
  description: "The photographers behind the car photos on Car Compare, with licences and sources.",
  alternates: { canonical: "https://krool.github.io/CarCompare/credits" },
};

const link = "text-amber-500 hover:text-amber-400 underline underline-offset-2";

export default function CreditsPage() {
  return (
    <SimplePageShell>
      <h1 className="text-3xl font-bold text-white">Photo credits</h1>
      <p className="text-gray-300 text-sm leading-relaxed mt-6">
        The car photos come from Wikimedia Commons, where these photographers share them under free
        licences. They were resized for this site, and the small ones cropped. The resized copies
        carry the same licence as the original.
      </p>
      <ul className="text-gray-300 text-sm leading-relaxed space-y-2 mt-6">
        {PHOTO_CREDITS.map((p) => (
          <li key={p.source} className="break-words">
            <a className={link} href={p.source} target="_blank" rel="noopener noreferrer">
              {p.title}
            </a>
            {" by "}
            {p.by}
            {", "}
            {p.licenseUrl ? (
              <a className={link} href={p.licenseUrl} target="_blank" rel="license noopener noreferrer">
                {p.license}
              </a>
            ) : (
              p.license
            )}
          </li>
        ))}
      </ul>
    </SimplePageShell>
  );
}
