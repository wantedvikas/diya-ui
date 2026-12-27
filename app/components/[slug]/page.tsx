import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code } from "@/site/code"
import { demos, home, items } from "@/site/generated"
import { PackageManager } from "@/site/package-manager"
import { Preview } from "@/site/preview"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => items.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = items.find((i) => i.slug === slug)
  return { title: `${item?.title} for React`, description: item?.description }
}

const h2 = "text-lg font-semibold scroll-mt-24"

export default async function Page({ params }: Props) {
  const { slug } = await params
  const at = items.findIndex((i) => i.slug === slug)
  if (at < 0) notFound()
  const item = items[at]
  const [main, ...more] = demos.filter((d) => d.slug === slug)
  const example = (d: (typeof demos)[number]) => (
    <Preview code={<Code code={d.source} title={`${d.id}.tsx`} />}>
      <d.Demo />
    </Preview>
  )

  return (
    <article className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-14">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
        <header className="grid gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">{item.title}</h1>
          <p className="text-muted-foreground">{item.description}</p>
        </header>
        {example(main)}
      </div>

      <section className="grid grid-cols-[minmax(0,1fr)] gap-5">
        <h2 id="installation" className={h2}>Installation</h2>
        <Tabs defaultValue="cli" className="gap-6">
          <TabsList variant="line">
            <TabsTrigger value="cli">Command</TabsTrigger>
            <TabsTrigger value="manual">Manual</TabsTrigger>
          </TabsList>
          <TabsContent value="cli" className="grid grid-cols-[minmax(0,1fr)] gap-4">
            <PackageManager exec={`shadcn@latest add ${home}/r/${slug}.json`} />
            <p className="text-muted-foreground">
              Adds the file to your project, with the theme and anything else it needs. New to shadcn/ui?{" "}
              <Link href="/docs/" className="underline underline-offset-4">Set up your project first</Link>.
            </p>
          </TabsContent>
          <TabsContent value="manual" className="grid grid-cols-[minmax(0,1fr)] gap-6">
            <p>
              <b>1.</b> Add the <Link href="/docs/#theme" className="underline underline-offset-4">theme and the cn helper</Link> to your project, once.
            </p>
            {item.npm.length > 0 && (
              <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
                <p><b>2.</b> Install the packages it uses.</p>
                <PackageManager add={item.npm.join(" ")} />
              </div>
            )}
            {item.local.length > 0 && (
              <p>
                <b>{item.npm.length > 0 ? 3 : 2}.</b> Add the components it is built from:{" "}
                {item.local.map((name, i) => {
                  const page = items.find((o) => o.slug === name)
                  return (
                    <span key={name}>
                      {i > 0 && ", "}
                      <Link href={page ? `/components/${name}/` : `/r/${name}.json`} className="underline underline-offset-4">{page?.title ?? name}</Link>
                    </span>
                  )
                })}
                .
              </p>
            )}
            <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
              <p><b>{2 + Number(item.npm.length > 0) + Number(item.local.length > 0)}.</b> Copy this file.</p>
              <Code code={item.source} title={`components/ui/${slug}.tsx`} />
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {more.length > 0 && (
        <section className="grid grid-cols-[minmax(0,1fr)] gap-8">
          <h2 className={h2}>Examples</h2>
          {more.map((d) => (
            <div key={d.id} className="grid grid-cols-[minmax(0,1fr)] gap-3">
              <h3 className="font-semibold first-letter:uppercase">{d.name}</h3>
              {example(d)}
            </div>
          ))}
        </section>
      )}

      <section className="grid grid-cols-[minmax(0,1fr)] gap-5">
        <h2 className={h2}>Props</h2>
        {item.props.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Prop</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Default</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {item.props.map(([name, type, fallback, what]) => (
                <TableRow key={name}>
                  <TableCell className="align-top whitespace-normal">
                    <code className="font-mono text-[13px] font-medium">{name}</code>
                    <p className="mt-1 min-w-40 text-muted-foreground">{what}</p>
                  </TableCell>
                  <TableCell className="max-w-64 align-top font-mono text-xs leading-relaxed whitespace-normal text-muted-foreground">{type}</TableCell>
                  <TableCell className="align-top font-mono text-xs leading-relaxed whitespace-normal">{fallback}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="text-muted-foreground">No props of its own. Anything you pass goes to the element or Radix part underneath.</p>
        )}
      </section>

      <nav aria-label="More components" className="flex justify-between gap-4 border-t pt-8">
        {at > 0 ? (
          <Button asChild variant="ghost"><Link href={`/components/${items[at - 1].slug}/`}><ArrowLeft /> {items[at - 1].title}</Link></Button>
        ) : <span />}
        {at < items.length - 1 && (
          <Button asChild variant="ghost"><Link href={`/components/${items[at + 1].slug}/`}>{items[at + 1].title} <ArrowRight /></Link></Button>
        )}
      </nav>
    </article>
  )
}
