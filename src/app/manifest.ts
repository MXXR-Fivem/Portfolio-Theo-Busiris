import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Théo Busiris",
        short_name: "Théo Busiris",
        description: "Portfolio of Théo Busiris, fullstack developer, co-founder and CTO of Gosper.",
        start_url: "/",
        display: "standalone",
        background_color: "#f4f1ea",
        theme_color: "#f4f1ea",
        icons: [{ src: "/icon.png", sizes: "180x180", type: "image/png" }],
    };
}
