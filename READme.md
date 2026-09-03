# Resume Generator

**A TypeScript interface that turns structured JSON data into an extensible HTML resume.**

The project demonstrates how familiar design patterns can support a UI that is easier to extend, reason about and maintain.

## My role

Design Engineer — interface architecture, TypeScript implementation and documentation.

## Product idea

Resume content lives in `resume.json`. The application validates and maps that data, creates the appropriate visual blocks and renders a complete page. New content types can be introduced without rewriting the rendering flow.

## Architecture

| Pattern | Responsibility |
| --- | --- |
| Facade | Provides one entry point for loading, processing and rendering the page. |
| Template Method | Defines the shared validate → map → render sequence. |
| Factory Method | Creates the correct interface block for each content type. |
| Composite | Lets experience entries contain nested project blocks. |
| Decorator | Adds recent-project highlighting without changing the base block. |

## Why this structure

- Separates resume data from visual presentation.
- Keeps the rendering flow readable as new sections are added.
- Makes individual blocks easier to test and replace.
- Demonstrates product-facing architecture rather than isolated pattern examples.

## Stack

TypeScript · Vite · HTML · CSS

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite. To adapt the output, edit `resume.json` and add or update blocks in `src/`.

## Extending the generator

To add a section such as Certificates:

1. Create a new block implementing the common block interface.
2. Add the new type to the block union.
3. Register it in the factory.
4. Extend the resume model and JSON data.
5. Add the type to the importer’s render sequence.

The outcome is a small but complete example of applying software architecture to a real interface-generation problem.

