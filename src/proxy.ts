import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["fr", "en"];
const DEFAULT_LOCALE = "en";

/** First supported language of the Accept-Language header, in the visitor's order of preference. */
function preferredLocale(header: string): string {
    for (const part of header.toLowerCase().split(",")) {
        const tag = part.split(";")[0].trim().slice(0, 2);
        if (LOCALES.includes(tag)) return tag;
    }
    return DEFAULT_LOCALE;
}

/** Every page lives under /fr or /en: a path without a locale is redirected to the visitor's one. */
export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    if (LOCALES.includes(pathname.split("/")[1])) {
        return NextResponse.next();
    }

    const cookieLocale = request.cookies.get("locale")?.value;
    const locale =
        cookieLocale && LOCALES.includes(cookieLocale)
            ? cookieLocale
            : preferredLocale(request.headers.get("accept-language") || "");

    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
}

export default proxy;

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
