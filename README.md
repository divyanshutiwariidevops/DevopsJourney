# Devops Journey

A study tracker for mid-level to senior DevOps engineers with about 4 years of experience. It holds two complete syllabi — AWS and Google Cloud — as checklists you can search, filter, and tick off in the browser.

Made by **Divyanshu Tiwari**.

There is no account and no server. Each phone, laptop, or browser keeps its own checks. Opening the site on another device starts a separate track and does not change the first one.

## Syllabi

| Track | Route | Modules | Checkable items |
| --- | --- | --- | --- |
| AWS DevOps Engineer | `/` | 1–24 (24 modules) | 2,034 |
| GCP DevOps Engineer | `/gcp` | 2–24 (23 modules) | 1,863 |

GCP starts at Module 2 on purpose. The source material had no Module 1, so none was added.

AWS checks cover 1,879 topics, 111 practical projects, and 44 capstone steps. GCP checks cover 1,689 topics, 126 practical projects, and 48 capstone steps.

### AWS modules

| # | Module | Track |
| --- | --- | --- |
| 01 | Linux Administration & Operating System | Must-know |
| 02 | Networking Fundamentals | Must-know |
| 03 | AWS Core Services | Must-know |
| 04 | Git & Version Control | Must-know |
| 05 | CI/CD | Must-know |
| 06 | Docker & Containerization | Must-know |
| 07 | Kubernetes & Amazon EKS | Must-know |
| 08 | Infrastructure as Code | Must-know |
| 09 | AWS Security & DevSecOps | Must-know |
| 10 | Monitoring, Logging & Observability | Must-know |
| 11 | AWS Database & Storage Management | Operate |
| 12 | AWS Serverless & Event-Driven Architecture | Operate |
| 13 | High Availability, Backup & Disaster Recovery | Operate |
| 14 | AWS Cost Optimization & FinOps | Operate |
| 15 | AWS Networking – Advanced Production Architecture | Senior |
| 16 | Microservices & Application Deployment Architecture | Operate |
| 17 | Python for DevOps Automation | Operate |
| 18 | AWS Systems Manager & Infrastructure Operations | Operate |
| 19 | Architecture Design & AWS Well-Architected Framework | Senior |
| 20 | Platform Engineering & DevOps Advanced Concepts | Senior |
| 21 | SRE – Site Reliability Engineering | Senior |
| 22 | Important DevOps Tools & Technologies | Interview & build |
| 23 | Real-World Production Scenarios | Interview & build |
| 24 | Hands-on Production Projects | Interview & build |

### GCP modules

| # | Module | Track |
| --- | --- | --- |
| 02 | GCP Fundamentals & Cloud Architecture | Must-know |
| 03 | Compute Engine (GCE) | Must-know |
| 04 | GCP Networking – VPC & Advanced Networking | Must-know |
| 05 | Google Kubernetes Engine (GKE) | Must-know |
| 06 | Cloud Run & Serverless Containers | Must-know |
| 07 | CI/CD – Cloud Build, Cloud Deploy & GitHub Actions | Must-know |
| 08 | Artifact Registry & Container Management | Operate |
| 09 | Terraform & Infrastructure as Code on GCP | Must-know |
| 10 | GCP Security & DevSecOps | Must-know |
| 11 | GCP Monitoring, Logging & Observability | Must-know |
| 12 | GCP Databases & Storage | Operate |
| 13 | GCP Serverless & Event-Driven Architecture | Operate |
| 14 | GCP Backup, High Availability & Disaster Recovery | Operate |
| 15 | GCP Cost Optimization & FinOps | Operate |
| 16 | GCP Security & Governance Architecture | Senior |
| 17 | Python, Bash & GCP Automation | Operate |
| 18 | Google Cloud Operations & Systems Management | Operate |
| 19 | Microservices & Production Application Architecture | Operate |
| 20 | GCP Architecture Design & Well-Architected Framework | Senior |
| 21 | SRE – Site Reliability Engineering | Senior |
| 22 | Platform Engineering & Advanced DevOps | Senior |
| 23 | Real-World GCP Production Scenarios | Interview & build |
| 24 | Hands-on GCP Production Projects | Interview & build |

## What you can do in the app

- Switch between AWS and GCP from the sidebar. Each syllabus has its own progress.
- Tick a topic, project, interview scenario, or tool. The text gets a line through it and turns faint. Untick it and the line goes away.
- See a progress ring, checked count, and remaining count for the syllabus you are on. Under 1% shows as `<1%`.
- Use **Continue where you left off** to jump to the next unchecked item. With a clean list it says **Start with the first topic**.
- Filter by study track: All modules, Must-know, Operate, Senior, or Interview & build.
- Search topics, commands, and scenarios. Matching modules and sections open, and the first match is highlighted.
- Expand or collapse every module. The sidebar groups modules by phase.
- Press `/` to focus search, and `Escape` to close the module index on a narrow screen.
- **Reset progress** clears checks for the syllabus currently open, on this device only. It asks before it clears.

## How progress is saved

Checks are written to `localStorage` in the browser the moment you tick or untick a box. A refresh keeps them. Clearing site data in the browser removes them.

| Syllabus | Storage key |
| --- | --- |
| AWS | `devops-syllabus-progress-v1` |
| GCP | `devops-syllabus-gcp-progress-v1` |

Each stored value is a JSON array of item keys such as `m1:s0:0` (module, section, item), `m1:p:0` (practical project), or `m24:c0:2` (capstone step). AWS and GCP never share a key.

## Run it locally

You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173/`. AWS is at `/`. GCP is at `/gcp`.

## Production build

```bash
npm run build
npm run preview
```

`npm run build` writes static files to `dist/`. `npm run preview` serves that folder so you can check the production build. Host `dist/` on any static host. Progress still stays in each visitor’s browser; the host does not store checks.

## Project layout

```text
index.html                 Vite entry
src/main.jsx               React root and router
src/App.jsx                Routes: / (AWS), /gcp, anything else back to /
src/catalog.js             Page config for each syllabus
src/data/aws.js            AWS modules, topics, projects, capstones
src/data/gcp.js            GCP modules, topics, projects, capstones
src/components/SyllabusPage.jsx
src/components/Highlight.jsx
src/lib/syllabus.js        Counts, search, and local save/load
src/styles.css
```

Syllabus content lives in the data files. `SyllabusPage` renders every layout from that data:

- Default sections plus practical projects
- Tool pills (AWS module 22)
- Interview scenarios (module 23 on both clouds)
- Capstone projects (module 24 on both clouds)

## Stack

- React 19
- React Router 7
- Vite 7
- Fonts: Instrument Serif, Sora, and IBM Plex Mono (loaded from Google Fonts)

AWS uses the default lime accent. GCP adds `theme-gcp` and switches the accent to blue.
