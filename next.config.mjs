/** @type {import('next').NextConfig} */
const nextConfig = {
    poweredByHeader: false,
    async redirects() {
        return [
            // The previous site published this portrait; search engines still know its address.
            { source: "/photo.png", destination: "/portrait.jpg", permanent: true },
            // The same portrait in full resolution, no longer published.
            { source: "/cv.jpeg", destination: "/portrait.jpg", permanent: true },
            // Links shared before the CV was renamed.
            { source: "/cv_no_stage_no_num.pdf", destination: "/cv-theo-busiris.pdf", permanent: true },
        ];
    },
};

export default nextConfig;
