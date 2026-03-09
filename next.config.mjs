/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exclude TF.js and PeerJS from server-side bundling (client-only via dynamic import)
  serverExternalPackages: [
    '@tensorflow/tfjs',
    '@tensorflow-models/pose-detection',
    'peerjs',
  ],
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Prevent server from trying to bundle client-only packages
      config.externals = [
        ...(config.externals || []),
        '@tensorflow/tfjs',
        '@tensorflow-models/pose-detection',
        'peerjs',
      ]
    }
    return config
  },
}

export default nextConfig;
