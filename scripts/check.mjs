// Opens every page in headless Chrome in both modes and at phone width. Fails on console errors,
// broken images and sideways scrolling. Pictures go to the folder in SHOTS, if set.
// Analytics only exist on Vercel, so that one missing file does not count.
// Usage: node scripts/check.mjs [base url]
import { spawn } from "node:child_process"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { components } from "../registry/meta.mjs"

const base = process.argv[2] ?? "http://localhost:8825"
const only = process.env.ONLY?.split(",")
const shots = process.env.SHOTS
if (shots) mkdirSync(shots, { recursive: true })
const paths = ["/", "/docs/", "/components/", ...components.map((c) => `/components/${c.slug}/`)].filter((p) => !only || only.includes(p.split("/").at(-2) || "home"))
const jobs = paths.flatMap((path) => [["light", 1200], ["dark", 1200], ["light", 375]].map(([mode, width]) => ({ path, mode, width })))

const profile = mkdtempSync(join(tmpdir(), "diya-"))
const chrome = spawn(process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "about:blank"])
const endpoint = await new Promise((ok) => {
  let text = ""
  chrome.stderr.on("data", (d) => { text += d; const m = text.match(/ws:\/\/\S+/); if (m) ok(m[0]) })
})
const http = endpoint.replace("ws://", "http://").split("/devtools")[0]
const problems = []

async function worker() {
  const target = await (await fetch(`${http}/json/new?about:blank`, { method: "PUT" })).json()
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((ok) => (ws.onopen = ok))
  let id = 0
  const waiting = new Map()
  let job, loaded
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data)
    if (m.id) return waiting.get(m.id)?.(m.result)
    if (m.method === "Page.loadEventFired") loaded?.()
    if (m.method === "Runtime.exceptionThrown") problems.push(`${job.path} ${job.mode} ${job.width}: ${m.params.exceptionDetails.exception?.description?.split("\n")[0]}`)
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") problems.push(`${job.path} ${job.mode} ${job.width}: ${m.params.args.map((a) => a.value ?? a.description).join(" ").slice(0, 400)}`)
    if (m.method === "Network.responseReceived" && m.params.response.status >= 400 && !m.params.response.url.includes("/_vercel/")) problems.push(`${job.path}: ${m.params.response.status} ${m.params.response.url}`)
  }
  const send = (method, params = {}) => new Promise((ok) => { waiting.set(++id, ok); ws.send(JSON.stringify({ id, method, params })) })
  await Promise.all(["Page.enable", "Runtime.enable", "Network.enable"].map((m) => send(m)))

  while ((job = jobs.shift())) {
    const { path, mode, width } = job
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 700 })
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: mode }] })
    const ready = new Promise((ok) => (loaded = ok))
    await send("Page.navigate", { url: base + path })
    await ready
    const { result } = await send("Runtime.evaluate", {
      awaitPromise: true, returnByValue: true,
      expression: `new Promise(r => setTimeout(() => {
        const wide = Math.max(document.documentElement.scrollWidth, innerWidth) - ${width}
        const out = [...document.querySelectorAll("main *")].filter(e => { const b = e.getBoundingClientRect(); return b.right > ${width} + 1 && b.width && !e.closest("[inert], .sr-only, .overflow-x-auto, .overflow-auto") }).slice(0, 2).map(e => e.className.toString().slice(0, 60))
        r({ wide, out, broken: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src), dark: document.documentElement.classList.contains("dark"), height: Math.min(6000, document.documentElement.scrollHeight) })
      }, 900))`,
    })
    const { wide, out, broken, dark, height } = result.value
    if (wide > 0) problems.push(`${path} ${width}: ${wide}px too wide ${out.join(" | ")}`)
    if (broken.length) problems.push(`${path}: broken images ${broken}`)
    if (dark !== (mode === "dark")) problems.push(`${path}: wrong mode`)
    if (shots) {
      const full = process.env.FULL
      const { data } = await send("Page.captureScreenshot", { format: "jpeg", quality: 80, captureBeyondViewport: Boolean(full), clip: full ? { x: 0, y: 0, width, height, scale: 1 } : undefined })
      writeFileSync(join(shots, `${path.split("/").filter(Boolean).at(-1) ?? "home"}-${mode}-${width}.jpg`), Buffer.from(data, "base64"))
    }
  }
}
await Promise.all(Array.from({ length: 5 }, worker))
chrome.kill()
await new Promise((ok) => chrome.on("exit", ok))
console.log(problems.length ? `${problems.length} problems\n${[...new Set(problems)].join("\n")}` : `${paths.length} pages, no problems`)
try {
  rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 })
} catch {} // Chrome can still be writing to it. It is in the temp folder, so the system clears it.
process.exit(problems.length ? 1 : 0)
