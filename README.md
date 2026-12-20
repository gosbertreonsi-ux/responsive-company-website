# LeeTech Company Website


## Architecture and flow

```mermaid
flowchart LR
N0["Browser"] --> N1["HTML landing page"] --> N2["JavaScript navigation and theme"] --> N3["Local storage"]
```

## Actual project structure

```text
responsive-company-website/
.vscode/
index.html
script.js
style.css
amazon.png
client1.jpg
client2.jpg
client3.jpg
google.png
leonce.png
microsoft.png
shopify.png
stripe.png
README.md
```

Braces group actual siblings; nested directories not expanded.

## Engineering review

Theme persistence, mobile menu and scroll reveal implemented. Root-relative logo paths may fail on subpath hosting. Verify marketing metrics, testimonials and permission to imply brand relationships; improve keyboard and reduced-motion support.

## Local review and release checks

From the repository root run python -m http.server 8000 and open http://localhost:8000. No npm installation required.

Verify responsive layout, keyboard navigation, links and assets. Capture genuine screenshots where applicable. No verified public website deployment URL in this audit. Source review only; no runtime tests or application changes performed.
