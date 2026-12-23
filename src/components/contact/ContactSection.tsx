"use client";

import { useRef, useState } from "react";

const EDUCATION_LEVELS = ["SD", "SMP", "SMA"] as const;

interface ConsultationPayload {
  fullName: string;
  contact: string;
  schoolName: string;
  educationLevel: string;
  notes: string;
}

interface FieldError {
  field: string;
  message: string;
}

interface StatusState {
  message_tittle?: string;
  errors?: FieldError[];
  message?: string;
}

export default function ContactSection() {
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [notes, setNotes] = useState("");

  const [status, setStatus] = useState<StatusState | null>(null);
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submittingRef = useRef(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submittingRef.current) return;

    submittingRef.current = true;
    setIsSubmitting(true);
    setStatus(null);
    setStatusType("");

    try {
      const payload: ConsultationPayload = {
        fullName: fullName.trim(),
        contact: contact.trim(),
        schoolName: schoolName.trim(),
        educationLevel: educationLevel.trim(),
        notes: notes.trim(),
      };

      if (
        !payload.fullName ||
        !payload.contact ||
        !payload.schoolName ||
        !payload.educationLevel
      ) {
        setStatusType("error");
        setStatus({
          message: "Mohon lengkapi seluruh data yang wajib diisi.",
        });
        return;
      }

      const res = await fetch("https://api-sims-v2.vercel.app/api/message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || data.success === false) {
        const errorsList: FieldError[] | undefined = Array.isArray(data.errors)
          ? data.errors.filter(
              (item: unknown): item is FieldError =>
                typeof item === "object" &&
                item !== null &&
                "message" in item &&
                typeof (item as FieldError).message === "string"
            )
          : undefined;

        setStatusType("error");
        setStatus({
          message_tittle: data.message_tittle,
          errors: errorsList,
          message: !errorsList?.length
            ? data.error ||
              data.message ||
              (typeof data.errors === "string" ? data.errors : undefined) ||
              "Terjadi kesalahan"
            : data.message,
        });
        return;
      }

      setStatusType("success");
      setStatus({
        message_tittle: data.message_tittle,
        message: data.message || "Permintaan konsultasi berhasil dikirim.",
      });

      setFullName("");
      setContact("");
      setSchoolName("");
      setEducationLevel("");
      setNotes("");
    } catch (err) {
      console.error(err);
      setStatusType("error");
      setStatus({
        message: "Gagal mengirim permintaan konsultasi",
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const fieldErrors: Record<string, string> =
    statusType === "error" && status?.errors
      ? Object.fromEntries(
          status.errors
            .filter((err) => err.field)
            .map((err) => [err.field, err.message])
        )
      : {};

  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-12">
      <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900 sm:p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Konsultasi Implementasi SIMS
          </h1>

          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Isi formulir berikut untuk menjadwalkan konsultasi bagi sekolah
            Anda.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              Nama Lengkap
            </label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Siti Aminah"
              aria-invalid={Boolean(fieldErrors.fullName)}
              className={`w-full rounded-lg border bg-transparent px-3.5 py-2 text-sm text-zinc-900 outline-none dark:text-zinc-100 ${
                fieldErrors.fullName
                  ? "border-red-500 focus:border-red-600 dark:border-red-500"
                  : "border-zinc-300 focus:border-zinc-900 dark:border-zinc-700 dark:focus:border-zinc-300"
              }`}
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact"
              className="mb-1.5 block text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              Kontak (WhatsApp / Telepon / Email)
            </label>

            <input
              id="contact"
              name="contact"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="081234567890"
              aria-invalid={Boolean(fieldErrors.contact)}
              className={`w-full rounded-lg border bg-transparent px-3.5 py-2 text-sm text-zinc-900 outline-none dark:text-zinc-100 ${
                fieldErrors.contact
                  ? "border-red-500 focus:border-red-600 dark:border-red-500"
                  : "border-zinc-300 focus:border-zinc-900 dark:border-zinc-700 dark:focus:border-zinc-300"
              }`}
            />
            {fieldErrors.contact && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {fieldErrors.contact}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="schoolName"
                className="mb-1.5 block text-sm font-medium text-zinc-800 dark:text-zinc-200"
              >
                Nama Sekolah
              </label>

              <input
                id="schoolName"
                name="schoolName"
                type="text"
                required
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="SMA Negeri 1 Jakarta"
                aria-invalid={Boolean(fieldErrors.schoolName)}
                className={`w-full rounded-lg border bg-transparent px-3.5 py-2 text-sm text-zinc-900 outline-none dark:text-zinc-100 ${
                  fieldErrors.schoolName
                    ? "border-red-500 focus:border-red-600 dark:border-red-500"
                    : "border-zinc-300 focus:border-zinc-900 dark:border-zinc-700 dark:focus:border-zinc-300"
                }`}
              />
              {fieldErrors.schoolName && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {fieldErrors.schoolName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="educationLevel"
                className="mb-1.5 block text-sm font-medium text-zinc-800 dark:text-zinc-200"
              >
                Jenjang Pendidikan
              </label>

              <select
                id="educationLevel"
                name="educationLevel"
                required
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
                aria-invalid={Boolean(fieldErrors.educationLevel)}
                className={`w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-zinc-900 outline-none dark:bg-zinc-900 dark:text-zinc-100 ${
                  fieldErrors.educationLevel
                    ? "border-red-500 focus:border-red-600 dark:border-red-500"
                    : "border-zinc-300 focus:border-zinc-900 dark:border-zinc-700"
                }`}
              >
                <option value="" disabled>
                  Pilih jenjang
                </option>

                {EDUCATION_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
              {fieldErrors.educationLevel && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {fieldErrors.educationLevel}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="notes"
              className="mb-1.5 block text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              Catatan (Opsional)
            </label>

            <textarea
              id="notes"
              name="notes"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ceritakan kebutuhan atau pertanyaan sekolah Anda..."
              aria-invalid={Boolean(fieldErrors.notes)}
              className={`w-full resize-none rounded-lg border bg-transparent px-3.5 py-2 text-sm text-zinc-900 outline-none dark:text-zinc-100 ${
                fieldErrors.notes
                  ? "border-red-500 focus:border-red-600 dark:border-red-500"
                  : "border-zinc-300 focus:border-zinc-900 dark:border-zinc-700 dark:focus:border-zinc-300"
              }`}
            />
            {fieldErrors.notes && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {fieldErrors.notes}
              </p>
            )}
          </div>

          {status && (
            <div
              role="alert"
              className={`rounded-lg border p-3 text-sm ${
                statusType === "success"
                  ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-400"
                  : "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400"
              }`}
            >
              {status.message_tittle && (
                <p className="font-semibold">{status.message_tittle}</p>
              )}
              {status.message && <p>{status.message}</p>}
              {status.errors && status.errors.length > 0 && (
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {status.errors.map((err, idx) => (
                    <li key={`${err.field}-${idx}`}>{err.message}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {isSubmitting ? "Mengirim..." : "Kirim Permintaan Konsultasi"}
          </button>
        </form>
      </div>
    </section>
  );
}
