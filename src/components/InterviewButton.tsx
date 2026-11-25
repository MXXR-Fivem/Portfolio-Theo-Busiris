"use client";

import { useRef } from "react";

/** Opens the interview video in a native dialog. The file is only fetched when the visitor asks for it. */
export default function InterviewButton({
    label,
    title,
    close,
    locale,
}: {
    label: string;
    title: string;
    close: string;
    /** Language of the page: the English page shows the English subtitles by default. */
    locale: "fr" | "en";
}) {
    const dialog = useRef<HTMLDialogElement>(null);
    const video = useRef<HTMLVideoElement>(null);

    function open() {
        dialog.current?.showModal();
        video.current?.play().catch(() => {});
    }

    return (
        <>
            <button type="button" className="link interview-open" onClick={open}>
                <span aria-hidden="true">▸</span> {label}
            </button>
            <dialog
                ref={dialog}
                className="interview"
                aria-label={title}
                onClose={() => video.current?.pause()}
                onClick={(event) => {
                    if (event.target === dialog.current) dialog.current?.close();
                }}
            >
                <button type="button" className="interview-close" aria-label={close} onClick={() => dialog.current?.close()}>
                    ✕
                </button>
                <video ref={video} controls playsInline preload="none">
                    <source src="/interview.mp4" type="video/mp4" />
                    {/* The video already carries French subtitles in the picture: only the English ones show by default. */}
                    <track kind="captions" src="/interview.fr.vtt" srcLang="fr" label="Français" />
                    <track kind="subtitles" src="/interview.en.vtt" srcLang="en" label="English" default={locale === "en"} />
                </video>
            </dialog>
        </>
    );
}
