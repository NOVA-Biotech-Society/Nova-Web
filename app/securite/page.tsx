import type { Metadata } from "next";
import { ShortRoutePage } from "@/components/sections/ShortRoutePage";

export const metadata: Metadata = {
  title: "Sécurité — Nova",
  description:
    "Présentation courte du cadre de prudence autour du prototype Nova.",
};

export default function SecuritePage() {
  return (
    <ShortRoutePage
      description="Nova reste présenté comme un prototype en développement : non commercialisé, à tester progressivement et à considérer avec prudence."
      label="Page simplifiée"
      title="Sécurité et transparence"
      tone="safety"
    />
  );
}
