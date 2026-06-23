import { getLocale } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { FAQItem } from "@/components/ui/FAQItem";
import { Section } from "@/components/ui/Section";
import { getContent, isSupportedLocale, type SiteLocale } from "@/data/content";
import { getFaqItems } from "@/data/faq";

const ctaLabelByLocale: Record<SiteLocale, string> = {
  fr: "Poser une question",
  en: "Ask a question",
};

export async function FAQPreviewSection() {
  const rawLocale = await getLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : "fr";
  const content = getContent(locale);
  const faqItems = getFaqItems(locale);

  return (
    <Section
      description={content.home.faqPreview.description}
      eyebrow="FAQ"
      id="faq"
      title={content.home.faqPreview.title}
      tone="muted"
    >
      <div className="max-w-4xl space-y-4">
        {faqItems.slice(0, 5).map((item) => (
          <FAQItem answer={item.answer} key={item.question} question={item.question} />
        ))}
      </div>
      <div className="mt-8">
        <Button href="/contact#formulaire-contact" variant="secondary">
          {ctaLabelByLocale[locale]}
        </Button>
      </div>
    </Section>
  );
}
