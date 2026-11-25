"use client";

import { useState, type FormEvent } from "react";
import type { Content } from "@/content";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm({ t }: { t: Content["contact"] }) {
    const [status, setStatus] = useState<Status>("idle");
    const formKey = process.env.NEXT_PUBLIC_FORM_KEY;

    async function onSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        setStatus("sending");
        try {
            const response = await fetch(`https://formspree.io/f/${formKey}`, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: new FormData(form),
            });
            if (!response.ok) throw new Error(String(response.status));
            form.reset();
            setStatus("success");
        } catch {
            setStatus("error");
        }
    }

    return (
        <form className="form" onSubmit={onSubmit}>
            <label>
                <span>{t.firstName}</span>
                <input type="text" name="firstname" autoComplete="given-name" required maxLength={30} />
            </label>
            <label>
                <span>{t.lastName}</span>
                <input type="text" name="lastname" autoComplete="family-name" required maxLength={30} />
            </label>
            <label className="full">
                <span>{t.email}</span>
                <input type="email" name="email" autoComplete="email" required maxLength={60} />
            </label>
            <label className="full">
                <span>{t.message}</span>
                <textarea name="message" required rows={5} maxLength={4000} />
            </label>
            <input className="trap" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="full form-end">
                <button className="btn" type="submit" disabled={status === "sending"}>
                    {status === "sending" ? t.sending : t.send}
                </button>
                <p className="mono" role="status">
                    {status === "success" ? t.success : status === "error" ? t.error : t.privacy}
                </p>
            </div>
        </form>
    );
}
