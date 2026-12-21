"use client";
import Link from "next/link";
import { forwardRef, createContext, useCallback, useContext, useEffect, useState, type ReactNode, type ButtonHTMLAttributes, type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle, X } from "lucide-react";
import { cx } from "@/lib/client/api";
import { Wortel, type WortelPose } from "./wortel";

/* ---------------- Client-only time ---------------- */

/** True after hydration. Use for anything that depends on the browser's clock, locale or time zone. */
export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

/** Renders a date in the browser's locale and time zone, only after hydration (avoids server/client mismatch). */
export function LocalTime({ value, mode = "date", relativeDue = false }: { value: string | number | Date; mode?: "date" | "short" | "datetime"; relativeDue?: boolean }) {
  const mounted = useMounted();
  if (!mounted) return <span aria-hidden="true">&nbsp;</span>;
  const d = new Date(value);
  if (relativeDue && d.getTime() <= Date.now()) return <>due now</>;
  const text =
    mode === "datetime" ? d.toLocaleString() : mode === "short" ? d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) : d.toLocaleDateString();
  return <>{relativeDue ? `due ${text}` : text}</>;
}

/* ---------------- Button ---------------- */

type Variant = "primary" | "accent" | "secondary" | "ghost" | "danger" | "quiet";
type Size = "sm" | "md" | "lg";

const variantCls: Record<Variant, string> = {
  primary: "bg-brand text-brand-ink border-[1.5px] border-brand hover:bg-brand-strong hover:border-brand-strong",
  accent: "bg-butter text-[#1e2023] border-[1.5px] border-[#1e2023] hover:bg-[#ffdd55] dark:border-butter",
  secondary: "bg-surface text-ink border-[1.5px] border-ink hover:bg-surface-2",
  ghost: "text-ink-2 hover:bg-surface-2 hover:text-ink",
  danger: "bg-bad text-white hover:brightness-95",
  quiet: "bg-surface-2 text-ink hover:bg-line",
};
const sizeCls: Record<Size, string> = {
  sm: "h-8 px-3 text-sm gap-1.5 rounded-[3px]",
  md: "h-10 px-4 text-[15px] gap-2 rounded-[3px]",
  lg: "h-12 px-6 text-[17px] gap-2 rounded-[3px]",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = "primary", size = "md", loading, icon, className, children, disabled, ...rest }, ref) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cx(
        "inline-flex select-none items-center justify-center font-semibold transition-[background,border,color,filter] duration-150 disabled:cursor-not-allowed disabled:opacity-50",
        variantCls[variant],
        sizeCls[size],
        className,
      )}
      {...rest}
    >
      {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : icon}
      {children}
    </button>
  );
});

export function ButtonLink({ href, variant = "primary", size = "md", className, children, icon }: { href: string; variant?: Variant; size?: Size; className?: string; children: ReactNode; icon?: ReactNode }) {
  return (
    <Link href={href} className={cx("inline-flex items-center justify-center font-semibold transition-[background,border,color] duration-150", variantCls[variant], sizeCls[size], className)}>
      {icon}
      {children}
    </Link>
  );
}

/* ---------------- Surfaces ---------------- */

export function Card({ className, children, as: As = "div", tone = "surface", ...rest }: { className?: string; children: ReactNode; as?: "div" | "section" | "article" | "li"; tone?: "surface" | "sand" | "plain" } & React.HTMLAttributes<HTMLElement>) {
  const tones = { surface: "border-[1.5px] border-line-strong bg-surface", sand: "bg-surface-2 border-[1.5px] border-line", plain: "border-[1.5px] border-line" };
  return (
    <As className={cx("rounded-[var(--radius-card)]", tones[tone], className)} {...rest}>
      {children}
    </As>
  );
}

export function PageHeader({ title, description, actions, back, art }: { title: ReactNode; description?: ReactNode; actions?: ReactNode; back?: { href: string; label: string }; art?: ReactNode }) {
  return (
    <header className={cx("mb-8", !!art && "relative sm:pr-40")}>
      {art && <div className="pointer-events-none absolute -top-2 right-0 hidden sm:block" aria-hidden>{art}</div>}
      {back && (
        <Link href={back.href} className="mb-3 inline-flex items-center gap-1 text-sm text-muted hover:text-ink">
          <span aria-hidden>‹</span> {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="display text-[38px] sm:text-[54px]">{title}</h1>
          {description && <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-2">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </header>
  );
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h2 className="serif text-[22px]">{children}</h2>
      {action}
    </div>
  );
}

export function Badge({ children, tone = "neutral", className }: { children: ReactNode; tone?: "neutral" | "brand" | "good" | "bad" | "warn" | "der" | "die" | "das" | "pl"; className?: string }) {
  const tones: Record<string, string> = {
    neutral: "bg-surface-2 text-ink-2",
    brand: "bg-brand-soft text-brand-strong",
    good: "bg-good-soft text-good",
    bad: "bg-bad-soft text-bad",
    warn: "bg-warn-soft text-warn",
    der: "bg-der-soft text-der",
    die: "bg-die-soft text-die",
    das: "bg-das-soft text-das",
    pl: "bg-pl-soft text-pl",
  };
  return <span className={cx("inline-flex items-center gap-1 rounded-[3px] px-1.5 py-0.5 text-xs font-medium", tones[tone], className)}>{children}</span>;
}

export function Progress({ value, className, tone = "brand", label }: { value: number; className?: string; tone?: "brand" | "warn" | "bad"; label?: string }) {
  const v = Math.max(0, Math.min(1, value));
  const color = tone === "brand" ? "bg-brand" : tone === "warn" ? "bg-warn" : "bg-bad";
  return (
    <div className={cx("h-1.5 w-full overflow-hidden bg-sand", className)} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v * 100)} aria-label={label}>
      <div className={cx("h-full transition-[width] duration-500", color)} style={{ width: `${v * 100}%` }} />
    </div>
  );
}

export function Ring({ value, size = 56, stroke = 6, children, label, color = "var(--brand)" }: { value: number; size?: number; stroke?: number; children?: ReactNode; label?: string; color?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }} role="img" aria-label={label}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--sand)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={c} strokeDashoffset={c * (1 - v)} strokeLinecap="butt" className="transition-[stroke-dashoffset] duration-700" />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-sm font-semibold">{children}</div>
    </div>
  );
}

export function EmptyState({ icon, title, children, action, pose }: { icon?: ReactNode; title: string; children?: ReactNode; action?: ReactNode; pose?: WortelPose }) {
  return (
    <div className="flex flex-col items-center rounded-[3px] border-[1.5px] border-dashed border-line-strong bg-surface px-6 py-10 text-center">
      {pose ? <Wortel pose={pose} size={120} className="mb-2" /> : icon && <div className="mb-3 text-muted">{icon}</div>}
      <p className="serif text-xl">{title}</p>
      {children && <div className="mt-1 max-w-md text-sm text-muted">{children}</div>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted" role="status">
      <Loader2 className="size-4 animate-spin" aria-hidden /> {label}…
    </div>
  );
}

export function Notice({ tone = "neutral", title, children, className }: { tone?: "neutral" | "warn" | "bad" | "good"; title?: string; children: ReactNode; className?: string }) {
  const t = { neutral: "border-line bg-surface-2", warn: "border-warn/30 bg-warn-soft", bad: "border-bad/30 bg-bad-soft", good: "border-good/30 bg-good-soft" }[tone];
  return (
    <div className={cx("rounded-[3px] border-[1.5px] px-4 py-3 text-sm leading-relaxed", t, className)} role={tone === "bad" ? "alert" : undefined}>
      {title && <p className="mb-0.5 font-semibold">{title}</p>}
      <div className="text-ink-2">{children}</div>
    </div>
  );
}

/* ---------------- Form fields ---------------- */

export function Field({ label, hint, error, children, htmlFor }: { label: string; hint?: string; error?: string | null; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="block text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-muted">{hint}</p>}
      {error && <p className="text-xs text-bad">{error}</p>}
    </div>
  );
}

const inputBase = "rounded-[3px] border-[1.5px] border-line-strong bg-surface px-3 text-[15px] text-ink placeholder:text-muted/70 transition-colors hover:border-ink-2/60 focus:border-ink focus:outline-none focus:ring-[3px] focus:ring-butter/70";
/** Full width unless the caller sets its own width. */
const inputCls = (c?: string) => cx(inputBase, !/(^|\s)w-/.test(c ?? "") && "w-full", c);

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input({ className, ...rest }, ref) {
  return <input ref={ref} className={cx(inputCls(className), "h-10")} {...rest} />;
});
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...rest }, ref) {
  return <textarea ref={ref} className={cx(inputCls(className), "py-2 leading-relaxed")} {...rest} />;
});
export function Select({ className, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cx(inputCls(className), "h-10 pr-8")} {...rest} />;
}

export function Segmented<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { value: T; label: ReactNode }[]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-[3px] border-[1.5px] border-ink bg-surface">
      {options.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cx("px-3.5 py-1.5 text-sm font-medium transition-colors", value === o.value ? "bg-brand text-brand-ink" : "text-ink-2 hover:bg-surface-2")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---------------- Toasts ---------------- */

interface Toast {
  id: number;
  tone: "good" | "bad" | "neutral";
  text: string;
}
const ToastCtx = createContext<(text: string, tone?: Toast["tone"]) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((text: string, tone: Toast["tone"] = "neutral") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { id, tone, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex flex-col items-center gap-2 px-4 lg:bottom-6" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              className="pointer-events-auto flex max-w-md items-center gap-2 rounded-[3px] bg-ink px-4 py-2.5 text-sm text-paper"
            >
              {t.tone === "good" && <CheckCircle2 className="size-4 shrink-0 text-good" aria-hidden />}
              {t.tone === "bad" && <AlertCircle className="size-4 shrink-0 text-bad" aria-hidden />}
              <span>{t.text}</span>
              <button onClick={() => setToasts((x) => x.filter((y) => y.id !== t.id))} aria-label="Dismiss" className="ml-1 opacity-60 hover:opacity-100">
                <X className="size-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------------- Dialog ---------------- */

export function Dialog({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 grid place-items-end bg-ink/30 p-0 backdrop-blur-[2px] sm:place-items-center sm:p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 8, opacity: 0 }}
            className="max-h-[90dvh] w-full overflow-y-auto rounded-t-[4px] border-[1.5px] border-ink bg-surface p-5 sm:max-w-lg sm:rounded-[4px]"
            onKeyDown={(e) => e.key === "Escape" && onClose()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <h2 className="serif text-[21px]">{title}</h2>
              <button onClick={onClose} className="rounded-md p-1 text-muted hover:bg-surface-2 hover:text-ink" aria-label="Close" autoFocus>
                <X className="size-4" />
              </button>
            </div>
            {children}
            {footer && <div className="mt-5 flex justify-end gap-2">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="rounded border border-line-strong bg-surface-2 px-1 font-sans text-[11px] text-muted">{children}</kbd>;
}
