import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import { isLocale, locales, profile } from "@/lib/site";

export const alt = "Théo Busiris";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Drawn at build time: a social network that fetches the card does not wait for the fonts. */
export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

// satori (next/og's renderer) cannot parse woff2, so the family is fetched as ttf
// from Google Fonts, subset to the glyphs this image uses.
async function loadGoogleFont(weight: 400 | 600, text: string) {
    const cssUrl = `https://fonts.googleapis.com/css2?family=Geist:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(cssUrl)).text();
    const match = css.match(/src: url\(([^)]+)\) format\('(?:opentype|truetype)'\)/);
    if (!match) {
        throw new Error("Could not resolve a Google Fonts asset URL");
    }
    return (await fetch(match[1])).arrayBuffer();
}

const GLIDER = [0, 1, 0, 0, 0, 1, 1, 1, 1];

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = getContent(isLocale(locale) ? locale : "en");
    const text = `${profile.name}${t.meta.ogRole}${t.meta.ogVenture}busiristheo.com`;
    const [regular, semibold] = await Promise.all([loadGoogleFont(400, text), loadGoogleFont(600, text)]);

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "72px 80px",
                    backgroundColor: "#f4f1ea",
                    color: "#1e201c",
                    fontFamily: "Geist",
                }}
            >
                <div style={{ display: "flex", flexWrap: "wrap", width: 132, gap: 6 }}>
                    {GLIDER.map((on, index) => (
                        <div
                            key={index}
                            style={{ width: 40, height: 40, backgroundColor: on ? "#3d5131" : "transparent" }}
                        />
                    ))}
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", fontSize: 96, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1 }}>
                        {profile.name}
                    </div>
                    <div style={{ display: "flex", marginTop: 28, fontSize: 38, color: "#4b5046" }}>{t.meta.ogRole}</div>
                    <div style={{ display: "flex", marginTop: 6, fontSize: 38, color: "#3d5131" }}>{t.meta.ogVenture}</div>
                </div>
                <div style={{ display: "flex", fontSize: 24, color: "#666b60" }}>busiristheo.com</div>
            </div>
        ),
        {
            ...size,
            fonts: [
                { name: "Geist", data: regular, weight: 400, style: "normal" },
                { name: "Geist", data: semibold, weight: 600, style: "normal" },
            ],
        }
    );
}
