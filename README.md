# Viste

Viste is an AI-first skill for building information-dense websites for open-source projects. Its homepage, docs, and example layouts draw on AntV AVA and L7. The template generates static HTML, page metadata, Markdown, and `llms.txt` to support SEO and generative engine optimization (GEO).

## Install and use

> [!TIP]
> This project is designed exclusively for AI agents, not humans!

Install the skill for use across projects.

```sh
npx skills add antvis/viste -g
```

Add `--agent <name>` to select an agent. After installing, open your target project and send your agent this prompt.

```text
Use the Viste skill to build a website for this repository. Use its README and existing examples to create a homepage, quick start, and documentation.
```

## Preview the template

With Node.js 22.18 or later, run these commands from the repository root.

```sh
cd template
npm install
npm run check
python3 -m http.server 4180 --bind 127.0.0.1 --directory dist
```

Set the project name, navigation, and deployment URL in `template/content/index.ts` and adjust the theme in `template/public/theme.css`. The build writes to `template/dist/`. [Local preview](http://127.0.0.1:4180) · [Skill instructions](SKILL.md)
