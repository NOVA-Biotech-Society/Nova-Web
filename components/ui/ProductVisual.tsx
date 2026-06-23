import Image from "next/image";
import { ProsthesisSceneLazy } from "@/components/ui/ProsthesisSceneLazy";

const DEFAULT_MODEL_SRC = "/models/nova-prototype.glb";

type ProductVisualImage = {
  alt: string;
  src: string;
};

type ProductVisualProps = {
  className?: string;
  image?: ProductVisualImage | null;
  /** Path to a GLB model; falls back to the procedural mesh when missing. */
  modelSrc?: string;
  note: string;
  title: string;
};

export function ProductVisual({ className, image, modelSrc = DEFAULT_MODEL_SRC }: ProductVisualProps) {
  if (!image) {
    return (
      <div className={["relative min-h-[24rem] overflow-hidden", className ?? ""].join(" ").trim()}>
        <ProsthesisSceneLazy modelSrc={modelSrc} />
      </div>
    );
  }

  return (
    <div
      className={[
        "relative min-h-[24rem] overflow-hidden rounded-lg border border-border/80 bg-[linear-gradient(145deg,#ffffff_0%,#eef6f9_100%)] p-6 shadow-[0_28px_72px_-44px_rgba(16,24,32,0.45)]",
        className ?? "",
      ]
        .join(" ")
        .trim()}
    >
      <Image
        alt={image.alt}
        className="h-full w-full object-contain"
        height={640}
        priority
        src={image.src}
        width={640}
      />
    </div>
  );
}
