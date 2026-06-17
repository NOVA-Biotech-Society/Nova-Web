import { Button } from "@/components/ui/Button";
import { FAQItem } from "@/components/ui/FAQItem";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";
import { faqItems } from "@/data/faq";

export function FAQPreviewSection() {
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
          Poser une question
        </Button>
      </div>
    </Section>
  );
}
