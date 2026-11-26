/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        return [
            // The previous site published this portrait; search engines still know its address.
            { source: "/photo.png", destination: "/portrait.jpg", permanent: true },
        ];
    },
};

export default nextConfig;
