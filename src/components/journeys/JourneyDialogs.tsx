"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, TextLink } from "@/components/ui/Button";
import { Select } from "@/components/ui/controls";
import { Modal } from "@/components/ui/Modal";
import { destinations, getDestination } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { journeysMessages } from "@/i18n/messages/journeys";
import type { Journey } from "@/lib/types";
import { useStore } from "@/store";
import { toast } from "@/store/ui";

/* ───────────────────────── Rename ───────────────────────── */

export function RenameJourneyModal({ journey, onClose }: { journey: Journey | null; onClose: () => void }) {
  const m = useMessages(journeysMessages);
  return (
    <Modal open={!!journey} onClose={onClose} label={m.renameModal.title} className="sm:max-w-md">
      {journey && <RenameForm journey={journey} onClose={onClose} />}
    </Modal>
  );
}

function RenameForm({ journey, onClose }: { journey: Journey; onClose: () => void }) {
  const { c } = useI18n();
  const m = useMessages(journeysMessages);
  const renameJourney = useStore((s) => s.renameJourney);
  const [name, setName] = useState(journey.name);
  const [submitted, setSubmitted] = useState(false);
  const invalid = submitted && !name.trim();

  return (
    <form
      noValidate
      className="p-6 pt-14 sm:p-8 sm:pt-14"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        if (!name.trim()) return;
        if (name.trim() !== journey.name) {
          renameJourney(journey.id, name);
          toast(m.card.renamed, { tone: "success" });
        }
        onClose();
      }}
    >
      <h2 className="display text-d4">{m.renameModal.title}</h2>
      <label htmlFor="rename-journey" className="eyebrow mb-2 mt-6 block text-muted">
        {m.renameModal.label}
      </label>
      <input
        id="rename-journey"
        data-autofocus
        type="text"
        dir="auto"
        maxLength={80}
        autoComplete="off"
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? "rename-journey-error" : undefined}
        className="field h-12 py-0"
      />
      {invalid && (
        <p id="rename-journey-error" role="alert" className="mt-2 text-sm text-accent-text">
          {m.renameModal.error}
        </p>
      )}
      <div className="mt-8 flex flex-wrap justify-end gap-3">
        <Button variant="outline" onClick={onClose}>
          {c.actions.cancel}
        </Button>
        <Button type="submit">{m.renameModal.save}</Button>
      </div>
    </form>
  );
}

/* ───────────────────────── Create ───────────────────────── */

export function CreateJourneyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const m = useMessages(journeysMessages);
  return (
    <Modal open={open} onClose={onClose} label={m.createModal.title} className="sm:max-w-lg">
      <CreateForm onClose={onClose} />
    </Modal>
  );
}

function CreateForm({ onClose }: { onClose: () => void }) {
  const { c, tx } = useI18n();
  const m = useMessages(journeysMessages);
  const router = useRouter();
  const createBlankJourney = useStore((s) => s.createBlankJourney);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const nameError = submitted && !name.trim();
  const destinationError = submitted && !getDestination(slug);

  return (
    <form
      noValidate
      className="p-6 pt-14 sm:p-8 sm:pt-14"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        if (!name.trim() || !getDestination(slug)) return;
        const id = createBlankJourney(name, slug);
        toast(m.createModal.created(name.trim()), { tone: "success" });
        onClose();
        router.push(`/itinerary/${id}`);
      }}
    >
      <h2 className="display text-d4">{m.createModal.title}</h2>
      <p className="mt-3 text-sm text-muted">{m.createModal.lead}</p>

      <label htmlFor="create-journey-name" className="eyebrow mb-2 mt-6 block text-muted">
        {m.createModal.name}
      </label>
      <input
        id="create-journey-name"
        data-autofocus
        type="text"
        dir="auto"
        maxLength={80}
        autoComplete="off"
        placeholder={m.createModal.namePlaceholder}
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-invalid={nameError || undefined}
        aria-describedby={nameError ? "create-journey-name-error" : undefined}
        className="field h-12 py-0"
      />
      {nameError && (
        <p id="create-journey-name-error" role="alert" className="mt-2 text-sm text-accent-text">
          {m.createModal.errorName}
        </p>
      )}

      <Select
        label={m.createModal.destination}
        className="mt-5"
        value={slug}
        onChange={(event) => setSlug(event.target.value)}
        aria-invalid={destinationError || undefined}
        aria-describedby={destinationError ? "create-journey-destination-error" : undefined}
      >
        <option value="">{m.createModal.choose}</option>
        {destinations.map((d) => (
          <option key={d.slug} value={d.slug}>
            {tx(d.name)}
          </option>
        ))}
      </Select>
      {destinationError && (
        <p id="create-journey-destination-error" role="alert" className="mt-2 text-sm text-accent-text">
          {m.createModal.errorDestination}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <TextLink href="/plan" className="!text-[0.6875rem]">
          {m.createModal.plannerLink}
        </TextLink>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose}>
            {c.actions.cancel}
          </Button>
          <Button type="submit">{m.createModal.submit}</Button>
        </div>
      </div>
    </form>
  );
}
