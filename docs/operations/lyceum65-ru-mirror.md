# Lyceum No. 65 V3: Russian mirror

- Public mirror: https://lyceum65.ru.viiversion.com/
- Live origin: https://lyceum65.viiversion.com/
- Gateway: `lyceum65-ru-mirror` (Yandex API Gateway), with Monium request logging disabled.
- Production DNS: DNS-only CNAME to `d5dsh01jkjjee096c0d8.c9rejyzt.apigw.yandexcloud.net`, TTL 300 seconds.
- TLS: managed Let's Encrypt certificate for the exact mirror hostname; keep the dedicated DNS-only `_acme-challenge.lyceum65.ru.viiversion.com` CNAME in place for renewal.
- Routing: OpenAPI 3.0 with fixed HTTPS upstream for `/` and greedy `/{path+}`; GET, HEAD, OPTIONS, POST, PUT, PATCH, DELETE. Root and nested paths are forwarded, upstream connect timeout 3 seconds, read timeout 25 seconds. Do not infer that every possible method or application API has been verified.
- Content updates: a live reverse proxy, not a second release. Origin deployments are served through the mirror without a separate build. Browser-local progress/session data is origin-specific; it is not migrated between hostnames.
- Cutover: detached only `auto-sale-demo.viiversion.com` from its gateway to reuse one custom-domain slot. The demo gateway, certificate, and DNS record were not deleted. Do not change unrelated production gateways or DNS.
- Smoke tests, 20 Dec 2026: public HTTPS homepage rendered; second level opened the second quarter; print menu opened and the blank-form action was triggered. The saved PDF file and site-wide API suite were not verified. Two Globalping probes in Moscow returned HTTP 200 over TLS.
- Rollback: detach only the mirror hostname and remove only its public CNAME if the mirror is retired. Keep the existing origin undisturbed. Restoring the old Demo binding would require a separately approved cutover and a free domain slot.
