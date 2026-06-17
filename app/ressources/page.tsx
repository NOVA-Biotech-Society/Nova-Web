import type { Metadata } from "next";
import { ShortRoutePage } from "@/components/sections/ShortRoutePage";

export const metadata: Metadata = {
  title: "Ressources — Nova",
  description:
    "Ressources Nova en préparation pour les prochaines étapes du projet.",
};

export default function RessourcesPage() {
  return (
    <ShortRoutePage
      description="Les documents, visuels et supports de présentation seront ajoutés lorsqu’ils seront prêts à être partagés."
      label="Page simplifiée"
      title="Ressources en préparation"
      tone="resources"
    />
  );
}
