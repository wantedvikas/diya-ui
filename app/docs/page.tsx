import type { Metadata } from "next"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Code } from "@/site/code"
import { home } from "@/site/generated"
import { count } from "@/site/nav"
import { PackageManager } from "@/site/package-manager"

export const metadata: Metadata = { title: "Install", description: "Add Diya UI to a Next.js, Vite or any other React project with Tailwind CSS v4." }

const file = (path: string) => readFileSync(join(process.cwd(), path), "utf8")
const link = "underline underline-offset-4"

const registries = `{
  "registries": {
    "@diya": "${home}/r/{name}.json"
  }
}`
const usage = `import { Button } from "@/components/ui/button"

export default function Page() {
  return <Button variant="primary">Save</Button>
}`
const light = `/* Light from the top right, a little deeper than normal. */
:root {
  --lx: 0.6;
  --ly: -0.8;
  --depth: 1.3;
}`
const dark = `<html class="dark">`

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <h2 id={id} className="scroll-mt-24 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export default function Page() {
  return (
    <main id="main" className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-14 px-4 py-12 sm:px-6">
      <header className="grid gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Install</h1>
        <p className="text-lg text-muted-foreground">
          Works in any React project with Tailwind CSS v4. The files land in your project, so there is no package to keep up to date.
        </p>
      </header>

      <Section id="setup" title="1. Set up shadcn/ui">
        <p>Skip this if your project already has a <code className="font-mono text-sm">components.json</code> file.</p>
        <PackageManager exec="shadcn@latest init" />
      </Section>

      <Section id="add" title="2. Add a component">
        <p>The first one you add also brings the theme: the colours for light and dark, and the shadows. It replaces the colours shadcn/ui put in your CSS file.</p>
        <PackageManager exec={`shadcn@latest add ${home}/r/button.json`} />
        <p>Or add all {count} at once. If you already have files with the same names, it asks before it replaces them.</p>
        <PackageManager exec={`shadcn@latest add ${home}/r/all.json`} />
      </Section>

      <Section id="use" title="3. Use it">
        <Code code={usage} />
      </Section>

      <Section id="short" title="Shorter commands">
        <p>Add this to <code className="font-mono text-sm">components.json</code>, then every component is one short name away.</p>
        <Code code={registries} lang="json" title="components.json" />
        <PackageManager exec="shadcn@latest add @diya/knob" />
      </Section>

      <Section id="dark" title="Dark mode">
        <p>There are two modes. Put the <code className="font-mono text-sm">dark</code> class on any element and everything inside it is in dark mode.</p>
        <Code code={dark} lang="html" />
      </Section>

      <Section id="light" title="Move the light">
        <p>
          All shadows follow three numbers. <code className="font-mono text-sm">--lx</code> and <code className="font-mono text-sm">--ly</code> point at the light, and <code className="font-mono text-sm">--depth</code> makes everything flatter or deeper. Set them on the page, or on one element to change only that part.
        </p>
        <Code code={light} lang="css" />
      </Section>

      <Section id="surfaces" title="Make your own surfaces">
        <p>
          Four Tailwind classes make every surface here. The number is the height in px.
        </p>
        <div className="grid grid-cols-2 gap-6 rounded-2xl bg-panel p-8 text-center font-mono text-[13px] sm:grid-cols-4">
          <span className="rounded-lg bg-card py-5 raised-4">raised-4</span>
          <span className="rounded-lg bg-card py-5 pressed-2">pressed-2</span>
          <span className="rounded-lg bg-well py-5 carved">carved</span>
          <span className="rounded-lg bg-popover py-5 floating">floating</span>
        </div>
      </Section>

      <Section id="theme" title="Without the CLI">
        <p>
          Install these two helpers, add the <code className="font-mono text-sm">cn</code> function and the theme, then copy any file from its{" "}
          <Link href="/components/" className={link}>component page</Link>.
        </p>
        <PackageManager add="clsx tailwind-merge" />
        <Code code={file("lib/utils.ts")} lang="ts" title="lib/utils.ts" />
        <p>Save the theme next to your main CSS file and import it after Tailwind: <code className="font-mono text-sm">@import &quot;./theme.css&quot;;</code></p>
        <Code code={file("app/theme.css")} lang="css" title="theme.css" />
      </Section>
    </main>
  )
}
