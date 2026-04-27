"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { content } from "@/data/content";

type FormState = {
  consent: boolean;
  email: string;
  location: string;
  message: string;
  name: string;
  profile: string;
};

const initialState: FormState = {
  consent: false,
  email: "",
  location: "",
  message: "",
  name: "",
  profile: content.contactPage.profileOptions[0],
};

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPending, startTransition] = useTransition();

  function updateField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setFormState((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setIsSubmitted(true);
      setFormState(initialState);
    });
  }

  return (
    <div className="space-y-6">
      {isSubmitted ? (
        <Card className="border-success/20 bg-success/8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-success">Demande envoyée</p>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{content.contactPage.success}</p>
        </Card>
      ) : null}

      <Card>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-foreground">Nom</span>
              <input
                className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                name="name"
                onChange={(event) => updateField("name", event.target.value)}
                required
                type="text"
                value={formState.name}
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-foreground">Email</span>
              <input
                className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                name="email"
                onChange={(event) => updateField("email", event.target.value)}
                required
                type="email"
                value={formState.email}
              />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-foreground">Ville / pays</span>
              <input
                className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                name="location"
                onChange={(event) => updateField("location", event.target.value)}
                required
                type="text"
                value={formState.location}
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-foreground">Profil</span>
              <select
                className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                name="profile"
                onChange={(event) => updateField("profile", event.target.value)}
                value={formState.profile}
              >
                {content.contactPage.profileOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-foreground">Message</span>
            <textarea
              className="min-h-40 w-full rounded-3xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              name="message"
              onChange={(event) => updateField("message", event.target.value)}
              required
              value={formState.message}
            />
          </label>

          <label className="flex items-start gap-3 rounded-2xl border border-border/80 bg-surface-alt/60 px-4 py-4">
            <input
              checked={formState.consent}
              className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
              name="consent"
              onChange={(event) => updateField("consent", event.target.checked)}
              required
              type="checkbox"
            />
            <span className="text-sm leading-6 text-muted">{content.contactPage.consent}</span>
          </label>

          <Button disabled={isPending} size="lg" type="submit">
            {isPending ? "Envoi en cours..." : "Envoyer ma demande"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
