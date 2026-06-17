import type { Metadata } from "next";
import { ShortRoutePage } from "@/components/sections/ShortRoutePage";

export const metadata: Metadata = {
  title: "Fonctionnement — Nova",
  description:
    "Présentation courte du fonctionnement général du prototype Nova.",
};

export default function FonctionnementPage() {
  return (
    <ShortRoutePage
      description="Le fonctionnement est présenté en trois mouvements sur la page principale : descendre, position au sol et se relever."
      label="Page simplifiée"
      title="Fonctionnement"
      tone="functioning"
    />
  );
}
