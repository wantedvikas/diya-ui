import { components } from "@/registry/meta.mjs"

export const groups = [...new Set(components.map((c) => c.group))].map((name) => ({
  name,
  items: components.filter((c) => c.group === name).map(({ slug, title }) => ({ slug, title })),
}))
export const count = components.length
export const repo = "https://github.com/wantedvikas/diya-ui"
