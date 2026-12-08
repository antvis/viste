## Configure the project

Copy the template directory. Update the name, description, navigation, and examples in `content/index.ts`. Store local assets in `public/` and see the [configuration API](../../api/) for available fields.

## Build the site

Run these commands in the template directory. The build writes its output to `dist/`.

~~~sh
npm install
npm run build
~~~

## Preview the pages

Serve the build locally. Start at the home page and check the docs, API, examples, and changelog.

~~~sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
~~~

Run `npm run check` to check TypeScript, build the site, and detect missing internal links.
