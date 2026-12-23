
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

interface StatusState {
    success_tittle?: string;
    message: string;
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

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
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

            const res = await fetch(
                "https://api-sims-v2.vercel.app/api/message",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                }
            );

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                setStatusType("error");
                setStatus({
                    message: data.error || data.message || "Terjadi kesalahan",
                });
                return;
            }

            setStatusType("success");
            setStatus({
                success_tittle: data.success_tittle,
                message:
                    data.message || "Permintaan konsultasi berhasil dikirim.",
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

    return (
        <section className="mx-auto w-full max-w-2xl px-4 py-12">
            <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900 sm:p-8">
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                        Konsultasi Implementasi SIMS
                    </h1>

                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        Isi formulir berikut untuk menjadwalkan konsultasi
                        bagi sekolah Anda.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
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
                            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3.5 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-zinc-300"
                        />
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
                            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3.5 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-zinc-300"
                        />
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
                                className="w-full rounded-lg border border-zinc-300 bg-transparent px-3.5 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-zinc-300"
                            />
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
                                onChange={(e) =>
                                    setEducationLevel(e.target.value)
                                }
                                className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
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
                            className="w-full resize-none rounded-lg border border-zinc-300 bg-transparent px-3.5 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-zinc-300"
                        />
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
                            {status.success_tittle && (
                                <p className="font-semibold">
                                    {status.success_tittle}
                                </p>
                            )}
                            {status.message && <p>{status.message}</p>}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                    >
                        {isSubmitting
                            ? "Mengirim..."
                            : "Kirim Permintaan Konsultasi"}
                    </button>
                </form>
            </div>
        </section>
    );
}
