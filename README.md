
# fhe-keyvault-mock

**Description:** Privacy-preserving intent storage demo. Client-side encrypts intents with AES-GCM and stores them (server never sees plaintext). Includes:
- A TypeScript vault package with simple APIs (`encrypt`, `decrypt`, `sumMock`) — the "FHE-like" mock exposes a homomorphic-style <em>sum</em> by keeping a masked running total (educational only).
- A tiny Express server that stores ciphertext blobs only.
- A single-file web app that generates a key in-browser, encrypts intents, uploads, and can fetch + decrypt locally.

> Not real FHE. This is an educational scaffold to show client-side encryption and mock "compute on encrypted data".
