# Architecture diagrams

These SVGs were rendered from the adjacent editable Mermaid `.mmd` files with the official Mermaid CLI. The descriptions follow the reviewed source modules and distinguish separate deployment variants, particularly MAX TOUR's root React implementation and standalone v28 runtime.

Static SVG delivery keeps diagrams visible when GitHub's embedded Mermaid renderer is unavailable. Each project README links to both its rendered overview and its editable source. The diagrams describe system structure; they do not assert that optional integrations are enabled in a live deployment.

To regenerate with Mermaid CLI and an installed Chromium:

```bash
mmdc -i autoworld.mmd -o autoworld.svg -b '#ffffff'
```

Keep a readable fixed background and verify label visibility in both GitHub themes after updating the source.
