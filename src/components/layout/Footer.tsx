import Image from "next/image";
import { assetPath } from "@/lib/assets";

function CopyrightYear() {
  return <>{new Date().getFullYear()}</>;
}

type Detail = { label: string; href?: string };

// Each big heading sits next to its own group of details.
// TODO: add the real Instagram and LinkedIn profile URLs as `href`.
const groups: { heading: string; details: Detail[] }[] = [
  {
    heading: "socials",
    details: [{ label: "instagram" }, { label: "LinkedIn" }],
  },
  {
    heading: "contact",
    details: [
      { label: "+27 79 107 1783", href: "tel:+27791071783" },
      { label: "thapelo@ramahlo.com", href: "mailto:thapelo@ramahlo.com" },
    ],
  },
  {
    heading: "find me",
    details: [{ label: "Johannesburg, SA" }],
  },
];

export function Footer() {
  return (
    <footer className="mt-16 rounded-t-[28px] bg-accent font-sans text-black">
      {/* The accent band spans the full width and keeps black text in both colour schemes;
          the content inside stays aligned with the rest of the page. */}
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pt-8 pb-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <Image
            src={assetPath("/logo.png")}
            alt="Logo"
            width={117}
            height={117}
            className="size-16 rounded-full border-2 border-neutral-300"
          />

          <dl className="grid grid-cols-[auto_auto] gap-x-10 gap-y-2 md:mr-6">
            {groups.map((group) => (
              <div key={group.heading} className="contents">
                <dt className="text-right text-4xl leading-[1.15] font-bold tracking-tight lowercase md:text-[2.75rem]">
                  {group.heading}
                </dt>
                <dd className="pt-1 text-sm leading-tight">
                  <ul>
                    {group.details.map((detail) => (
                      <li key={detail.label}>
                        {detail.href ? (
                          <a href={detail.href} className="hover:underline">
                            {detail.label}
                          </a>
                        ) : (
                          detail.label
                        )}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-2 text-base sm:flex-row sm:items-end sm:justify-between">
          <p>
            ©<CopyrightYear /> ramahlo Limited
          </p>
          {/* TODO: link these once the policy pages exist. */}
          <ul className="flex gap-3 md:mr-6">
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
