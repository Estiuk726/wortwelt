"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Plus, Check, Trash2, Pencil, BookmarkPlus } from "lucide-react";
import { VOCAB, VOCAB_BY_ID, VOCAB_TOPICS, ARTICLE } from "@/content/vocab";
import type { Gender, VocabEntry } from "@/content/types";
import { useLearner } from "@/components/learner";
import { PageHeader, LocalTime, Segmented, Select, Input, Card, Badge, Button, Dialog, Field, Textarea, EmptyState, useToast } from "@/components/ui";
import { Noun, SpeakButton } from "@/components/german";
import { api, cx } from "@/lib/client/api";
import { wordOf, spoken } from "@/lib/client/words";
import { deUmlaut } from "@/lib/answer";
import type { CardView } from "@/lib/types";
import type { VocabStatus } from "@/lib/srs";

const STATUS_TONE: Record<VocabStatus, "neutral" | "brand" | "warn" | "bad" | "good"> = { new: "neutral", learning: "warn", review: "brand", difficult: "bad", mastered: "good" };
const POS = ["noun", "verb", "adjective", "adverb", "preposition", "pronoun", "phrase", "conjunction", "number", "question", "other"] as const;

export function VocabularyView() {
  const { state, refresh } = useLearner();
  const toast = useToast();
  const params = useSearchParams();
  const [tab, setTab] = useState<"dictionary" | "mine">("dictionary");
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("all");
  const [topic, setTopic] = useState("all");
  const [pos, setPos] = useState("all");
  const [gender, setGender] = useState("all");
  const [status, setStatus] = useState("all");
  const [compounds, setCompounds] = useState(false);
  const [detail, setDetail] = useState<VocabEntry | null>(null);
  const [editing, setEditing] = useState<{ wordId?: string; de: string; gender?: Gender | ""; plural?: string; en: string; example?: string; exampleEn?: string } | null>(null);
  const [limit, setLimit] = useState(60);

  useEffect(() => {
    const add = params.get("add");
    if (add) {
      setTab("mine");
      setEditing({ de: add, en: "" });
    }
  }, [params]);

  const cardMap = useMemo(() => new Map(state?.cards.map((c) => [c.wordId, c])), [state]);

  const filtered = useMemo(() => {
    const needle = deUmlaut(q.trim().toLowerCase());
    return VOCAB.filter((v) => {
      if (level !== "all" && v.level !== level) return false;
      if (topic !== "all" && v.topic !== topic) return false;
      if (pos !== "all" && v.pos !== pos) return false;
      if (gender !== "all" && v.gender !== gender) return false;
      if (compounds && !v.compound) return false;
      if (status !== "all") {
        const c = cardMap.get(v.id);
        if (status === "none" ? !!c : c?.status !== status) return false;
      }
      if (!needle) return true;
      return deUmlaut(v.de.toLowerCase()).includes(needle) || v.en.toLowerCase().includes(needle) || (v.plural && deUmlaut(v.plural.toLowerCase()).includes(needle));
    });
  }, [q, level, topic, pos, gender, status, compounds, cardMap]);

  useEffect(() => setLimit(60), [q, level, topic, pos, gender, status, compounds]);

  async function add(id: string) {
    try {
      await api("/api/srs/cards", { body: { wordId: id, source: "manual" } });
      await refresh();
      toast("Added to your review deck", "good");
    } catch (e) {
      toast((e as Error).message, "bad");
    }
  }
  async function remove(id: string) {
    try {
      await api("/api/srs/cards", { method: "DELETE", body: { wordId: id } });
      await refresh();
      toast("Removed from your review deck");
    } catch (e) {
      toast((e as Error).message, "bad");
    }
  }

  if (!state) return null;
  const mine = state.cards;

  return (
    <div>
      <PageHeader
        title="Vocabulary"
        description={`${VOCAB.length} A1–A2 words with articles, plurals, examples and audio. ${mine.length} are in your review deck.`}
        actions={
          <>
            <Segmented label="View" value={tab} onChange={setTab} options={[{ value: "dictionary", label: "Dictionary" }, { value: "mine", label: `My words (${mine.length})` }]} />
            <Button variant="secondary" icon={<Plus className="size-4" />} onClick={() => setEditing({ de: "", en: "" })}>
              Add a word
            </Button>
          </>
        }
      />

      {tab === "dictionary" ? (
        <>
          <div className="mb-4 space-y-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search German or English…" className="pl-9" aria-label="Search the dictionary" />
            </div>
            <div className="flex flex-wrap gap-2">
              <Select value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Level" className="w-auto">
                <option value="all">All levels</option>
                <option value="A1">A1</option>
                <option value="A2">A2</option>
              </Select>
              <Select value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Topic" className="w-auto">
                <option value="all">All topics</option>
                {VOCAB_TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </Select>
              <Select value={pos} onChange={(e) => setPos(e.target.value)} aria-label="Part of speech" className="w-auto">
                <option value="all">All word types</option>
                {POS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </Select>
              <Select value={gender} onChange={(e) => setGender(e.target.value)} aria-label="Gender" className="w-auto">
                <option value="all">Any gender</option>
                <option value="m">der (masculine)</option>
                <option value="f">die (feminine)</option>
                <option value="n">das (neuter)</option>
              </Select>
              <Select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Learning status" className="w-auto">
                <option value="all">Any status</option>
                <option value="none">Not in my deck</option>
                <option value="new">New</option>
                <option value="learning">Learning</option>
                <option value="review">Review</option>
                <option value="difficult">Difficult</option>
                <option value="mastered">Mastered</option>
              </Select>
              <label className="flex items-center gap-2 px-1 text-sm text-ink-2">
                <input type="checkbox" checked={compounds} onChange={(e) => setCompounds(e.target.checked)} className="accent-[var(--brand)]" /> Compound nouns
              </label>
            </div>
          </div>
          <p className="mb-2 text-sm text-muted">{filtered.length} words</p>
          {filtered.length === 0 ? (
            <EmptyState title="No words match" action={<Button variant="secondary" onClick={() => setEditing({ de: q, en: "" })}>Add “{q || "a word"}” as a custom word</Button>}>
              Try fewer filters, or search in English.
            </EmptyState>
          ) : (
            <Card className="divide-y divide-line">
              {filtered.slice(0, limit).map((v) => {
                const c = cardMap.get(v.id);
                return (
                  <div key={v.id} className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
                    <SpeakButton text={v.gender ? `${ARTICLE[v.gender]} ${v.de}` : v.de} />
                    <button onClick={() => setDetail(v)} className="min-w-0 flex-1 text-left">
                      <Noun entry={v} showPlural className="text-[17px]" />
                      <span className="block truncate text-sm text-muted">{v.en}</span>
                    </button>
                    <Badge className="hidden sm:inline-flex">{v.level}</Badge>
                    {c && <Badge tone={STATUS_TONE[c.status]}>{c.status}</Badge>}
                    {c ? (
                      <button onClick={() => remove(v.id)} className="rounded-[3px] p-2 text-muted hover:bg-surface-2 hover:text-bad" aria-label={`Remove ${v.de} from review deck`}>
                        <Trash2 className="size-4" />
                      </button>
                    ) : (
                      <button onClick={() => add(v.id)} className="rounded-[3px] p-2 text-muted hover:bg-brand-soft hover:text-brand" aria-label={`Add ${v.de} to review deck`}>
                        <BookmarkPlus className="size-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </Card>
          )}
          {filtered.length > limit && (
            <div className="mt-4 text-center">
              <Button variant="secondary" onClick={() => setLimit((l) => l + 100)}>
                Show more ({filtered.length - limit} left)
              </Button>
            </div>
          )}
        </>
      ) : (
        <MyWords cards={mine} onOpen={(c) => (c.custom ? setEditing({ wordId: c.wordId, de: c.custom.de, gender: c.custom.gender ?? "", plural: c.custom.plural ?? "", en: c.custom.en, example: c.custom.example, exampleEn: c.custom.exampleEn }) : setDetail(VOCAB_BY_ID[c.wordId]))} onRemove={remove} />
      )}

      <WordDetail entry={detail} card={detail ? cardMap.get(detail.id) : undefined} onClose={() => setDetail(null)} onAdd={add} onRemove={remove} onSaved={refresh} />
      <CustomWordDialog value={editing} onClose={() => setEditing(null)} onSaved={refresh} />
    </div>
  );
}

function MyWords({ cards, onOpen, onRemove }: { cards: CardView[]; onOpen: (c: CardView) => void; onRemove: (id: string) => void }) {
  const [filter, setFilter] = useState<VocabStatus | "all">("all");
  const counts = cards.reduce<Record<string, number>>((m, c) => ((m[c.status] = (m[c.status] ?? 0) + 1), m), {});
  const shown = cards.filter((c) => filter === "all" || c.status === filter).sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  if (!cards.length) return <EmptyState pose="card" title="No words yet">Finish a lesson, save words while reading, or add your own with “Add a word”.</EmptyState>;
  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {(["all", "new", "learning", "review", "difficult", "mastered"] as const).map((s) => (
          <button key={s} onClick={() => setFilter(s)} aria-pressed={filter === s} className={cx("rounded-[3px] border px-3 py-1 text-sm capitalize", filter === s ? "border-ink bg-ink text-paper" : "border-line bg-surface text-ink-2 hover:border-line-strong")}>
            {s} ({s === "all" ? cards.length : counts[s] ?? 0})
          </button>
        ))}
      </div>
      <Card className="divide-y divide-line">
        {shown.map((c) => {
          const w = wordOf(c);
          if (!w) return null;
          return (
            <div key={c.wordId} className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
              <SpeakButton text={spoken(w)} />
              <button onClick={() => onOpen(c)} className="min-w-0 flex-1 text-left">
                <Noun entry={w} showPlural className="text-[17px]" />
                <span className="block truncate text-sm text-muted">
                  {w.en}
                  {c.note && ` · ${c.note}`}
                </span>
              </button>
              <span className="hidden text-xs text-muted sm:block">{c.custom ? "your word" : c.source}</span>
              <Badge tone={STATUS_TONE[c.status]}>{c.status}</Badge>
              <span className="hidden w-20 text-right text-xs tabular-nums text-muted md:block"><LocalTime value={c.due} mode="short" relativeDue /></span>
              <button onClick={() => onRemove(c.wordId)} className="rounded-[3px] p-2 text-muted hover:bg-surface-2 hover:text-bad" aria-label={`Remove ${w.de}`}>
                <Trash2 className="size-4" />
              </button>
            </div>
          );
        })}
      </Card>
    </>
  );
}

function WordDetail({ entry: v, card, onClose, onAdd, onRemove, onSaved }: { entry: VocabEntry | null; card?: CardView; onClose: () => void; onAdd: (id: string) => void; onRemove: (id: string) => void; onSaved: () => void }) {
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  useEffect(() => setNote(card?.note ?? ""), [card, v]);
  if (!v) return <Dialog open={false} onClose={onClose} title="">{null}</Dialog>;
  async function saveNote() {
    setSaving(true);
    await api("/api/srs/cards", { method: "PATCH", body: { wordId: v!.id, note: note.trim() || null } }).catch(() => {});
    setSaving(false);
    onSaved();
  }
  return (
    <Dialog open={!!v} onClose={onClose} title={v.de}>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <SpeakButton text={v.gender ? `${ARTICLE[v.gender]} ${v.de}` : v.de} size="md" />
          <div>
            <Noun entry={v} showPlural className="text-2xl" />
            {v.ipa && <p className="text-sm text-muted">/{v.ipa}/</p>}
          </div>
        </div>
        <p className="text-lg">{v.en}</p>
        <div className="flex flex-wrap gap-1.5">
          <Badge>{v.level}</Badge>
          <Badge>{v.pos}</Badge>
          <Badge>{VOCAB_TOPICS.find((t) => t.id === v.topic)?.label ?? v.topic}</Badge>
          {v.register && <Badge tone="warn">{v.register}</Badge>}
          {card && <Badge tone={STATUS_TONE[card.status]}>{card.status}</Badge>}
        </div>
        {v.forms && (
          <p className="text-sm">
            <span className="text-muted">Forms: </span>
            <span className="de">{v.forms}</span>
          </p>
        )}
        {v.compound && (
          <p className="text-sm">
            <span className="text-muted">Built from: </span>
            <span className="de">{v.compound}</span> <span className="text-muted">– the last part decides the article.</span>
          </p>
        )}
        <div className="flex items-start gap-3 rounded-[3px] bg-surface-2 p-3">
          <SpeakButton text={v.example} />
          <div>
            <p className="de">{v.example}</p>
            <p className="text-sm text-muted">{v.exampleEn}</p>
          </div>
        </div>
        {v.family && <p className="text-sm"><span className="text-muted">Word family: </span><span className="de">{v.family.join(", ")}</span></p>}
        {v.collocations && <p className="text-sm"><span className="text-muted">Common with: </span><span className="de">{v.collocations.join(", ")}</span></p>}
        {v.note && <p className="text-sm text-ink-2">{v.note}</p>}
        {card && (
          <Field label="Personal note" htmlFor="note">
            <div className="flex gap-2">
              <Input id="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="A memory hook, a sentence of your own…" maxLength={500} />
              <Button variant="secondary" onClick={saveNote} loading={saving}>
                Save
              </Button>
            </div>
          </Field>
        )}
        <div className="flex justify-end gap-2 pt-2">
          {card ? (
            <Button variant="ghost" icon={<Trash2 className="size-4" />} onClick={() => (onRemove(v.id), onClose())}>
              Remove from deck
            </Button>
          ) : (
            <Button icon={<BookmarkPlus className="size-4" />} onClick={() => onAdd(v.id)}>
              Add to review deck
            </Button>
          )}
        </div>
      </div>
    </Dialog>
  );
}

function CustomWordDialog({ value, onClose, onSaved }: { value: { wordId?: string; de: string; gender?: Gender | ""; plural?: string; en: string; example?: string; exampleEn?: string } | null; onClose: () => void; onSaved: () => void }) {
  const toast = useToast();
  const [f, setF] = useState(value);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => (setF(value), setErr(null)), [value]);
  if (!f) return <Dialog open={false} onClose={onClose} title="">{null}</Dialog>;
  const set = (k: string, v: string) => setF((x) => (x ? { ...x, [k]: v } : x));
  async function save() {
    if (!f) return;
    setBusy(true);
    setErr(null);
    const custom = { de: f.de.trim(), en: f.en.trim(), ...(f.gender ? { gender: f.gender } : {}), plural: f.gender ? f.plural?.trim() || null : null, ...(f.example?.trim() ? { example: f.example.trim() } : {}), ...(f.exampleEn?.trim() ? { exampleEn: f.exampleEn.trim() } : {}) };
    try {
      if (f.wordId) await api("/api/srs/cards", { method: "PATCH", body: { wordId: f.wordId, custom } });
      else {
        const r = await api<{ wordId: string }>("/api/srs/cards", { body: { custom, source: "manual" } });
        if (!r.wordId.startsWith("custom-")) toast(`“${custom.de}” is already in the dictionary – added that entry instead.`, "good");
        else toast(`Added “${custom.de}”`, "good");
      }
      onSaved();
      onClose();
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Dialog
      open={!!value}
      onClose={onClose}
      title={f.wordId ? "Edit your word" : "Add a word"}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save} loading={busy} disabled={!f.de.trim() || !f.en.trim()} icon={<Check className="size-4" />}>
            Save word
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        {err && <p className="rounded-[3px] bg-bad-soft px-3 py-2 text-sm text-bad">{err}</p>}
        <div className="grid grid-cols-[110px_1fr] gap-3">
          <Field label="Article" htmlFor="g">
            <Select id="g" value={f.gender ?? ""} onChange={(e) => set("gender", e.target.value)}>
              <option value="">none</option>
              <option value="m">der</option>
              <option value="f">die</option>
              <option value="n">das</option>
            </Select>
          </Field>
          <Field label="German word" htmlFor="de">
            <Input id="de" value={f.de} onChange={(e) => set("de", e.target.value)} lang="de" className="de" autoFocus />
          </Field>
        </div>
        {f.gender && (
          <Field label="Plural" htmlFor="pl" hint="Leave empty if there's no plural.">
            <Input id="pl" value={f.plural ?? ""} onChange={(e) => set("plural", e.target.value)} lang="de" className="de" />
          </Field>
        )}
        <Field label="Meaning (English)" htmlFor="en">
          <Input id="en" value={f.en} onChange={(e) => set("en", e.target.value)} />
        </Field>
        <Field label="Example sentence (optional)" htmlFor="ex">
          <Textarea id="ex" rows={2} value={f.example ?? ""} onChange={(e) => set("example", e.target.value)} lang="de" className="de" />
        </Field>
        <Field label="Example translation (optional)" htmlFor="exen">
          <Input id="exen" value={f.exampleEn ?? ""} onChange={(e) => set("exampleEn", e.target.value)} />
        </Field>
        {f.wordId && <p className="text-xs text-muted"><Pencil className="mr-1 inline size-3" />Editing keeps your review history for this word.</p>}
      </div>
    </Dialog>
  );
}
