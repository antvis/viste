## Site

| Field | Purpose |
| --- | --- |
| `name` | Project name |
| `siteUrl` | Optional public deployment URL |
| `logo` | Optional local brand artwork |
| `locales` | One or more locale configurations |

## Locale

The primary locale has an empty `prefix`. Other locales use their own prefixes. Translated articles share an `id` so that the build can pair their language URLs.

~~~ts
const locale = { lang: "en", prefix: "en", label: "English" };
~~~

## Home

The hero uses `headline`, `description`, and `actions`. Add `facts`, `features`, `quickstart`, and `ecosystem` as needed.

## Article

Define an article with `id`, `path`, `title`, `description`, and the Markdown `source`. Examples can also include a category `group` and preview `image`.

See the [quick start](../documentation/quickstart/) and [example gallery](../examples/).
