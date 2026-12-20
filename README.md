# Mark Brown, Software Engineer

My portfolio, told as a short story in a low-res 3D room. Scroll to move through it, or use the menu to jump to a section.

Built with React, TypeScript, Tailwind CSS, shadcn and three.js.

## Run it

```
npm install
npm run dev
```

| Command           | What it does                     |
| ----------------- | -------------------------------- |
| `npm run dev`     | Starts the site with live reload |
| `npm run build`   | Type-checks and builds to `dist` |
| `npm run preview` | Serves the built site            |
| `npm run lint`    | Checks the code with oxlint      |
| `npm run format`  | Formats the code with Prettier   |

## Where things are

| Folder           | What is in it                                                    |
| ---------------- | ---------------------------------------------------------------- |
| `src/content`    | All the text, links and images. Start here to update the site    |
| `src/components` | `ui`, `atoms`, `molecules`, `organisms`, `templates` and `pages` |
| `src/story`      | Turns scrolling and menu clicks into a position in the story     |
| `src/world`      | The 3D room: models, camera and character timeline, rendering    |
| `src/hooks`      | Connects the story and the 3D room to React                      |

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages.

Visitors without WebGL get the same content as a normal page, and visitors who prefer reduced motion get a still version.
