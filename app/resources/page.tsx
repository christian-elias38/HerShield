"use client";

import AppShell from "@/components/AppShell";
import { useI18n } from "@/lib/i18n";

export default function ResourcesPage() {
  const { lang, t } = useI18n();

  const guides = [
    {
      title: lang === "am" ? "በቴክኖሎጂ የሚፈጸም የፆታ ጥቃት (TFGBV)" : lang === "om" ? "Miidhaa Saalaa Teeknooloojiin Deeggarame" : "Understanding Technology-Facilitated GBV",
      body:
        lang === "am"
          ? "ያለ ፈቃድ ፎቶ ማጋራት፣ የይለፍ ቃል መጠየቅ፣ በቡድን ውይይት ማዋከብ እና ቦታን በሚስጥር መከታተል በዲጂታል ዓለም የሚፈጸሙ የጥቃት ዓይነቶች ናቸው።"
          : lang === "om"
            ? "Suuraa hayyama malee qooduu, jecha iccitii gaafachuu, fi bakka namaa dhoksaan hordofuun miidhaa dijitaalaa ti."
            : "Non-consensual image sharing, cyberstalking, online harassment, and pressuring someone for passwords or location tracking are forms of TFGBV.",
    },
    {
      title: lang === "am" ? "ዲጂታል መብቶች እና ፈቃድ" : lang === "om" ? "Mirga Dijitaalaa fi Hayyama" : "Digital Rights & Consent",
      body:
        lang === "am"
          ? "የግል መልዕክቶች እና ፎቶዎች የባለቤቱ ናቸው። አንድ ሰው በሚስጥር የላከውን ነገር ለሌሎች ማጋራት ፈቃድን መጣስ ነው።"
          : lang === "om"
            ? "Ergaan fi suuraan dhuunfaa kan abbaa isaa ti. Hayyama malee nama biraatti dabarsuun mirga cabsuu dha."
            : "Private messages and photos belong to the person they are about. Sharing or screenshotting private content without explicit consent violates digital rights.",
    },
  ];

  return (
    <AppShell
      title={t.nav.resources}
      subtitle="Multilingual GBV awareness, digital rights education, and support directory."
      breadcrumb={t.nav.resources}
    >
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          {guides.map((g) => (
            <section key={g.title} className="rounded-3xl border border-[#e9dfd5] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-xl text-plum-deep">{g.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5e4a56]">{g.body}</p>
            </section>
          ))}
        </div>

        <section className="rounded-3xl border border-amber-300 bg-amber-50 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-xl text-plum-deep">Support Organizations Directory (Ethiopia)</h2>
            <span className="rounded-full bg-amber-200 px-3 py-1 text-[11px] font-semibold text-amber-950">
              Verification Pending Placeholder
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-amber-950">
            HerShield never fabricates phone numbers or unverified contact details. Verified local Ethiopian hotlines, campus counseling offices, and legal aid contacts are populated only after official partner verification.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-amber-900">
            <li>• <strong>University Student Counseling &amp; Gender Office:</strong> Check your campus student affairs directory for verified reporting channels.</li>
            <li>• <strong>Trusted Local Support:</strong> Reach out to a trusted family member, teacher, or community elder if you need immediate in-person help.</li>
            <li>• <strong>Emergency:</strong> If you are in immediate physical danger, contact your local emergency services.</li>
          </ul>
        </section>
      </div>
    </AppShell>
  );
}
