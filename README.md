# CloudBak — 100TB Demo (Static)

This is a static, client-side demo for a cloud storage UI that simulates:

- Sign up / Login (localStorage)
- File upload *metadata* simulation (stores only metadata; not suitable for large files)
- A "Buy Premium — $399" action that marks the user as premium
- An unlock code input where entering `100` grants premium access
- A premium badge shown on the account

Important: This demo is only for UI/workflow prototyping. It does NOT provide real storage or secure authentication.

Suggested production architecture (matching your request):

- Object storage: MinIO (S3-compatible) for on-prem, or AWS S3 / Backblaze for managed
- Metadata DB: PostgreSQL for users, quotas, and file metadata
- Backend: Go or Node.js microservices that validate uploads, sign S3 URLs, and manage quotas
- Auth: OAuth2 / JWT with MFA for production-grade security
- Orchestration: Kubernetes for scalable deployments; Docker for local development
- CDN: Cloudflare or AWS CloudFront for downloads
- Monitoring: Prometheus + Grafana, centralized logs with ELK/Fluentd

Local usage

1. Open `index.html` in a browser.
2. Create a new account or use `demo@example.com` / `demo` to try the demo account.
3. After login, upload a few small files to see metadata tracked and storage usage change.
4. Click "Buy Premium — $399" to mark the account premium, or enter `100` in the code box and press "Enter" to unlock premium features.

Next steps to make it production-ready

- Implement a backend API with proper auth (OAuth2/JWT) and password hashing
- Use an S3-compatible object store (MinIO or AWS S3) and store file metadata in PostgreSQL
- Implement chunked uploads for large files, virus scanning, and file-type validation
- Add rate-limits, logging, monitoring, and backups

If you want, I can scaffold a minimal backend (Node.js + Express + PostgreSQL + MinIO signed URLs) and wire it to this frontend.
