"use client";

import { useLocale } from "next-intl";
import { useId, useState, useTransition } from "react";
import type { FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getContent } from "@/data/content";

type FormState = {
  consent: boolean;
  email: string;
  location: string;
  message: string;
  name: string;
  profile: string;
  subject: string;
  // Honeypot — kept empty by humans, hidden from view.
  company: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

type FormMessages = {
  fields: {
    name: string;
    email: string;
    location: string;
    profile: string;
    subject: string;
    message: string;
  };
  profilePlaceholder: string;
  badge: string;
  errorsBanner: string;
  validation: Record<keyof FormState, string>;
  submitFailed: string;
  networkError: string;
};

const formMessages: Record<"fr" | "en", FormMessages> = {
  fr: {
    fields: {
      name: "Nom",
      email: "Email",
      location: "Ville / pays",
      profile: "Profil",
      subject: "Sujet",
      message: "Message",
    },
    profilePlaceholder: "Sélectionnez un profil",
    badge: "Formulaire",
    errorsBanner: "Vérifiez les champs indiqués avant d’envoyer votre demande.",
    validation: {
      name: "Indiquez votre nom.",
      email: "Indiquez un email valide.",
      location: "Indiquez votre ville ou pays.",
      profile: "Sélectionnez votre profil.",
      subject: "Indiquez un sujet.",
      message: "Décrivez votre demande.",
      consent:
        "Vous devez accepter l’utilisation de ces informations pour recevoir une réponse.",
      company: "",
    },
    submitFailed: "L’envoi a échoué. Merci de réessayer.",
    networkError:
      "Impossible de joindre le service de contact. Vérifiez votre connexion et réessayez.",
  },
  en: {
    fields: {
      name: "Name",
      email: "Email",
      location: "City / country",
      profile: "Profile",
      subject: "Subject",
      message: "Message",
    },
    profilePlaceholder: "Select a profile",
    badge: "Form",
    errorsBanner: "Please check the highlighted fields before sending your request.",
    validation: {
      name: "Please enter your name.",
      email: "Please enter a valid email.",
      location: "Please enter your city or country.",
      profile: "Please select your profile.",
      subject: "Please enter a subject.",
      message: "Please describe your request.",
      consent:
        "You must agree to the use of this information in order to receive a reply.",
      company: "",
    },
    submitFailed: "Sending failed. Please try again.",
    networkError:
      "Could not reach the contact service. Check your connection and try again.",
  },
};

const initialState: FormState = {
  consent: false,
  email: "",
  location: "",
  message: "",
  name: "",
  profile: "",
  subject: "",
  company: "",
};

const fieldClassName =
  "w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

const errorFieldClassName =
  "border-red-300 bg-red-50/60 focus:border-red-500 focus:ring-red-500/20";

function validateForm(formState: FormState, messages: FormMessages["validation"]) {
  const errors: FormErrors = {};

  if (!formState.name.trim()) {
    errors.name = messages.name;
  }

  if (!formState.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
    errors.email = messages.email;
  }

  if (!formState.location.trim()) {
    errors.location = messages.location;
  }

  if (!formState.profile.trim()) {
    errors.profile = messages.profile;
  }

  if (!formState.subject.trim()) {
    errors.subject = messages.subject;
  }

  if (!formState.message.trim()) {
    errors.message = messages.message;
  }

  if (!formState.consent) {
    errors.consent = messages.consent;
  }

  return errors;
}

function getFieldClassName(hasError: boolean) {
  return [fieldClassName, hasError ? errorFieldClassName : ""].join(" ").trim();
}

export function ContactForm() {
  const locale = useLocale();
  const content = getContent(locale);
  const contactForm = content.contact.form;
  const messages = formMessages[locale === "en" ? "en" : "fr"];
  const formId = useId();
  const [formState, setFormState] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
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
    setSubmitError(null);

    const nextErrors = validateForm(formState, messages.validation);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setIsSubmitted(false);
      return;
    }

    startTransition(async () => {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formState),
        });

        if (!response.ok) {
          const data = (await response.json().catch(() => null)) as
            | { error?: string }
            | null;
          setSubmitError(data?.error ?? messages.submitFailed);
          setIsSubmitted(false);
          return;
        }

        setIsSubmitted(true);
        setFormState(initialState);
      } catch {
        setSubmitError(messages.networkError);
        setIsSubmitted(false);
      }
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
          {messages.errorsBanner}
        </div>
      ) : null}

      {submitError ? (
        <div
          aria-live="assertive"
          className="rounded-[24px] border border-red-200 bg-red-50 px-5 py-4 text-sm leading-7 text-red-800"
          role="alert"
        >
          {submitError}
        </div>
      ) : null}

      <Card className="rounded-lg border-primary/10">
        <div className="mb-7">
          <Badge>{messages.badge}</Badge>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
            {contactForm.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            {contactForm.description}
          </p>
        </div>

        <form className="space-y-5" noValidate onSubmit={handleSubmit}>
          <div aria-hidden="true" className="hidden">
            <label htmlFor={`${formId}-company`}>Ne pas remplir</label>
            <input
              autoComplete="off"
              id={`${formId}-company`}
              name="company"
              onChange={(event) => updateField("company", event.target.value)}
              tabIndex={-1}
              type="text"
              value={formState.company}
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground" htmlFor={`${formId}-name`}>
                {messages.fields.name}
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
                {messages.fields.email}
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
                {messages.fields.location}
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
                {messages.fields.profile}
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
                  {messages.profilePlaceholder}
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
              {messages.fields.subject}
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
              {messages.fields.message}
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
