# Callora Showcase: Live Product Demos

Interactive front-end demos of the kinds of systems Callora builds for clients and agency partners.
Each demo runs in the browser with realistic sample data and needs no build step or server.

> These are **showcase builds**, made to demonstrate UX and functionality. They are not client deliverables.
> Production projects add the back end, database, authentication, payments and integrations noted below.

| Demo | Type | What you can try | Typical production stack |
| --- | --- | --- | --- |
| [SalesPilot CRM](crm/) | CRM | Drag deals across the pipeline, add leads, log notes, tick off tasks, export CSV | ASP.NET Core, React, SQL Server, Azure |
| [LearnSphere LMS](lms/) | LMS / SaaS | Enrol in a course, complete lessons, pass the quiz, earn a certificate, publish a course | Java Spring Boot, Angular, PostgreSQL, AWS |
| [Nordic Home Store](shop/) | E-commerce | Filter products, use the cart, go through checkout, manage orders in the admin | Next.js, Node.js, PostgreSQL, Stripe |
| [BookEase Portal](booking/) | Booking / customer portal | Book a service and time slot, cancel or export to calendar, view the staff schedule | .NET, React, SQL Server, Twilio |
| [CloudDesk Admin](saas-admin/) | Multi-tenant SaaS | Provision tenants, change plans, roll out feature flags, review the audit log | NestJS, React, PostgreSQL, Kubernetes |
| [HomeQuest](realestate/) | Property portal | Search with map pins, save favourites, request viewings, manage enquiries | Laravel, React, MySQL, Maps API |
| [OpsCore ERP](erp/) | HR & inventory ERP | Add employees, approve leave, adjust stock, run the purchase-order workflow | Java Spring Boot, Angular, PostgreSQL |

## Run locally

Open `index.html` in any modern browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Structure

```
showcase/
├── index.html        # landing page listing all demos
├── assets/
│   ├── style.css     # shared design system
│   └── ui.js         # shared helpers: router, tables, modals, SVG charts, storage
├── crm/  lms/  shop/  booking/  saas-admin/  realestate/  erp/
│   └── index.html    # one self-contained demo app per folder
```

Changes you make in a demo are saved in your browser's local storage. Use **Reset data** in each demo to restore the sample data.

---

© 2026 Callora · AI-first SaaS development · [callora.in](https://callora.in)
