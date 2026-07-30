"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ChangeEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

type ConnectionState = "idle" | "requesting" | "connected" | "unsupported" | "error";

type ConnectCopy = {
  badge: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  connectCta: string;
  secondaryCta: string;
  modalTitle: string;
  modalBody: string;
  confirmLabel: string;
  cancelLabel: string;
  statusIdle: string;
  statusRequesting: string;
  statusConnected: string;
  statusUnsupported: string;
  statusError: string;
  unsupportedTitle: string;
  unsupportedBody: string;
  poweredOn: string;
  poweredOff: string;
  powerLabel: string;
  modeLabel: string;
  heightLabel: string;
  weightLabel: string;
  sendLabel: string;
  pairingHint: string;
  linkHint: string;
};

const copy: Record<"fr" | "en", ConnectCopy> = {
  fr: {
    badge: "Connexion directe",
    eyebrow: "Contrôle Bluetooth",
    title: "Pointez, associez, pilotez l’exosquelette depuis votre téléphone.",
    subtitle:
      "Scannez le QR code, validez l’appairage Bluetooth, puis utilisez votre téléphone comme une télécommande digitale pour gérer l’alimentation, les modes et les paramètres utilisateur.",
    connectCta: "Ouvrir l’appairage Bluetooth",
    secondaryCta: "Voir les commandes",
    modalTitle: "Autoriser la connexion Bluetooth ?",
    modalBody:
      "Cette étape prépare une liaison sécurisée entre votre téléphone, le futur exosquelette Nova et le tableau de bord de contrôle.",
    confirmLabel: "Oui, connecter",
    cancelLabel: "Pas maintenant",
    statusIdle: "En attente d’appairage",
    statusRequesting: "Demande Bluetooth en cours",
    statusConnected: "Appareil connecté",
    statusUnsupported: "Bluetooth non disponible",
    statusError: "Connexion interrompue",
    unsupportedTitle: "Votre navigateur ne prend pas en charge Web Bluetooth.",
    unsupportedBody:
      "L’interface reste utilisable pour simuler la télécommande, mais l’appairage matériel nécessite un navigateur compatible sur mobile ou desktop.",
    poweredOn: "Allumé",
    poweredOff: "Éteint",
    powerLabel: "Alimentation",
    modeLabel: "Mode",
    heightLabel: "Taille",
    weightLabel: "Poids",
    sendLabel: "Envoyer au matériel",
    pairingHint: "L’exosquelette apparaîtra ici dès qu’il sera détecté.",
    linkHint: "Le tableau de bord pilote les réglages en temps réel.",
  },
  en: {
    badge: "Direct link",
    eyebrow: "Bluetooth control",
    title: "Point, pair, and run the exoskeleton from your phone.",
    subtitle:
      "Scan the QR code, confirm Bluetooth pairing, then use your phone as a digital remote for power, modes, and user settings.",
    connectCta: "Open Bluetooth pairing",
    secondaryCta: "Review controls",
    modalTitle: "Allow Bluetooth connection?",
    modalBody:
      "This prepares a secure link between your phone, the future Nova exoskeleton, and the control dashboard.",
    confirmLabel: "Yes, connect",
    cancelLabel: "Not now",
    statusIdle: "Waiting to pair",
    statusRequesting: "Bluetooth request in progress",
    statusConnected: "Device connected",
    statusUnsupported: "Bluetooth unavailable",
    statusError: "Connection interrupted",
    unsupportedTitle: "Your browser does not support Web Bluetooth.",
    unsupportedBody:
      "The interface still works as a simulation, but real hardware pairing requires a compatible browser on mobile or desktop.",
    poweredOn: "On",
    poweredOff: "Off",
    powerLabel: "Power",
    modeLabel: "Mode",
    heightLabel: "Height",
    weightLabel: "Weight",
    sendLabel: "Send to hardware",
    pairingHint: "The exoskeleton will appear here when it is detected.",
    linkHint: "The dashboard drives the settings in real time.",
  },
};

const modeOptions = ["Assist", "Calibrate", "Walk", "Stand"] as const;
type ModeOption = (typeof modeOptions)[number];

const panelVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

function resolveLocale(locale: string) {
  return locale === "en" ? "en" : "fr";
}

export function ConnectPage({ locale }: { locale: string }) {
  const labels = copy[resolveLocale(locale)];
  const [connectionState, setConnectionState] = useState<ConnectionState>("idle");
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isPowerOn, setIsPowerOn] = useState(false);
  const [mode, setMode] = useState<ModeOption>("Assist");
  const [height, setHeight] = useState(172);
  const [weight, setWeight] = useState(68);
  const [signal, setSignal] = useState(84);

  const connectionLabel = useMemo(() => {
    if (connectionState === "connected") return labels.statusConnected;
    if (connectionState === "requesting") return labels.statusRequesting;
    if (connectionState === "unsupported") return labels.statusUnsupported;
    if (connectionState === "error") return labels.statusError;
    return labels.statusIdle;
  }, [connectionState, labels]);

  useEffect(() => {
    const updateSignal = window.setInterval(() => {
      setSignal((current) => (current >= 99 ? 84 : current + 1));
    }, 2200);

    return () => window.clearInterval(updateSignal);
  }, []);

  async function connectBluetooth() {
    const bluetooth = (navigator as Navigator & { bluetooth?: { requestDevice: (options: { acceptAllDevices: boolean; optionalServices: string[] }) => Promise<{ gatt?: { connect: () => Promise<unknown> } }> } }).bluetooth;

    if (!bluetooth) {
      setConnectionState("unsupported");
      setIsModalOpen(false);
      return;
    }

    setConnectionState("requesting");

    try {
      const device = await bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ["battery_service", "device_information"],
      });

      if (device.gatt) {
        await device.gatt.connect();
      }

      setIsPowerOn(true);
      setConnectionState("connected");
      setIsModalOpen(false);
    } catch {
      setConnectionState("error");
      setIsModalOpen(false);
    }
  }

  function handleHeightChange(event: ChangeEvent<HTMLInputElement>) {
    setHeight(Number(event.target.value));
  }

  function handleWeightChange(event: ChangeEvent<HTMLInputElement>) {
    setWeight(Number(event.target.value));
  }

  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(44,111,142,0.18),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(120,167,194,0.18),transparent_26%),linear-gradient(135deg,#fafdfe_0%,#eef6f9_42%,#fffaf5_100%)] py-8 sm:py-12 lg:py-16">
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9 }}>
        <div className="absolute inset-x-0 top-0 h-64 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),transparent)]" />
        <div className="connect-aurora absolute left-[-8%] top-[8%] h-[26rem] w-[26rem] rounded-full blur-3xl" />
        <div className="connect-aurora connect-aurora-alt absolute right-[-12%] top-[22%] h-[22rem] w-[22rem] rounded-full blur-3xl" />
        <div className="connect-grid absolute inset-0 opacity-30" />
      </motion.div>

      <Container className="relative z-10 max-w-7xl">
        <motion.div className="mx-auto max-w-3xl text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
          <Badge className="border-primary/20 bg-white/80 shadow-[0_10px_36px_-22px_rgba(44,111,142,0.5)]">{labels.badge}</Badge>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.34em] text-primary/70">{labels.eyebrow}</p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-normal text-foreground sm:text-6xl lg:text-7xl">{labels.title}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">{labels.subtitle}</p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button className="shadow-[0_18px_48px_-28px_rgba(44,111,142,0.7)]" onClick={() => setIsModalOpen(true)} size="lg">
              {labels.connectCta}
            </Button>
            <Button href="#controls" size="lg" variant="secondary">
              {labels.secondaryCta}
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="mt-10 grid gap-4 md:grid-cols-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
        >
          {[
            {
              step: "01",
              title: "Scan the QR",
              body: "Open this flow on the phone that will act as the controller.",
            },
            {
              step: "02",
              title: "Approve Bluetooth",
              body: "Confirm the prompt as soon as it appears to enable device pairing.",
            },
            {
              step: "03",
              title: "Start controlling",
              body: "Switch power, tune body settings, and change modes from one place.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-[26px] border border-border/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(234,244,248,0.82))] p-5 text-left shadow-[0_18px_42px_-30px_rgba(16,24,32,0.24)] backdrop-blur-xl"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary/70">Step {item.step}</p>
              <h2 className="mt-3 text-lg font-semibold tracking-tight text-foreground">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
            </div>
          ))}
        </motion.div>

        <motion.div className="mt-12 grid items-start gap-6 lg:mt-16 lg:grid-cols-[minmax(0,1.04fr)_minmax(22rem,0.96fr)] xl:grid-cols-[minmax(0,1.08fr)_minmax(24rem,1fr)]" variants={listVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants}>
            <Card className="connect-shell relative overflow-hidden border-border/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.86),rgba(234,244,248,0.74))] p-0 shadow-[0_34px_80px_-44px_rgba(16,24,32,0.42)] backdrop-blur-xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(120,167,194,0.18),transparent_25%),linear-gradient(135deg,transparent,rgba(255,255,255,0.24)_50%,transparent)]" />
              <div className="relative grid min-h-[34rem] gap-6 p-6 sm:p-8 xl:grid-cols-[minmax(0,0.95fr)_minmax(18rem,0.72fr)] xl:p-10">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/85 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-foreground shadow-sm">
                      <span className={`h-2.5 w-2.5 rounded-full ${connectionState === "connected" ? "bg-success" : connectionState === "requesting" ? "bg-[#d7a318]" : "bg-primary"}`} />
                      {connectionLabel}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-primary/15 bg-primary/7 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{signal}% RSSI</span>
                    <span className="inline-flex items-center rounded-full border border-border/70 bg-white/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Nova Link v0.1</span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_14rem]">
                    <div className="rounded-[28px] border border-border/70 bg-white/78 p-5 shadow-[0_16px_38px_-28px_rgba(16,24,32,0.24)]">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary/80">{labels.powerLabel}</p>
                      <div className="mt-4 flex items-end justify-between gap-4">
                        <div>
                          <p className="text-4xl font-semibold tracking-tight text-foreground">{isPowerOn ? labels.poweredOn : labels.poweredOff}</p>
                          <p className="mt-2 max-w-md text-sm leading-6 text-muted">{labels.linkHint}</p>
                        </div>
                        <motion.div animate={{ boxShadow: isPowerOn ? "0 0 0 12px rgba(31,122,90,0.08)" : "0 0 0 0 rgba(31,122,90,0.0)" }} className={`flex h-16 w-16 items-center justify-center rounded-full border text-sm font-semibold ${isPowerOn ? "border-success bg-success text-white" : "border-border bg-surface text-foreground"}`} transition={{ duration: 0.9, repeat: Infinity, repeatType: "mirror" }}>
                          {isPowerOn ? "ON" : "OFF"}
                        </motion.div>
                      </div>
                    </div>

                    <div className="rounded-[28px] border border-border/70 bg-[#0f1720] p-5 text-white shadow-[0_22px_48px_-32px_rgba(16,24,32,0.55)]">
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-white/60">
                        <span>Nova core</span>
                        <span>{signal}%</span>
                      </div>
                      <div className="mt-4 relative flex aspect-square items-center justify-center overflow-hidden rounded-[24px] border border-white/10 bg-[radial-gradient(circle_at_center,rgba(120,167,194,0.24),transparent_36%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]">
                        <motion.div animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.95, 0.45] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }} className="absolute h-28 w-28 rounded-full border border-[#8fd4f4]/50" />
                        <motion.div animate={{ scale: [0.84, 1, 0.84], rotate: [0, 6, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} className="absolute h-40 w-40 rounded-full border border-white/14" />
                        <div className="relative z-10 flex flex-col items-center gap-3">
                          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[linear-gradient(180deg,#ffffff,#cfe7f2)] text-2xl font-semibold text-[#16324b] shadow-[0_20px_44px_-20px_rgba(143,212,244,0.75)]">N</div>
                          <p className="text-center text-sm leading-6 text-white/75">{labels.pairingHint}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {[
                      { label: labels.modeLabel, value: mode, accent: "from-[#d6eef8] to-white" },
                      { label: "Link latency", value: `${Math.max(8, 54 - Math.floor(signal / 2))} ms`, accent: "from-[#fff0dd] to-white" },
                      { label: "Packet health", value: `${Math.min(100, signal + 10)}%`, accent: "from-[#e7f8ee] to-white" },
                      { label: "Firmware", value: "ready", accent: "from-[#f4ecff] to-white" },
                    ].map((entry) => (
                      <div key={entry.label} className={`rounded-[24px] border border-border/70 bg-gradient-to-br ${entry.accent} p-4 shadow-[0_16px_38px_-28px_rgba(16,24,32,0.24)]`}>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{entry.label}</p>
                        <p className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{entry.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <motion.div className="relative overflow-hidden rounded-[28px] border border-border/70 bg-surface/85 p-5 shadow-[0_18px_48px_-30px_rgba(16,24,32,0.28)]" id="controls" variants={panelVariants} initial="hidden" animate="visible" transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
                  <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,rgba(44,111,142,0),rgba(44,111,142,0.82),rgba(120,167,194,0.14))]" />
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary/80">Command desk</p>
                      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Digital controller</h2>
                    </div>
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }} className="rounded-full border border-border/70 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                      Live
                    </motion.div>
                  </div>

                  <div className="mt-6 space-y-5">
                    <label className="block">
                      <div className="mb-2 flex items-center justify-between text-sm font-medium text-foreground">
                        <span>{labels.powerLabel}</span>
                        <button aria-pressed={isPowerOn} className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${isPowerOn ? "bg-success text-white" : "bg-surface-alt text-foreground"}`} onClick={() => setIsPowerOn((current) => !current)} type="button">
                          {isPowerOn ? labels.poweredOn : labels.poweredOff}
                        </button>
                      </div>
                      <div className="relative h-12 rounded-full border border-border/80 bg-[linear-gradient(90deg,rgba(44,111,142,0.12),rgba(255,255,255,0.8))] p-1.5 shadow-inner">
                        <motion.span animate={{ left: isPowerOn ? "calc(100% - 2.55rem)" : "0.3rem" }} className="absolute top-1.5 h-9 w-9 rounded-full bg-primary shadow-[0_14px_24px_-10px_rgba(44,111,142,0.85)]" transition={{ type: "spring", stiffness: 500, damping: 30 }} />
                      </div>
                    </label>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-[24px] border border-border/70 bg-[linear-gradient(180deg,#ffffff,#f7fbfc)] p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{labels.modeLabel}</p>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          {modeOptions.map((option) => {
                            const active = option === mode;

                            return (
                              <button key={option} className={`rounded-2xl border px-3 py-3 text-sm font-semibold ${active ? "border-primary bg-primary text-primary-foreground shadow-[0_12px_24px_-16px_rgba(44,111,142,0.9)]" : "border-border bg-white text-foreground hover:border-primary/30 hover:bg-primary/5"}`} onClick={() => setMode(option)} type="button">
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="rounded-[24px] border border-border/70 bg-[linear-gradient(180deg,#ffffff,#f8fbfd)] p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Signal trace</p>
                        <div className="mt-4 flex h-32 items-end justify-between gap-2 rounded-2xl bg-[linear-gradient(180deg,rgba(44,111,142,0.05),rgba(120,167,194,0.14))] p-4">
                          {[36, 56, 68, 44, 82, 61, 74, 90].map((bar, index) => (
                            <motion.span key={`${bar}-${index}`} animate={{ height: [`${bar}%`, `${Math.min(100, bar + 12)}%`, `${bar}%`] }} transition={{ duration: 2.8 + index * 0.1, repeat: Infinity, ease: "easeInOut" }} className="w-full rounded-full bg-[linear-gradient(180deg,#78a7c2,#2c6f8e)] shadow-[0_8px_16px_-8px_rgba(44,111,142,0.75)]" />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="rounded-[24px] border border-border/70 bg-white p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{labels.heightLabel}</span>
                          <span className="text-sm font-semibold text-foreground">{height} cm</span>
                        </div>
                        <input className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-surface-alt accent-primary" max={220} min={140} onChange={handleHeightChange} type="range" value={height} />
                      </label>

                      <label className="rounded-[24px] border border-border/70 bg-white p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{labels.weightLabel}</span>
                          <span className="text-sm font-semibold text-foreground">{weight} kg</span>
                        </div>
                        <input className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-surface-alt accent-primary" max={160} min={35} onChange={handleWeightChange} type="range" value={weight} />
                      </label>
                    </div>

                    <div className="rounded-[24px] border border-border/70 bg-[linear-gradient(180deg,#ffffff,#f4f9fb)] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-foreground">Mode sync</p>
                          <p className="mt-1 text-sm leading-6 text-muted">
                            {mode} | {height} cm | {weight} kg
                          </p>
                        </div>
                        <Button className="shadow-[0_18px_36px_-24px_rgba(44,111,142,0.8)]" disabled={connectionState !== "connected"} size="sm">
                          {labels.sendLabel}
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          <motion.aside className="space-y-6 self-start lg:sticky lg:top-24" variants={itemVariants}>
            <Card className="rounded-[28px] border-border/70 bg-[linear-gradient(180deg,#ffffff,#eef8fb)] p-6 shadow-[0_18px_46px_-30px_rgba(16,24,32,0.24)]">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary/80">Hardware status</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">{labels.statusIdle}</h2>
              <p className="mt-4 text-sm leading-7 text-muted">{labels.unsupportedBody}</p>
              <div className="mt-6 grid gap-3">
                {[
                  ["BLE", connectionState === "connected" ? "Ready" : connectionLabel],
                  ["Power", isPowerOn ? labels.poweredOn : labels.poweredOff],
                  ["Mode", mode],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between rounded-2xl border border-border/70 bg-white px-4 py-3 text-sm">
                    <span className="font-medium text-muted">{label}</span>
                    <span className="font-semibold text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="rounded-[28px] border-border/70 bg-[linear-gradient(180deg,#0f1720,#122632)] p-6 text-white shadow-[0_20px_56px_-32px_rgba(16,24,32,0.56)]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/64">Pairing guide</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">Easy connect</h3>
                </div>
                <span className="rounded-full border border-white/12 bg-white/8 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                  3 steps
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-7 text-white/78">
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/6 p-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-[#0f1720]">1</span>
                  <div>
                    <p className="font-semibold text-white">Scan the QR code</p>
                    <p>Open the connect route on the phone that will act as the remote.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/6 p-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-[#0f1720]">2</span>
                  <div>
                    <p className="font-semibold text-white">Confirm Bluetooth</p>
                    <p>Approve the browser prompt so Nova can request a device link.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/6 p-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-[#0f1720]">3</span>
                  <div>
                    <p className="font-semibold text-white">Use the controller</p>
                    <p>Switch power, adjust height and weight, then choose a mode.</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.aside>
        </motion.div>
      </Container>

      <AnimatePresence>
        {isModalOpen ? (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.button aria-label="Close Bluetooth prompt" className="absolute inset-0 cursor-default bg-[#07131d]/72 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} type="button" />
            <motion.div aria-modal="true" className="relative z-10 w-full max-w-xl overflow-hidden rounded-[32px] border border-white/12 bg-[linear-gradient(180deg,rgba(14,23,31,0.98),rgba(14,23,31,0.88))] p-6 text-white shadow-[0_36px_90px_-36px_rgba(0,0,0,0.7)] sm:p-8" initial={{ scale: 0.94, y: 18 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 12 }} transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }} role="dialog">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(120,167,194,0.32),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(44,111,142,0.24),transparent_28%)]" />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/56">Nova Connect</p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight">{labels.modalTitle}</h2>
                  </div>
                  <motion.div animate={{ rotate: [0, 12, 0] }} transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }} className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-white/8 text-xl font-semibold">
                    B
                  </motion.div>
                </div>

                <p className="mt-5 max-w-lg text-base leading-7 text-white/72">{labels.modalBody}</p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <Button className="!border-white/20 !bg-white !text-[#0f1720] hover:!bg-[#f2f6f8]" onClick={connectBluetooth} size="lg">
                    {labels.confirmLabel}
                  </Button>
                  <Button className="border-white/12 bg-white/6 text-white hover:bg-white/10" onClick={() => setIsModalOpen(false)} size="lg" variant="secondary">
                    {labels.cancelLabel}
                  </Button>
                </div>

                <div className="mt-6 flex items-center gap-3 text-sm text-white/52">
                  <span className="h-px flex-1 bg-white/12" />
                  <span>Secure pairing on supported browsers</span>
                  <span className="h-px flex-1 bg-white/12" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {connectionState === "unsupported" ? (
          <motion.div className="fixed bottom-5 left-1/2 z-40 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            <div className="rounded-[24px] border border-border/70 bg-surface/92 p-4 shadow-[0_24px_60px_-30px_rgba(16,24,32,0.35)] backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary/80">{labels.unsupportedTitle}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{labels.unsupportedBody}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}