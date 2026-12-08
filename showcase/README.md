# Callora Showcase

Seven interactive business-software demos plus the Callora portfolio homepage.
Live: https://hellocalloraai-source.github.io/Callora/showcase/

| Demo | Product | Identity | Try this |
| --- | --- | --- | --- |
| [crm/](crm/) | Meridian CRM | Navy enterprise, IBM Plex, icon rail, slide-over profiles | Drag a deal, log a call, check the forecast |
| [lms/](lms/) | Lumen learning platform | Warm editorial, Fraunces + Nunito Sans | Enrol, complete lessons, pass the quiz, get a certificate |
| [shop/](shop/) | Maison Nord store | Luxury retail, Cormorant + Jost | Pick variants, check out, track the order |
| [booking/](booking/) | Calm appointments | Apple-style light, sage | Book, reschedule, cancel; view the studio schedule |
| [saas-admin/](saas-admin/) | Stratus console | Apple dark mode, indigo | Switch orgs, change roles, toggle permissions, upgrade |
| [realestate/](realestate/) | Aurelia Estates | Editorial serif, forest + brass | Map search, gallery, mortgage calculator, viewing request |
| [erp/](erp/) | Ledger ERP | Dense Numbers-style tables | Raise a PO, approve, receive goods, see stock update |

All brands and data are fictional. Data is stored in the visitor's browser (localStorage) and every demo has a **Reset demo** control.

## Structure

```
showcase/
├── index.html          # portfolio homepage with live product viewer
├── assets/
│   ├── ui.js           # shared logic: router, tables, modals, drawers, SVG charts, icons, store
│   ├── callora-logo.png
│   └── favicon.png
└── <product>/index.html  # one self-contained app per product, each with its own design system
```

No build step and no dependencies. Open `index.html` or serve the folder (`python3 -m http.server`).
