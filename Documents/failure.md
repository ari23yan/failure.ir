# failure.ir — Product & Engineering Specification

## 1. Product Vision

Build a web platform called **failure.ir** where people can anonymously or publicly share their failures, mistakes, rejected ideas, failed projects, missed opportunities, broken relationships, career setbacks, business failures, academic failures, and other experiences of failure.

The core idea is inspired by the book ***In Praise of Failure* by Costica Bradatan** and its philosophical approach to failure as an essential part of human existence, rather than something that must always be hidden, fixed, or converted into a success story.

The platform must **NOT** feel like:

- A motivational website
- A self-help platform
- LinkedIn
- A startup success community
- A therapy platform
- A quote website
- A generic blog
- A *learn from your failures and become successful* website

Avoid clichés such as:

- *Every failure is a step toward success*
- *Never give up*
- *Failure makes you stronger*
- *Turn failure into success*
- *Your failure is your superpower*

Do not use motivational language.

The platform should treat failure honestly, quietly, intellectually, sometimes humorously, and sometimes painfully.

The goal is to create a digital **wall of failures**.

---

# 2. Core Visual Concept

The homepage should feel like an **infinite physical wall covered with pinned notes**.

Imagine entering a large, almost endless wall.

Thousands of small pieces of paper are attached to it using pins, tape, nails, or other physical attachment methods.

Each note represents one failure.

The user should be able to explore this wall freely.

The wall should **NOT** behave like a traditional website with a normal vertical feed.

Instead:

- The user can pan around the wall.
- The wall should feel spatial and infinite.
- Notes are distributed organically across the canvas.
- Notes have slightly different sizes.
- Notes have small rotations.
- Some notes can overlap.
- Some notes can be partially hidden behind others.
- Pins should visually attach notes to the wall.
- There should be subtle depth and layering.
- The experience should feel physical rather than like a normal card grid.

The visual language should reference:

- archival walls
- research boards
- personal notes
- museum collections
- handwritten notes
- pinned papers
- old documents
- marginalia
- philosophical notebooks
- imperfect physical objects

Avoid the visual language of:

- startup SaaS dashboards
- colorful modern social media
- glassmorphism
- excessive gradients
- neon colors
- generic AI websites
- excessive rounded cards
- excessive shadows
- *premium startup* aesthetics

---

# 3. Infinite Wall Interaction

The homepage is the main experience.

Implement an interactive infinite wall.

Requirements:

- Pan horizontally and vertically.
- Smooth mouse dragging.
- Trackpad support.
- Touch support on mobile.
- Zoom in/out.
- Double-click or equivalent interaction should zoom toward a location.
- Maintain a sensible camera position.
- Notes should remain spatially positioned.
- Avoid rendering thousands of **DOM** elements simultaneously.
- Use virtualization, canvas, WebGL, or another performant strategy if necessary.

The wall should feel infinite even if the backend only provides a finite number of failures.

New failures should be positioned dynamically.

The initial viewport should contain a carefully curated mixture of failures rather than simply showing the newest submissions.

---

# 4. Failure Notes

Each failure is represented by a physical-looking note.

Every failure must have a unique human-readable code.

Example:

**FAIL**-**000381**

or:

#F-381

The code should be visible on the note.

A failure note may contain:

- Failure title
- Short description
- Failure code
- Author name OR *Anonymous*
- Date
- Optional category
- Optional tags

Do not show too much text directly on the wall.

The wall should remain visually interesting and mysterious.

Clicking a note should open a focused failure view.

---

# 5. Failure Detail View

When a user clicks a note:

Open a focused view without completely destroying the feeling of the wall.

The detail view should show:

- Failure code
- Title
- Full story
- Author name if public
- *Anonymous* if anonymous
- Date submitted
- Category
- Tags
- Optional reactions

The design should feel like reading someone's private note that has been placed on a public wall.

Do **NOT** turn the detail page into a typical blog article.

Avoid:

- Hero sections
- Giant marketing headings
- *Related articles*
- **SEO**-style layouts
- Social media engagement patterns

Keep it intimate and editorial.

---

# 6. Submitting a Failure

Create a dedicated ***Leave a Failure*** / ***Add a Failure*** experience.

The form should allow users to submit:

### Required

- Title
- Failure story

### Optional

- Name
- Category
- Tags
- Year
- Approximate age when it happened

### Privacy

The user must explicitly choose:

- Anonymous
- Show my name

If anonymous:

Do not store unnecessary identifying information.

The UI should make anonymity feel normal rather than suspicious.

Example:

*Some failures don't need a name.*

The wording must remain understated and non-motivational.

---

# 7. Failure Categories

Provide categories, but do not make the interface feel like a corporate taxonomy.

Possible categories:

- Work
- Business
- Education
- Relationships
- Friendship
- Family
- Money
- Creativity
- Art
- Technology
- Health
- Migration
- Identity
- Ambition
- Decisions
- Rejection
- Other

Allow users to add tags.

Do not over-categorize the experience.

---

# 8. Interesting Interaction Ideas

Implement creative features that reinforce the concept.

## Failure Randomizer

A button such as:

*Show me a failure.*

It randomly takes the user somewhere on the wall and opens a random failure.

The interaction should feel like discovering someone's note.

---

## Failure Code Search

Allow users to search by failure code.

Example:

*Search **FAIL**-**00481***

Searching should feel like accessing an archive rather than searching a social network.

---

## Nearby Failures

When reading a failure, provide an option:

*Look around.*

This returns the user to the physical wall around the current failure.

The user can discover nearby failures.

---

## Same Category

Allow users to explore other failures with similar categories.

But avoid turning them into a standard recommendation feed.

---

## Time Dimension

Potentially allow users to explore failures by year.

For example:

*Failures from **2012***

*Failures from **1998***

This could create an archival feeling.

---

# 9. Failure of the Day

Do **NOT** call this *Failure of the Day* if it sounds motivational or gamified.

Instead consider something more neutral, such as:

*Today's note*

or simply surface one randomly selected failure.

It should not imply that one failure is better than another.

---

# 10. No Likes / No Popularity Contest

Do not implement standard social-media mechanics such as:

- Likes
- Follower counts
- Popularity scores
- Leaderboards
- Trending failures
- Karma
- *Most inspiring failure*

Failure should not become a competition.

If reactions are implemented, they should be unusual and conceptually appropriate.

Possible reactions:

- *I know this feeling.*
- *Same.*
- *I didn't expect this.*
- *Thank you for writing this.*

Keep reactions minimal.

---

# 11. Optional Conceptual Feature: Echoes

Consider allowing readers to anonymously attach a very short response to another failure.

For example:

> *This happened to me too.*

or:

> *I lost something similar in **2019**.*

These should appear as small secondary notes around the original failure.

This creates clusters of shared human experience without turning the platform into a conventional social network.

---

# 12. Optional Conceptual Feature: Unfinished Failures

Allow users to mark a failure as:

- Still unresolved
- Over
- I don't know yet

Do not frame the last two as *failure → lesson → success.*

Some failures simply remain failures.

This is an important philosophical aspect of the platform.

---

# 13. Language and Tone

The primary language of the platform should be **Persian (Farsi)**.

The entire UI must support **RTL** properly.

Typography should be elegant and highly readable.

Avoid generic Iranian startup aesthetics.

Do not use excessive:

- emojis
- exclamation marks
- motivational phrases
- gradients
- decorative illustrations
- stock images

The writing style should be:

- restrained
- literary
- honest
- slightly melancholic when appropriate
- intelligent
- human
- sometimes dryly humorous
- never preachy

---

# 14. Visual Identity

The visual identity should be inspired by physical archives and walls.

Possible visual elements:

- off-white paper
- slightly dirty paper
- faded ink
- pencil marks
- typewriter typography
- handwritten annotations
- subtle paper texture
- pin heads
- tape
- torn paper edges
- imperfect alignment
- photocopy artifacts
- archival labels
- stamps

However, keep it modern enough to remain usable.

Do not make the entire website look like an old newspaper.

The physical imperfections should be subtle.

---

# 15. Color Direction

Use a restrained palette.

Base:

- warm off-white
- paper beige
- charcoal
- dark gray
- muted black

Accent colors can be used very sparingly.

Possible subtle colors:

- faded red
- faded blue
- muted yellow
- old green

Avoid bright saturated colors.

The site should look good in both light and dark environments if practical.

---

# 16. Typography

Use an excellent Persian typeface.

Prioritize readability.

Potential fonts:

- Vazirmatn
- Estedad
- Dana
- Peyda

Do not mix too many fonts.

Potentially use a secondary monospace font for:

- failure codes
- metadata
- dates
- archive labels

---

# 17. Homepage Navigation

The navigation should be extremely minimal.

Possible navigation:

- دیوار
- ثبت شکست
- جستجو
- درباره

Do not build a large navigation system.

The wall should remain the dominant experience.

The logo should simply be:

failure.ir

Possible subtitle:

"همه از موفقیت‌هاشون می‌گن. ما از شکست‌هامون می‌نویسیم."

Use this carefully and do not turn it into a motivational slogan.

---

# 18. About Page

The About page should explain the philosophy of the project.

Mention that the project was inspired by the ideas surrounding failure discussed in Costica Bradatan's work, particularly **In Praise of Failure**.

Do not copy text from the book.

Do not reproduce copyrighted passages.

Instead, explain the conceptual inspiration in original language.

The About page should answer:

- Why does this website exist?
- Why talk about failure?
- Why anonymously?
- Why a wall?
- Why give every failure a code?

---

# 19. Moderation

Since users can submit arbitrary text, implement moderation.

The backend should support:

- pending
- approved
- rejected
- archived

New failures should **NOT** automatically appear publicly without moderation unless explicitly configured.

Implement a simple admin interface.

Admin should be able to:

- view submissions
- approve
- reject
- archive
- edit
- search by failure code
- filter by category
- filter by status
- inspect reports

Keep the admin UI functional and simple.

---

# 20. Reporting

Users should be able to report a failure.

Possible reasons:

- Spam
- Harassment
- Personal information
- Illegal content
- Hate speech
- Sexual content
- Other

Reports should go into the admin moderation system.

---

# 21. Privacy

Privacy is important.

Do not expose:

- email addresses
- IP addresses
- internal database IDs
- moderation information
- internal metadata

Anonymous submissions should genuinely appear anonymous.

Avoid collecting unnecessary personal information.

---

# 22. Architecture

Use the following technology stack.

## Frontend

**Astro**

Use Astro as the primary frontend framework.

For highly interactive components, use an appropriate island architecture with:

- React
- Solid
- Svelte

Only where necessary.

Do not turn the entire application into a **SPA** unnecessarily.

The infinite wall is the primary interactive component and can use a dedicated rendering approach.

---

## Backend

**Node.js**

**Express.js**

Build a **REST** **API**.

Suggested structure:

```text
backend/
    src/
    controllers/
    services/
    models/
    routes/
    middleware/
    validators/
    utils/
    config/
    app.js
    server.js
```

Keep business logic out of route handlers.

Use services and controllers.

---

# 23. Database

Use:

**MongoDB**

Suggested collections:

```text failures users reports categories tags admin_users ```

Potential Failure schema:

```javascript
{
    code: String,
    title: String,
    story: String,

    author: {
    isAnonymous: Boolean,
    name: String
    },

    category: String,
    tags: [String],

  year: Number,

  status: String,

    position: {
    x: Number,
    y: Number,
    rotation: Number,
    scale: Number,
    layer: Number
    },

    reactions: {
    same: Number,
    unexpected: Number,
    thankYou: Number
    },

    createdAt: Date,
    approvedAt: Date,
    updatedAt: Date
}
```

Add appropriate indexes.

The failure code must be unique.

---

# 24. API

Create clean **REST** endpoints.

Example:

```text **GET**    /api/failures **GET**    /api/failures/:code **POST**   /api/failures **GET**    /api/failures/random **GET**    /api/failures/search **GET**    /api/failures/:code/nearby

**POST**   /api/failures/:code/report **POST**   /api/failures/:code/reactions ```

Admin:

```text **GET**    /api/admin/failures **PATCH**  /api/admin/failures/:id **DELETE** /api/admin/failures/:id **GET**    /api/admin/reports ```

Implement validation and proper **HTTP** status codes.

---

# 25. Security

Implement:

- Helmet
- **CORS**
- rate limiting
- input validation
- sanitization
- request size limits
- secure cookies if authentication is used
- password hashing for admin accounts
- protection against **XSS**
- protection against NoSQL injection
- **CSRF** protection where applicable

Never trust user-generated **HTML**.

Failure stories should be stored as plain text or sanitized content.

---

# 26. SEO

The public failure pages should be indexable where appropriate.

Use:

- semantic **HTML**
- proper title/meta descriptions
- Open Graph metadata
- canonical URLs
- sitemap
- robots.txt
- structured metadata where useful

A failure should have a stable **URL** such as:

```text /f/**FAIL**-**000381** ```

or:

```text /failure/**FAIL**-**000381** ```

Do not make the website dependent on client-side rendering for **SEO**-critical content.

---

# 27. Performance

The infinite wall is the most performance-sensitive component.

The implementation must:

- avoid rendering unnecessary notes
- lazy load failures
- virtualize off-screen content
- debounce **API** requests
- cache suitable data
- avoid excessive animations
- keep the initial page load small

Do not load thousands of failures into the browser at once.

Use spatial queries from the backend where appropriate.

For example:

```text **GET** /api/failures?x=...&y=...&width=...&height=... ```

The server should return failures relevant to the current viewport.

---

# 28. Responsive Design

The experience must work on:

- desktop
- laptop
- tablet
- mobile

On mobile, the wall should support:

- touch pan
- pinch zoom
- tap to open note

Do not simply convert the infinite wall into a vertical feed.

The spatial concept must remain intact.

---

# 29. Accessibility

Support:

- keyboard navigation
- focus states
- semantic **HTML**
- screen readers
- reduced motion
- sufficient text contrast
- accessible forms

The infinite wall must have an accessible alternative.

For example, provide a list/archive mode where failures can be browsed without spatial interaction.

---

# 30. Archive View

Create an optional traditional archive view.

This is important for accessibility and search.

The archive can display:

```text **FAIL**-**00381** I applied three times. They rejected me every time.

**FAIL**-**00382** I started the company six months before I realized I hated it.

**FAIL**-**00383** I thought we were going to get married. ```

But the wall should remain the primary experience.

---

# 31. Easter Eggs

Add subtle conceptual Easter eggs.

Examples:

- Some notes can contain crossed-out sentences.
- Some notes can have handwritten annotations.
- Occasionally a note may be pinned upside down.
- Some notes may be almost empty.
- Old failures may look slightly faded.
- A failure code can be referenced elsewhere.
- Some notes can have a second smaller note attached to them.

These should be rare.

Do not turn the site into a gimmick.

---

# 32. Important Design Principle

The website should **not try to fix failure**.

Do not immediately turn every story into:

Failure → Lesson → Growth → Success

Some stories should simply end.

Some failures should remain unresolved.

Some should be funny.

Some should be embarrassing.

Some should be sad.

Some should be trivial.

Some should be catastrophic.

The platform should allow all of them to exist side by side.

---

# 33. Content Examples

Create realistic seed data for development.

Examples:

```text **FAIL**-**000001**

Title: I quit six months too early.

Story: I left a job because I thought I had finally figured out what I wanted to do. I hadn't.

```

```text **FAIL**-**000002**

Title: The company existed for 11 months.

Story: We spent four months choosing the name. We spent three months designing the logo. We spent four months building the product.

Nobody wanted it.

```

```text **FAIL**-**000003**

Title: I never sent the email.

Story: I wrote it. Read it. Edited it. Saved it.

Then deleted it three years later.

```

These are only examples.

The actual application should allow real users to write their own stories.

---

# 34. Project Structure

Create a clean monorepo:

```text
failure-ir/
    apps/
    web/
    Astro application

    api/
    Node.js + Express application

    packages/
    shared/
    shared types
    validation schemas
    constants

    docker/
    docs/
    **README**.md
```

Keep frontend and backend independently deployable.

---

# 35. Environment Configuration

Use environment variables.

Frontend:

```text PUBLIC_API_URL= ```

Backend:

```text **PORT**= MONGODB_URI= JWT_SECRET= CORS_ORIGIN= ADMIN_USERNAME= ADMIN_PASSWORD_HASH= ```

Never commit secrets.

Provide:

```text .env.example ```

---

# 36. Development Experience

The project must be easy to run locally.

Provide:

```bash npm install npm run dev ```

or a clear equivalent.

Document:

- frontend startup
- backend startup
- MongoDB configuration
- environment variables
- database seeding
- admin access
- production build

---

# 37. Code Quality

Write production-quality code.

Requirements:

- TypeScript where appropriate
- ESLint
- clear naming
- modular architecture
- reusable components
- **API** validation
- error handling
- logging
- environment configuration
- no unnecessary dependencies

Do not over-engineer.

Prefer simple, maintainable solutions.

---

# 38. Design Quality Requirement

This is extremely important:

**Do not create a generic AI-generated website.**

Avoid the common patterns generated by AI website builders:

- giant centered hero
- gradient background
- three feature cards
- oversized rounded buttons
- excessive glassmorphism
- generic illustrations
- huge marketing copy
- *Join our community*
- *Transform your life*
- *Unlock your potential*

The homepage should feel like entering a strange, quiet, physical archive.

The user should immediately understand:

**This is a wall full of human failures.**

---

# 39. Final Product Feeling

The final product should feel closer to:

**an anonymous public archive + physical wall + literary project + interactive installation**

than:

**a social network + blog + startup landing page.**

The user should feel curiosity when entering the site.

They should want to move around the wall and discover notes.

The experience should encourage exploration rather than scrolling.

---

# 40. Implementation Process

Do not immediately generate the entire application blindly.

Work in stages:

### Stage 1 — Architecture

Create:

- monorepo
- Astro frontend
- Express backend
- MongoDB connection
- shared package
- environment configuration

### Stage 2 — Data Model

Implement:

- Failure model
- unique failure codes
- categories
- moderation statuses
- validation

### Stage 3 — API

Implement:

- failure **CRUD**
- public queries
- random failure
- nearby failures
- reporting
- moderation APIs

### Stage 4 — Wall Prototype

Build the infinite wall before building secondary pages.

The wall must feel good to interact with.

Implement:

- pan
- zoom
- note positioning
- pins
- rotation
- depth
- viewport loading

### Stage 5 — Failure Experience

Implement:

- note click
- failure detail
- submission form
- anonymity
- archive mode

### Stage 6 — Moderation

Implement the admin interface.

### Stage 7 — Polish

Add:

- typography
- paper textures
- subtle animations
- responsive behavior
- accessibility
- **SEO**
- performance optimization

---

# 41. Agent Behavior

You are not just generating code.

You are acting as:

- product designer
- UX designer
- frontend engineer
- backend engineer
- database designer

Before implementing each major feature, think about whether it reinforces the core idea of failure.ir.

If a feature makes the website feel like a conventional social network, remove or redesign it.

If a design decision feels like a motivational website, reject it.

If an interaction makes the wall feel more like a physical archive, prefer it.

When there are multiple implementation choices, prioritize:

## Conceptual coherence

## User experience ## Performance ## Accessibility ## Maintainability

Do not add features simply because they are technically impressive.

The product should remain quiet, strange, human, and memorable.

---

# 42. Deliverables

Produce a fully working **MVP** with:

- Astro frontend
- Express.js backend
- MongoDB
- Infinite interactive failure wall
- Failure notes
- Unique failure codes
- Failure detail view
- Anonymous/public submission
- Categories and tags
- Search
- Random failure
- Nearby failures
- Archive view
- Moderation
- Reporting
- Responsive design
- **RTL** Persian UI
- **SEO**
- Accessibility
- Security
- Seed data
- **README**
- `.env.example`

The final result should be runnable locally and structured so it can later be deployed to production.

Most importantly:

**failure.ir is not a website about overcoming failure.**

**It is a place where failure is allowed to exist.**