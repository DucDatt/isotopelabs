---
title: Adding content to the IsotopeLabs website
summary: How to add a member profile, publication, post, announcement or honor with a single Markdown file.
date: 2026-12-31
tags: [Guide]
---

All content on this website is Markdown in our [GitHub repo](https://github.com/akademy-dev/isotopelabs). You don't need to install anything: you can edit right on GitHub.

## Where things live

| Folder | Content |
| --- | --- |
| `content/members` | Member profiles |
| `content/publications` | Published research |
| `content/posts` | Posts |
| `content/announcements` | Announcements |
| `content/honors` | Honors |
| `content/areas` | Research areas on the home page |

## Adding an entry

1. Open the matching folder and copy the contents of `_template.md`.
2. Create a new file. Use lowercase words joined by hyphens: the file name becomes the page address.
3. Fill in the fields between the two `---` lines, then write the text below them.
4. Open a pull request. GitHub runs a test build and reports any field that is filled in incorrectly.

Once the pull request is merged into `main`, the website pulls the change and updates within minutes.

## Mentioning a member

In `authors` and `recipients`, write `@` followed by the profile's file name to create a link. For authors outside the lab, write the full name:

```yaml
authors: ['@member-file-name', 'External Author']
```
