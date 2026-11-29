# Architecture diagrams

These diagrams were rendered from the adjacent editable Mermaid `.mmd` files with the official Mermaid CLI. SVG originals and PNG display exports are included. The descriptions follow the reviewed source modules and distinguish separate deployment variants, particularly MAX TOUR's root React implementation and standalone v28 runtime.

Static PNG delivery preserves readable intrinsic dimensions when GitHub's embedded renderer or SVG sizing is unavailable. Each project README displays its overview and links to editable source. The diagrams describe system structure; they do not assert that optional integrations are enabled in a live deployment.

To regenerate with Mermaid CLI and an installed Chromium:

```bash
mmdc -i autoworld.mmd -o autoworld.svg -b '#ffffff'
```

Keep a readable fixed background and verify label visibility in both GitHub themes after updating the source.
