import { codeToHtml } from "shiki"

import { CodeBlock } from "@/components/ui/code-block"

export async function Code({ code, lang = "tsx", title, className }: { code: string; lang?: string; title?: string; className?: string }) {
  const html = await codeToHtml(code.trimEnd(), {
    lang,
    themes: { light: "vitesse-light", dark: "vitesse-dark" },
    defaultColor: false,
    transformers: [{ pre: (node) => { node.properties.tabindex = undefined } }],
  })
  return (
    <CodeBlock code={code} title={title} className={className}>
      <div className="shiki-host min-w-0 flex-1" dangerouslySetInnerHTML={{ __html: html }} />
    </CodeBlock>
  )
}
