"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Clapperboard,
  Download,
  Loader2,
  Mic,
  Minus,
  MonitorSmartphone,
  Plus,
  Send,
  Users,
  Waypoints,
} from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn, sanitizeText } from "@/lib/utils";
import {
  COMMITMENT_OPTIONS,
  DEADLINE,
  DETAIL_FIELDS,
  ROLES,
  formatTarget,
  roleByKey,
} from "@/lib/ummeed2027/roles";
import { buildPdf, drawPage } from "@/lib/ummeed2027/pdf";

const DRAFT_KEY = "ummeed2027-draft";

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
};

const emptyDraft = () => ({
  details: { name: "", mobile: "", area: "", city: "", branch: "", skills: "" },
  targets: {},
  commits: Object.fromEntries(
    COMMITMENT_OPTIONS.map((o) => [o.key, { on: false, details: "", byWhen: "" }])
  ),
  ideas: [
    { details: "", byWhen: "" },
    { details: "", byWhen: "" },
  ],
  signature: "",
  date: today(),
});

const loadDraft = () => {
  const base = emptyDraft();
  if (typeof window === "undefined") return base;
  try {
    const s = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
    if (!s) return base;
    return {
      details: { ...base.details, ...s.details },
      targets: s.targets ?? {},
      commits: { ...base.commits, ...s.commits },
      ideas: Array.isArray(s.ideas) && s.ideas.length === 2 ? s.ideas : base.ideas,
      signature: s.signature ?? "",
      date: base.date,
    };
  } catch {
    return base;
  }
};

const uuid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
        (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(
          16
        )
      );

const ROLE_ICONS = {
  speaker: Mic,
  "speaker-video": Clapperboard,
  general: Users,
  it: MonitorSmartphone,
  deeni: BookOpen,
  expansion: Waypoints,
};

const fieldCls =
  "w-full h-12 rounded-xl border border-surface-border bg-white px-4 text-base text-ink placeholder:text-slate-400 transition-colors focus:outline-none focus:border-emerald-brand focus:ring-4 focus:ring-emerald-brand/15";

function Section({ n, title, aside, children }) {
  return (
    <section className="rounded-2xl border border-surface-border bg-white p-5 shadow-soft sm:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-soft text-sm font-bold text-emerald-dark">
            {n}
          </span>
          <h2 className="text-xl font-bold text-navy sm:text-2xl">{title}</h2>
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

function Field({ label, required, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-subtle">
        {label}
        {required && <span className="ml-0.5 text-emerald-brand">*</span>}
      </span>
      {children}
      {error && (
        <span className="mt-1.5 flex items-center gap-1 text-sm text-red-600">
          <AlertCircle className="h-3.5 w-3.5" />
          {error}
        </span>
      )}
    </label>
  );
}

function Stepper({ value, suggested, label, onChange }) {
  const btn =
    "grid h-11 w-11 place-items-center rounded-full border border-surface-border bg-white text-navy transition active:scale-95 hover:border-emerald-brand hover:bg-emerald-soft disabled:opacity-40 disabled:pointer-events-none focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-brand/20";
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className={btn}
        onClick={() => onChange((c) => c - 1)}
        disabled={value <= 0}
        aria-label={`Reduce: ${label}`}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span
        className="w-10 text-center text-2xl font-semibold tabular-nums text-navy"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange((c) => c + 1)}
        disabled={value >= 99}
        aria-label={`Increase: ${label}`}
      >
        <Plus className="h-4 w-4" />
      </button>
      {value !== suggested && (
        <button
          type="button"
          onClick={() => onChange(() => suggested)}
          className="ml-1 text-xs font-medium text-ink-muted underline underline-offset-2 hover:text-emerald-brand"
        >
          Reset
        </button>
      )}
    </div>
  );
}

function Shell({ children }) {
  return (
    <div className="min-h-screen bg-surface-paper">
      <header className="border-b border-surface-border bg-white">
        <div className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-5 sm:gap-5 sm:px-6 sm:py-7">
          <Image
            src="/images/sdi-logo.png"
            alt="SDI Ummeed"
            width={160}
            height={160}
            quality={95}
            className="h-16 w-16 shrink-0 rounded-xl object-contain sm:h-20 sm:w-20"
          />
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-brand sm:text-sm">
              <Briefcase className="h-3.5 w-3.5" />
              Team SDI Ummeed 2027
            </p>
            <h1 className="mt-1 text-2xl font-bold leading-tight text-navy sm:text-4xl">
              Responsibility form
            </h1>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 pb-12 pt-6 sm:px-6 sm:pt-8">{children}</main>
    </div>
  );
}

export function Ummeed2027Form() {
  const [role, setRoleState] = useState(undefined);
  const [draft, setDraft] = useState(emptyDraft);
  const [hydrated, setHydrated] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | done
  const [pdfData, setPdfData] = useState(null);
  const [pdfState, setPdfState] = useState("");
  const [preview, setPreview] = useState("");
  const honeypot = useRef(null);
  const pending = useRef(null);
  const formTop = useRef(null);

  // Hydrate hash role and localStorage draft on mount
  useEffect(() => {
    setRoleState(roleByKey(window.location.hash.slice(1)));
    setDraft(loadDraft());
    setHydrated(true);

    const onHash = () => {
      const r = roleByKey(window.location.hash.slice(1));
      if (r) setRoleState(r);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const { date: _d, ...rest } = draft;
      localStorage.setItem(DRAFT_KEY, JSON.stringify(rest));
    } catch {
      /* storage unavailable */
    }
  }, [draft, hydrated]);

  const chooseRole = (r) => {
    setRoleState(r);
    window.history.replaceState(null, "", `#${r.key}`);
    requestAnimationFrame(() =>
      formTop.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  };

  const setDetail = (k, v) => {
    setDraft((d) => ({ ...d, details: { ...d.details, [k]: v } }));
    if (k === "name" || k === "mobile") setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const setCommit = (k, patch) =>
    setDraft((d) => ({
      ...d,
      commits: { ...d.commits, [k]: { ...d.commits[k], ...patch } },
    }));

  const setIdea = (i, patch) =>
    setDraft((d) => ({
      ...d,
      ideas: d.ideas.map((x, j) => (j === i ? { ...x, ...patch } : x)),
    }));

  const targetOf = useCallback(
    (r, i) => draft.targets[r.key]?.[i] ?? r.tasks[i].target?.count ?? 0,
    [draft.targets]
  );

  const setTarget = (r, i, next) =>
    setDraft((d) => {
      const cur = d.targets[r.key]?.[i] ?? r.tasks[i].target?.count ?? 0;
      return {
        ...d,
        targets: {
          ...d.targets,
          [r.key]: { ...d.targets[r.key], [i]: Math.max(0, Math.min(99, next(cur))) },
        },
      };
    });

  const changedCount = useMemo(
    () =>
      role
        ? role.tasks.filter((t, i) => t.target && targetOf(role, i) !== t.target.count).length
        : 0,
    [role, targetOf]
  );

  const submit = async (ev) => {
    ev.preventDefault();
    if (!role || status === "submitting") return;
    if (honeypot.current?.value) return;

    const name = sanitizeText(draft.details.name);
    const mobile = sanitizeText(draft.details.mobile);
    const signature = sanitizeText(draft.signature);
    const errs = {};
    if (!name) errs.name = "Please enter your name";
    if (!mobile) errs.mobile = "Please enter your mobile number";
    else if (mobile.replace(/\D/g, "").length < 10)
      errs.mobile = "Enter a valid 10-digit mobile number";
    if (!signature) errs.signature = "Type your full name to sign";
    setErrors(errs);
    const first = ["name", "mobile", "signature"].find((k) => errs[k]);
    if (first) {
      setFormError("Please fix the highlighted fields.");
      const el = document.querySelector(`[name="${first}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus({ preventScroll: true });
      return;
    }
    setFormError("");

    const responsibilities = role.tasks.map((t, i) => ({
      task: t.task,
      note: t.note ?? null,
      target: t.target
        ? `${formatTarget(t, targetOf(role, i))}${
            t.target.suffix ? ` (${t.target.suffix})` : ""
          }`
        : t.fixed,
      suggested: t.target?.count ?? null,
      committed: t.target ? targetOf(role, i) : null,
      unit: t.target?.unit ?? null,
    }));

    const changed = responsibilities
      .filter((r) => r.suggested !== null && r.committed !== r.suggested)
      .map((r) => `${r.task}: ${r.committed} (suggested ${r.suggested})`)
      .join("; ");

    const commitments = [
      ...COMMITMENT_OPTIONS.filter((o) => draft.commits[o.key]?.on).map((o) => ({
        type: o.label,
        details: sanitizeText(draft.commits[o.key].details) || null,
        by_when: draft.commits[o.key].byWhen || null,
      })),
      ...draft.ideas
        .filter((x) => sanitizeText(x.details))
        .map((x) => ({
          type: "Own idea",
          details: sanitizeText(x.details),
          by_when: x.byWhen || null,
        })),
    ];

    const d = draft.details;
    const row = {
      role: role.key,
      role_label: role.label,
      name,
      mobile,
      area: sanitizeText(d.area) || null,
      city: sanitizeText(d.city) || null,
      branch: sanitizeText(d.branch) || null,
      skills: sanitizeText(d.skills) || null,
      responsibilities,
      changed_targets: changed || null,
      commitments,
      signature,
      signed_on: draft.date || today(),
    };

    const sig = JSON.stringify(row);
    if (!pending.current || pending.current.sig !== sig) {
      pending.current = { sig, id: uuid() };
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setFormError("Submission service is unavailable. Please contact the IT team.");
      return;
    }

    setStatus("submitting");
    const { error } = await supabase
      .from("ummeed_2027_responsibilities")
      .insert({ id: pending.current.id, ...row });

    if (error && error.code !== "23505") {
      console.error("Ummeed 2027 submit failed", error);
      setStatus("idle");
      setFormError(
        "Your form was not submitted. Check your internet and press Submit again. What you typed is safe."
      );
      return;
    }

    pending.current = null;
    setPdfData({
      roleLabel: role.label,
      details: DETAIL_FIELDS.map((f) => ({
        label: f.label,
        value: sanitizeText(d[f.key]),
      })),
      responsibilities: responsibilities.map((r) => ({
        task: r.task,
        value: r.target ?? "",
      })),
      commitments: commitments.map((c) => ({
        text:
          c.type === "Own idea"
            ? c.details ?? ""
            : c.details
            ? `${c.type}: ${c.details}`
            : c.type,
        byWhen: c.by_when ?? "",
      })),
      signature,
      date: row.signed_on,
    });
    setPdfState("");
    setPreview("");
    setStatus("done");
    window.scrollTo({ top: 0 });
  };

  const savePdf = async () => {
    if (!pdfData) return;
    setPdfState("working");
    try {
      const canvas = await drawPage(pdfData);
      const blob = await buildPdf(canvas);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `SDI Ummeed 2027 ${pdfData.roleLabel} ${pdfData.details[0].value}.pdf`.replace(
        /[^\p{L}\p{M}\p{N} ._-]/gu,
        ""
      );
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      setPreview(canvas.toDataURL("image/jpeg", 0.85));
    } catch (e) {
      console.error(e);
    }
    setPdfState("done");
  };

  if (status === "done" && pdfData) {
    return (
      <Shell>
        <div className="rounded-2xl border border-surface-border bg-white p-6 text-center shadow-soft sm:p-10">
          <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-emerald-soft">
            <CheckCircle2 className="h-9 w-9 text-emerald-brand" />
          </div>
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">Your form is submitted</h2>
          <p className="mx-auto mt-3 max-w-md text-ink-muted">
            JazakAllah khair, {pdfData.details[0].value.split(" ")[0]}. The SDI Ummeed team
            has received your{" "}
            <strong className="font-semibold text-navy">{pdfData.roleLabel}</strong>{" "}
            responsibilities. Save a PDF copy for yourself.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={savePdf}
              disabled={pdfState === "working"}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-brand px-6 font-semibold text-white transition hover:bg-emerald-dark disabled:opacity-70"
            >
              {pdfState === "working" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              Save as PDF
            </button>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                window.scrollTo({ top: 0 });
              }}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-surface-border px-6 font-semibold text-navy transition hover:bg-surface-paper"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to form
            </button>
          </div>
          {preview && (
            <div className="mt-8 text-left">
              <p className="mb-3 text-center text-sm text-ink-muted">
                If the PDF didn&apos;t download, press and hold the picture to save it.
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview}
                alt="Your filled form"
                className="mx-auto w-full max-w-lg rounded-xl border border-surface-border shadow-sm"
              />
            </div>
          )}
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      {/* Role picker */}
      <section aria-labelledby="role-h" className="mb-6">
        <h2
          id="role-h"
          className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-muted"
        >
          {role ? "Your role" : "Choose your role to begin"}
        </h2>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {ROLES.map((r) => {
            const Icon = ROLE_ICONS[r.key];
            const active = role?.key === r.key;
            return (
              <button
                key={r.key}
                type="button"
                aria-pressed={active}
                onClick={() => chooseRole(r)}
                className={cn(
                  "group relative flex flex-col items-start gap-2 rounded-2xl border p-3.5 text-left transition sm:p-4",
                  "focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-brand/20",
                  active
                    ? "border-navy bg-navy text-white shadow-card"
                    : "border-surface-border bg-white hover:border-emerald-brand/60 hover:bg-emerald-soft/40"
                )}
              >
                <span
                  className={cn(
                    "grid h-9 w-9 place-items-center rounded-xl",
                    active ? "bg-white/15 text-gold" : "bg-emerald-soft text-emerald-brand"
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span className="text-[15px] font-semibold leading-tight sm:text-base">
                  {r.label}
                </span>
                <span
                  className={cn(
                    "hidden text-xs leading-snug sm:block",
                    active ? "text-slate-200" : "text-ink-muted"
                  )}
                >
                  {r.blurb}
                </span>
                {active && (
                  <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-emerald-brand text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <div ref={formTop} className="scroll-mt-4" />

      {!role ? (
        <div className="rounded-2xl border border-dashed border-surface-border bg-white p-8 text-center text-ink-muted">
          Pick the role you&apos;ve been assigned above. Your responsibilities and targets
          will appear here.
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-5 sm:space-y-6">
          {/* 01 Details */}
          <Section n="01" title="My details">
            <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-4 lg:grid-cols-3">
              {DETAIL_FIELDS.map((f) => (
                <div key={f.key} className={f.required ? "col-span-2 sm:col-span-1" : ""}>
                  <Field
                    label={f.label}
                    required={f.required}
                    error={errors[f.key]}
                  >
                    <input
                      name={f.key}
                      type={f.type}
                      inputMode={f.type === "tel" ? "tel" : undefined}
                      autoComplete={f.autoComplete}
                      maxLength={f.key === "mobile" ? 20 : f.key === "skills" ? 120 : 80}
                      value={draft.details[f.key]}
                      onChange={(e) => setDetail(f.key, e.target.value)}
                      aria-invalid={!!errors[f.key]}
                      className={cn(
                        fieldCls,
                        errors[f.key] &&
                          "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                      )}
                    />
                  </Field>
                </div>
              ))}
            </div>
          </Section>

          {/* 02 Responsibilities */}
          <Section
            n="02"
            title="My responsibilities"
            aside={
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-gold-dark ring-1 ring-gold/30">
                Deadline: {DEADLINE}
              </span>
            }
          >
            <p className="-mt-2 mb-5 text-sm text-ink-muted">
              These are suggested targets. Use <b>+</b> or <b>−</b> to set the number you
              can commit to.
            </p>
            <ul className="divide-y divide-surface-border overflow-hidden rounded-2xl border border-surface-border">
              {role.tasks.map((t, i) => {
                const v = targetOf(role, i);
                const changed = t.target && v !== t.target.count;
                return (
                  <li
                    key={`${role.key}-${i}`}
                    className={cn(
                      "flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5",
                      changed && "bg-gold-soft/50"
                    )}
                  >
                    <div className="min-w-0">
                      <p className="font-medium leading-snug text-ink">{t.task}</p>
                      {t.note && <p className="mt-0.5 text-sm text-ink-muted">{t.note}</p>}
                    </div>
                    {t.target ? (
                      <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
                        <Stepper
                          value={v}
                          suggested={t.target.count}
                          label={t.task}
                          onChange={(fn) => setTarget(role, i, fn)}
                        />
                        <span className="text-xs text-ink-muted">
                          {t.target.unit}
                          {v === 1 ? "" : "s"}
                          {t.target.suffix ? ` · ${t.target.suffix}` : ""}
                          {changed ? (
                            <span className="ml-1 font-medium text-gold-dark">
                              · suggested {t.target.count}
                            </span>
                          ) : (
                            <span className="ml-1">· suggested</span>
                          )}
                        </span>
                      </div>
                    ) : (
                      <span className="inline-flex shrink-0 self-start rounded-full bg-emerald-soft px-3 py-1.5 text-sm font-semibold text-emerald-dark sm:self-auto">
                        {t.fixed}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </Section>

          {/* 03 Commitments */}
          <Section n="03" title="My own commitment">
            <p className="-mt-2 mb-5 text-sm text-ink-muted">
              Apart from the above, I would also like to take up (tick as many as you like):
            </p>
            <div className="space-y-3">
              {COMMITMENT_OPTIONS.map((o) => {
                const c = draft.commits[o.key];
                return (
                  <div
                    key={o.key}
                    className={cn(
                      "rounded-2xl border transition",
                      c.on
                        ? "border-emerald-brand bg-emerald-soft/40"
                        : "border-surface-border bg-white"
                    )}
                  >
                    <label className="flex cursor-pointer items-center gap-3 p-4">
                      <input
                        type="checkbox"
                        checked={c.on}
                        onChange={(e) => setCommit(o.key, { on: e.target.checked })}
                        className="peer sr-only"
                      />
                      <span
                        className={cn(
                          "grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 transition peer-focus-visible:ring-4 peer-focus-visible:ring-emerald-brand/20",
                          c.on
                            ? "border-emerald-brand bg-emerald-brand text-white"
                            : "border-slate-300 bg-white"
                        )}
                      >
                        {c.on && <Check className="h-4 w-4" strokeWidth={3} />}
                      </span>
                      <span className="font-medium text-ink">{o.label}</span>
                    </label>
                    {c.on && (
                      <div className="grid grid-cols-1 gap-3 px-4 pb-4 sm:grid-cols-[1fr_200px]">
                        <Field label="What exactly will you do?">
                          <input
                            className={fieldCls}
                            maxLength={140}
                            placeholder={o.hint}
                            value={c.details}
                            onChange={(e) => setCommit(o.key, { details: e.target.value })}
                          />
                        </Field>
                        <Field label="By when">
                          <input
                            type="date"
                            className={fieldCls}
                            value={c.byWhen}
                            onChange={(e) => setCommit(o.key, { byWhen: e.target.value })}
                          />
                        </Field>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <h3 className="mb-3 mt-7 font-semibold text-navy">
              Anything else? Write your own
            </h3>
            <div className="space-y-4">
              {draft.ideas.map((idea, i) => (
                <div
                  key={i}
                  className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_200px]"
                >
                  <Field label={`My own idea ${i + 1}`}>
                    <input
                      className={fieldCls}
                      maxLength={140}
                      value={idea.details}
                      onChange={(e) => setIdea(i, { details: e.target.value })}
                    />
                  </Field>
                  <Field label="By when">
                    <input
                      type="date"
                      className={fieldCls}
                      value={idea.byWhen}
                      onChange={(e) => setIdea(i, { byWhen: e.target.value })}
                    />
                  </Field>
                </div>
              ))}
            </div>
          </Section>

          {/* 04 Sign */}
          <Section n="04" title="Sign and submit">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_220px]">
              <Field
                label="Signature (type your full name)"
                required
                error={errors.signature}
              >
                <input
                  name="signature"
                  maxLength={80}
                  autoComplete="off"
                  value={draft.signature}
                  onChange={(e) => {
                    setDraft((d) => ({ ...d, signature: e.target.value }));
                    setErrors((er) => ({ ...er, signature: undefined }));
                  }}
                  aria-invalid={!!errors.signature}
                  className={cn(
                    fieldCls,
                    "italic",
                    errors.signature &&
                      "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                  )}
                />
              </Field>
              <Field label="Date">
                <input
                  type="date"
                  className={fieldCls}
                  value={draft.date}
                  onChange={(e) => setDraft((d) => ({ ...d, date: e.target.value }))}
                />
              </Field>
            </div>
            <p className="mt-4 text-sm text-ink-muted">
              Your details are used only by the SDI Ummeed team.
            </p>
          </Section>

          {/* Honeypot */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label>
              Leave this empty
              <input ref={honeypot} name="hpx" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          {/* Sticky submit bar */}
          <div className="sticky bottom-0 z-10 -mx-4 border-t border-surface-border bg-white/95 px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-5 sm:pb-3">
            {formError && (
              <p
                role="alert"
                className="mb-2 flex items-start gap-1.5 text-sm font-medium text-red-600"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {formError}
              </p>
            )}
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 text-sm">
                <p className="truncate font-semibold text-navy">{role.label}</p>
                <p className="truncate text-ink-muted">
                  {changedCount
                    ? `${changedCount} target${changedCount > 1 ? "s" : ""} adjusted`
                    : "Suggested targets"}
                </p>
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-emerald-brand px-6 font-semibold text-white shadow-soft transition hover:bg-emerald-dark active:scale-[0.98] disabled:opacity-70"
              >
                {status === "submitting" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {status === "submitting" ? "Submitting…" : "Submit form"}
              </button>
            </div>
          </div>
        </form>
      )}
    </Shell>
  );
}
