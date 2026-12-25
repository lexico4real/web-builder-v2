# Jovinka School Platform

A modern, reusable school website platform built with **Next.js** and **Payload CMS**.

The platform provides schools with a flexible content management system for managing their public-facing website, including academic programmes, admissions, news, events, staff, testimonials, media, and other school content.

The project is designed as a reusable foundation that can be customized and deployed for multiple schools.

---

## Overview

Jovinka School Platform combines a modern frontend with a powerful headless CMS to give schools control over their website content without requiring technical knowledge.

The platform is built around reusable content blocks and collections, allowing each school to manage its website from the Payload CMS administration panel.

### Core stack

- **Next.js 16**
- **React**
- **TypeScript**
- **Payload CMS 3.88**
- **PostgreSQL**
- **Drizzle ORM**
- **Lexical Rich Text Editor**
- **Tailwind CSS**
- **Sharp**
- **pnpm**

---

## Features

### Website Content Management

Schools can manage their website content directly from the Payload CMS admin panel.

Supported content includes:

- Pages
- Academic programmes
- News
- Events
- Staff
- Testimonials
- Media
- Categories
- School settings
- Header
- Footer

---

## Page Builder

Pages are built using reusable content blocks.

Available blocks include:

- School Introduction
- Mission & Vision
- Academic Programmes
- Features
- Facilities
- Gallery
- News & Events
- Testimonials
- Admissions CTA
- Principal's Message
- Carousel
- Content
- Media
- Statistics
- Values
- Staff
- Form
- Archive
- CTA

This allows different schools to create unique pages without requiring developers to build every page from scratch.

---

## Academic Programmes

Schools can create and manage academic programmes with:

- Programme name
- Description
- Age range
- Programme image
- Curriculum
- Programme features
- Display order
- Featured status
- SEO-friendly slug

Example programmes can include:

- Early Years
- Primary
- Secondary
- Sixth Form
- International programmes

Programmes can be selected and displayed dynamically on pages through the `Programs` block.

---

## Media Management

The platform includes a centralized media library powered by Payload CMS.

Supported functionality includes:

- Image uploads
- Image relationships
- Automatic image resizing
- Focal point selection
- Multiple responsive image sizes
- Thumbnail generation
- Open Graph image generation
- Media folders

Configured image sizes include:

| Size      | Dimensions |
| --------- | ---------- |
| Thumbnail | 300px      |
| Square    | 500 × 500  |
| Small     | 600px      |
| Medium    | 900px      |
| Large     | 1400px     |
| XLarge    | 1920px     |
| OG        | 1200 × 630 |

Images are stored in:

```text
public/media
```

and are served through the application.

---

## News & Events

The platform supports publishing school news and events.

Schools can manage:

- News articles
- Events
- Categories
- Publication status
- Featured content
- Images
- Rich text content

The `News & Events` page block can dynamically display configurable numbers of news and event items.

---

## Staff & Leadership

Schools can manage staff profiles and leadership information.

Staff content can be used across the website to present:

- School leadership
- Teaching staff
- Administrative staff
- Department members

---

## Testimonials

The platform supports school testimonials that can be displayed throughout the website.

Testimonials can be used for:

- Parent testimonials
- Student testimonials
- Alumni testimonials
- Community feedback

---

## Admissions

The platform includes reusable admissions call-to-action sections designed to guide prospective parents toward the admissions process.

Example:

> Begin Your Child’s Journey With Us

CTA buttons can link to internal pages or custom URLs.

---

## Navigation & Links

The platform includes reusable link fields supporting:

- Internal page links
- News links
- Custom URLs
- Opening links in a new tab
- Link labels
- Default appearance
- Outline appearance

Example:

```text
Internal link
Custom URL
Open in new tab
Label
Appearance
```

This link system is reused across different blocks and content areas.

---

## Authentication & Roles

Payload authentication is used for administrative access.

Supported roles include:

- Administrator
- Editor
- News Writer
- News Editor
- News Approver

Permissions are configured at the collection level.

### Administrator

Administrators have full access to system administration and user management.

### Editor

Editors can manage general school website content.

### News Writer

News writers are intended for creating news content.

### News Editor

News editors can manage and edit news content.

### News Approver

News approvers are intended for content approval workflows.

---

# Project Structure

```text
src/
├── access/
│   ├── anyone.ts
│   ├── authenticated.ts
│   ├── authenticatedOrEditor.ts
│   ├── authenticatedOrPublished.ts
│   ├── isAdmin.ts
│   └── roles.ts
│
├── app/
│   ├── (frontend)/
│   │   ├── about/
│   │   ├── programs/
│   │   ├── news/
│   │   ├── events/
│   │   └── ...
│   │
│   └── (payload)/
│       └── admin/
│
├── blocks/
│   ├── AdmissionsCTA/
│   ├── Facilities/
│   ├── Features/
│   ├── Gallery/
│   ├── MissionVision/
│   ├── NewsEvents/
│   ├── PrincipalMessage/
│   ├── Programs/
│   ├── Testimonials/
│   └── ...
│
├── collections/
│   ├── Categories/
│   ├── Events/
│   ├── News/
│   ├── Pages/
│   ├── Programs/
│   ├── Staff/
│   ├── Testimonials/
│   ├── Users/
│   └── Media.ts
│
├── components/
│
├── fields/
│   ├── link.ts
│   ├── linkGroup.ts
│   └── ...
│
├── globals/
│   ├── Footer/
│   ├── Header/
│   └── SchoolSettings/
│
├── endpoints/
│   └── seed/
│
├── utilities/
│
├── payload.config.ts
├── payload-types.ts
└── payload-generated-schema.ts
```

---

# Getting Started

## Prerequisites

Make sure the following are installed:

- Node.js
- pnpm
- PostgreSQL

Recommended Node.js version:

```text
Node.js 22+
```

---

## 1. Clone the repository

```bash
git clone <repository-url>
cd school-platform
```

---

## 2. Install dependencies

```bash
pnpm install
```

---

## 3. Configure environment variables

Create a `.env` file in the project root.

Example:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/school_platform

PAYLOAD_SECRET=your-secret-key

CRON_SECRET=your-cron-secret

NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

Make sure PostgreSQL is running and the database exists.

Example:

```bash
createdb school_platform
```

---

## 4. Start the development server

Run:

```bash
pnpm dev
```

The application will be available at:

```text
http://localhost:3000
```

Payload Admin:

```text
http://localhost:3000/admin
```

---

# Database

The project uses:

- PostgreSQL
- Payload CMS PostgreSQL adapter
- Drizzle ORM

Database configuration is located in:

```text
src/payload.config.ts
```

The current configuration uses:

```ts
db: postgresAdapter({
  pool: {
    connectionString: process.env.DATABASE_URL || '',
  },
}),
```

---

# Payload Configuration

The main Payload configuration is located at:

```text
src/payload.config.ts
```

Collections currently configured include:

```text
Pages
News
Events
Programs
Staff
Testimonials
Media
Categories
Users
```

Globals include:

```text
SchoolSettings
Header
Footer
```

---

# Creating Content

## Creating a Programme

Navigate to:

```text
Admin
→ School Content
→ Programs
```

Create a programme and provide:

- Name
- Description
- Age range
- Image
- Curriculum
- Features
- Display order
- Featured status

The programme can then be selected from a page's `Programs` block.

---

## Adding Images

Images can be uploaded directly from relationship fields.

For example:

```text
Programs
→ Image
→ Create New
→ Upload
```

The uploaded image is stored in the Media collection and automatically related to the programme.

The same media library can be reused throughout the website.

---

# Pages

Pages are managed through:

```text
Admin
→ Pages
```

A page contains:

- Title
- Hero
- Layout
- SEO metadata
- Slug
- Publication status

The `layout` field contains the reusable blocks that make up the page.

Example:

```text
Hero
↓
School Introduction
↓
Mission & Vision
↓
Academic Programmes
↓
Features
↓
Facilities
↓
Gallery
↓
News & Events
↓
Testimonials
↓
Admissions CTA
↓
Principal's Message
```

---

# Example Page API

Payload exposes REST APIs for collections.

Example:

```bash
curl http://localhost:3000/api/pages/16?depth=0
```

A page response contains data such as:

```json
{
  "id": 16,
  "title": "Home",
  "slug": "home",
  "hero": {},
  "layout": [],
  "meta": {},
  "publishedAt": "...",
  "_status": "published"
}
```

---

# Relationships

Payload relationships are used to connect content.

For example, a programme has an image relationship:

```text
Program
   │
   └── image_id
          │
          ▼
        Media
```

Pages can also reference multiple programmes:

```text
Page
   │
   └── Programs Block
          │
          ├── Program
          ├── Program
          ├── Program
          └── Program
```

This keeps content reusable instead of duplicating programme information across pages.

---

# Development

Start the development server:

```bash
pnpm dev
```

Run linting:

```bash
pnpm lint
```

Run type checking:

```bash
pnpm tsc --noEmit
```

Build the application:

```bash
pnpm build
```

Start the production build:

```bash
pnpm start
```

---

# Code Generation

Payload generates TypeScript types from the configured collections.

Generated types are stored in:

```text
src/payload-types.ts
```

The generated database schema is stored in:

```text
src/payload-generated-schema.ts
```

After changing Payload collections or fields, regenerate the types as appropriate for the project configuration.

---

# Database Migrations

Payload migrations are stored in the project's migration configuration.

Before applying schema changes to a production database, review the generated migration carefully.

Payload may warn when a schema change could result in data loss.

For example:

```text
DATA LOSS WARNING: Possible data loss detected if schema is pushed.
```

Do not blindly accept destructive schema changes in production.

Always verify:

- Columns being removed
- Tables being removed
- Existing records
- Relationships
- Version tables
- Migration state

---

# Production

Build the application:

```bash
pnpm build
```

Then start:

```bash
pnpm start
```

Production environment variables should be configured through the deployment platform rather than committed to source control.

At minimum, configure:

```env
DATABASE_URL=
PAYLOAD_SECRET=
CRON_SECRET=
NEXT_PUBLIC_SERVER_URL=
```

---

# Content Architecture

The platform follows a content-driven architecture.

```text
                    ┌────────────────────┐
                    │    Payload CMS     │
                    │                    │
                    │  Admin Interface   │
                    └─────────┬──────────┘
                              │
                              ▼
                    ┌────────────────────┐
                    │    PostgreSQL      │
                    │                    │
                    │  School Content    │
                    └─────────┬──────────┘
                              │
                              ▼
                    ┌────────────────────┐
                    │    Next.js App     │
                    │                    │
                    │  Server Rendering  │
                    │  React Components  │
                    └─────────┬──────────┘
                              │
                              ▼
                    ┌────────────────────┐
                    │   School Website   │
                    └────────────────────┘
```

---

# Reusable School Platform

The primary goal of this project is to provide a reusable foundation for school websites.

Instead of creating a completely new CMS and website architecture for every school, the platform provides a common foundation that can be configured for each school.

A new school can customize:

- School name
- Branding
- Logo
- Colours
- Navigation
- Contact information
- Academic programmes
- Staff
- News
- Events
- Testimonials
- Facilities
- Admissions information
- Website pages
- SEO metadata

while continuing to use the same underlying platform architecture.

---

# Design Principles

The platform follows several principles:

### Reusable

Content blocks and components should be reusable across multiple schools.

### Content-driven

Website content should be managed through Payload rather than hard-coded into frontend components.

### Type-safe

TypeScript and Payload-generated types are used throughout the application.

### Modular

Collections, blocks, fields, access rules, and components are separated into focused modules.

### Maintainable

Business logic should remain separate from presentation logic wherever possible.

### Scalable

The architecture should support multiple schools and progressively more advanced school functionality without requiring a complete rewrite.

---

# Current Example School

The development environment currently contains sample content for:

**Horizon International Academy**

Example homepage sections include:

- Inspiring Global Minds. Shaping Future Leaders.
- An Education Without Borders
- Guided by Purpose. Inspired by Possibility.
- A Strong Foundation for Every Stage of Learning
- Excellence at Every Stage
- More Than Education. A Foundation for Life.
- Designed for Learning, Discovery and Growth
- Where Students Discover More
- News & Events
- Trusted by Parents. Loved by Students.
- Begin Your Child's Journey With Us
- Inspiring Excellence, Building Tomorrow

This content is sample/demo content and can be replaced through the CMS.

---

# Troubleshooting

## Port 3000 is already in use

Check the process:

```bash
lsof -i :3000
```

Then terminate the process if necessary:

```bash
kill <PID>
```

Or:

```bash
kill -9 <PID>
```

---

## Clear Next.js development cache

If Next.js behaves unexpectedly:

```bash
rm -rf .next
pnpm dev
```

---

## Database connection problems

Verify the environment variable:

```bash
grep '^DATABASE_URL=' .env
```

Then test the connection directly:

```bash
psql "$DATABASE_URL" -c "SELECT current_database(), current_schema();"
```

Make sure the application and your shell are pointing to the same database.

---

## Schema push warnings

If Payload displays:

```text
DATA LOSS WARNING
```

stop and inspect the proposed schema changes before accepting them.

Never assume that a schema warning is harmless simply because the application starts successfully.

---

# License

Add the project's chosen license here before publishing the repository.

For example:

```text
MIT License
```

---

# About Jovinka

**Jovinka Inc.** builds digital products, software platforms, and AI-powered solutions.

The Jovinka School Platform is designed as a reusable technology foundation for building modern school websites and, eventually, broader digital systems for educational institutions.

---

## Status

**Development**

The platform is actively being developed and expanded.

Future functionality may include:

- School management capabilities
- Student management
- Parent portals
- Admissions management
- Online applications
- Academic records
- Staff management
- Communication
- Notifications
- Payments
- Analytics
- AI-powered school features
