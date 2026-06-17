import type { Metadata } from "next";
import { ShortRoutePage } from "@/components/sections/ShortRoutePage";

export const metadata: Metadata = {
  title: "Le dispositif — Nova",
  description:
    "Présentation courte du prototype Nova, recentrée vers la page principale.",
};

export default function DispositifPage() {
  return (
    <ShortRoutePage
      description="La présentation du dispositif est désormais concentrée sur la page principale, avec un aperçu visuel et les transitions ciblées."
      label="Page simplifiée"
      title="Le dispositif Nova"
      tone="device"
    />
  );
}
