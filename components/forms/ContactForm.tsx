"use client";

import { useId, useState, useTransition } from "react";
import type { FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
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
  subject: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const contactForm = content.contact.form;

const initialState: FormState = {
  consent: false,
  email: "",
  location: "",
  message: "",
  name: "",
  profile: "",
  subject: "",
};

const fieldClassName =
  "w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

const errorFieldClassName =
  "border-red-300 bg-red-50/60 focus:border-red-500 focus:ring-red-500/20";

function validateForm(formState: FormState) {
  const errors: FormErrors = {};

  if (!formState.name.trim()) {
    errors.name = "Indiquez votre nom.";
  }

  if (!formState.email.trim()) {
    errors.email = "Indiquez votre email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
    errors.email = "Indiquez un email valide.";
  }

  if (!formState.location.trim()) {
    errors.location = "Indiquez votre ville ou pays.";
  }

  if (!formState.profile.trim()) {
    errors.profile = "Sélectionnez votre profil.";
  }

  if (!formState.subject.trim()) {
    errors.subject = "Indiquez un sujet.";
  }

  if (!formState.message.trim()) {
    errors.message = "Décrivez votre demande.";
  }

  if (!formState.consent) {
    errors.consent = "Vous devez accepter l’utilisation de ces informations pour recevoir une réponse.";
  }

  return errors;
}

function getFieldClassName(hasError: boolean) {
  return [fieldClassName, hasError ? errorFieldClassName : ""].join(" ").trim();
}

export function ContactForm() {
  const formId = useId();
  const [formState, setFormState] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPending, startTransition] = useTransition();

  function updateField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setFormState((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const nextErrors = { ...current };
      delete nextErrors[key];
      return nextErrors;
    });
  }

  function getErrorId(field: keyof FormState) {
    return `${formId}-${field}-error`;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm(formState);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setIsSubmitted(false);
      return;
    }

    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setIsSubmitted(true);
      setFormState(initialState);
    });
  }

  return (
    <div className="space-y-6">
      {isSubmitted ? (
        <div
          aria-live="polite"
          className="rounded-[24px] border border-success/20 bg-success/8 px-5 py-4"
          role="status"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-success">
            {contactForm.successTitle}
          </p>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            {contactForm.successDescription}
          </p>
        </div>
      ) : null}

      {Object.keys(errors).length > 0 ? (
        <div
          aria-live="assertive"
          className="rounded-[24px] border border-red-200 bg-red-50 px-5 py-4 text-sm leading-7 text-red-800"
          role="alert"
        >
          Vérifiez les champs indiqués avant d’envoyer votre demande.
        </div>
      ) : null}

      <Card className="rounded-lg border-primary/10">
        <div className="mb-7">
          <Badge>Formulaire</Badge>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
            {contactForm.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            {contactForm.description}
          </p>
        </div>

        <form className="space-y-5" noValidate onSubmit={handleSubmit}>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground" htmlFor={`${formId}-name`}>
                Nom
              </label>
              <input
                aria-describedby={errors.name ? getErrorId("name") : undefined}
                aria-invalid={Boolean(errors.name)}
                className={getFieldClassName(Boolean(errors.name))}
                id={`${formId}-name`}
                name="name"
                onChange={(event) => updateField("name", event.target.value)}
                type="text"
                value={formState.name}
              />
              {errors.name ? (
                <p className="text-sm leading-6 text-red-700" id={getErrorId("name")}>
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground" htmlFor={`${formId}-email`}>
                Email
              </label>
              <input
                aria-describedby={errors.email ? getErrorId("email") : undefined}
                aria-invalid={Boolean(errors.email)}
                className={getFieldClassName(Boolean(errors.email))}
                id={`${formId}-email`}
                inputMode="email"
                name="email"
                onChange={(event) => updateField("email", event.target.value)}
                type="email"
                value={formState.email}
              />
              {errors.email ? (
                <p className="text-sm leading-6 text-red-700" id={getErrorId("email")}>
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground" htmlFor={`${formId}-location`}>
                Ville / pays
              </label>
              <input
                aria-describedby={errors.location ? getErrorId("location") : undefined}
                aria-invalid={Boolean(errors.location)}
                className={getFieldClassName(Boolean(errors.location))}
                id={`${formId}-location`}
                name="location"
                onChange={(event) => updateField("location", event.target.value)}
                type="text"
                value={formState.location}
              />
              {errors.location ? (
                <p className="text-sm leading-6 text-red-700" id={getErrorId("location")}>
                  {errors.location}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground" htmlFor={`${formId}-profile`}>
                Profil
              </label>
              <select
                aria-describedby={errors.profile ? getErrorId("profile") : undefined}
                aria-invalid={Boolean(errors.profile)}
                className={getFieldClassName(Boolean(errors.profile))}
                id={`${formId}-profile`}
                name="profile"
                onChange={(event) => updateField("profile", event.target.value)}
                value={formState.profile}
              >
                <option disabled value="">
                  Sélectionnez un profil
                </option>
                {contactForm.profileOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.profile ? (
                <p className="text-sm leading-6 text-red-700" id={getErrorId("profile")}>
                  {errors.profile}
                </p>
              ) : null}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground" htmlFor={`${formId}-subject`}>
              Sujet
            </label>
            <input
              aria-describedby={errors.subject ? getErrorId("subject") : undefined}
              aria-invalid={Boolean(errors.subject)}
              className={getFieldClassName(Boolean(errors.subject))}
              id={`${formId}-subject`}
              name="subject"
              onChange={(event) => updateField("subject", event.target.value)}
              type="text"
              value={formState.subject}
            />
            {errors.subject ? (
              <p className="text-sm leading-6 text-red-700" id={getErrorId("subject")}>
                {errors.subject}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground" htmlFor={`${formId}-message`}>
              Message
            </label>
            <textarea
              aria-describedby={errors.message ? getErrorId("message") : undefined}
              aria-invalid={Boolean(errors.message)}
              className={[
                "min-h-40 resize-y",
                getFieldClassName(Boolean(errors.message)),
              ].join(" ")}
              id={`${formId}-message`}
              name="message"
              onChange={(event) => updateField("message", event.target.value)}
              value={formState.message}
            />
            {errors.message ? (
              <p className="text-sm leading-6 text-red-700" id={getErrorId("message")}>
                {errors.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <label
              className={[
                "flex items-start gap-3 rounded-2xl border bg-surface-alt/60 px-4 py-4",
                errors.consent ? "border-red-300 bg-red-50/70" : "border-border/80",
              ].join(" ")}
              htmlFor={`${formId}-consent`}
            >
              <input
                aria-describedby={errors.consent ? getErrorId("consent") : undefined}
                aria-invalid={Boolean(errors.consent)}
                checked={formState.consent}
                className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-2 focus:ring-primary/30"
                id={`${formId}-consent`}
                name="consent"
                onChange={(event) => updateField("consent", event.target.checked)}
                type="checkbox"
              />
              <span className="text-sm leading-6 text-muted">{contactForm.consent}</span>
            </label>
            {errors.consent ? (
              <p className="text-sm leading-6 text-red-700" id={getErrorId("consent")}>
                {errors.consent}
              </p>
            ) : null}
          </div>

          <Button disabled={isPending} size="lg" type="submit">
            {isPending ? contactForm.pendingLabel : contactForm.submitLabel}
          </Button>
        </form>
      </Card>
    </div>
  );
}
