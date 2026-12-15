# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Recruiters and hiring companies looking for a software developer, especially with an AI/Big Data profile. They arrive from a CV, LinkedIn or a job application, scan the page quickly (often on mobile), and decide whether to contact Daniel.

## Product Purpose
Personal portfolio of Daniel Sánchez Vázquez, software developer (React frontend, Spring Boot/Node.js backend) specializing in AI and Big Data (course in progress), based in A Coruña, Galicia. Success means a recruiter contacts him (email, form, LinkedIn) or downloads his CV.

## Positioning
More than 2 years building frontend projects and 1 year working professionally. React-first stack with real backend experience (Spring Boot, Java, Node.js, PostgreSQL, MongoDB). Shipped, deployed projects with live links and public code, including team projects.

## Operating Context
Single-page site (React 19 + Vite + Tailwind v4, deployed on Vercel). Sections: hero, about, skills, projects, contact, footer. Spanish-language content. Floating AI chatbot answers recruiter questions via `api/chat.js` (Groq).

## Capabilities and Constraints
- Must keep: AI chatbot (restyle only), light/dark mode toggle, EmailJS contact form (honeypot + cooldown), skills with proficiency levels.
- Must not feel like a generic developer template.
- Must stay fast and light on mobile: no heavy effects.
- CSP in `vercel.json` allows only self-hosted scripts, styles and fonts (`font-src 'self' data:`): fonts must be self-hosted.
- `.env` holds `GROQ_API_KEY` and `VITE_EMAILJS_*`; not needed for visual work.

## Evidence on Hand
- Projects with screenshots in `public/projects/`: Trainly, Hebi Academy, EcoVibe (with Eloy Lozano), Pawtopia (team of four), Appfluence. Live URLs and GitHub repos for each.
- CV PDF at `public/CV-Daniel-Sanchez.pdf`. Logo at `public/projects/Logo_DS.png`.
- Contact: danielsanchezvazquez5@gmail.com, +34 682 084 358, GitHub DaniSanchezDev, LinkedIn dani-sanchez-dev.
- Interests: football, boxing, music.
- No testimonials, metrics or client logos: do not invent them.

## Product Principles
- A recruiter understands who Daniel is, what he builds and how to reach him within one screen.
- Real shipped work is the proof; show it, don't describe it.
- Contact and CV are always one step away.
- Performance is part of the craft being demonstrated.
