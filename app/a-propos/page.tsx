import type { Metadata } from "next";
import { ShortRoutePage } from "@/components/sections/ShortRoutePage";

export const metadata: Metadata = {
  title: "À propos — Nova",
  description:
    "Présentation courte de la mission Nova et de son état de développement.",
};

export default function AProposPage() {
  return (
    <ShortRoutePage
      description="Nova est un projet étudiant en évolution, centré sur l’assistance au mouvement, la stabilité et la dignité."
      label="Page simplifiée"
      title="À propos de Nova"
      tone="about"
    />
  );
}
