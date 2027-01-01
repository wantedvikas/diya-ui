// Checks the formulas of the spreadsheet: node scripts/formulas.test.mjs
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { stripTypeScriptTypes } from "node:module"

// Only the part before the component. It has no JSX, so Node can run it.
const source = readFileSync(new URL("../components/ui/spreadsheet.tsx", import.meta.url), "utf8")
const logic = source.slice(source.indexOf("const letter"), source.indexOf("export function Spreadsheet"))
const { evaluate } = await import(`data:text/javascript,${encodeURIComponent(stripTypeScriptTypes(logic))}`)

const cells = [["Item", "2", "10"], ["", "3", "4.5"], ["", "", ""]]
const run = (formula) => evaluate([...cells, [formula, "", ""]], 3, 0)
for (const [formula, want] of [
  ["12", 12], ["hello", "hello"], ["=1+2*3", 7], ["=(1+2)*3", 9], ["=10-2-3", 5], ["=8/4/2", 1], ["=-B1+5", 3], ["=2*-3", -6],
  ["=b1*C1", 20], ["=B3+1", 1], ["=SUM(A1:C2)", 19.5], ["=sum(C2:B1, 1)", 20.5], ["=AVERAGE(B1:B2)", 2.5], ["=MAX(B1:C2)-MIN(B1:C2)", 8], ["=COUNT(A1:C3)", 4],
]) assert.equal(run(formula), want, formula)
for (const formula of ["=A4", "=SUM(A1:A4)", "=1/0", "=A1+1", "=Z9", "=1+", "=(1", "=2 3", "=alert(1)", "=constructor(1)", "=AVERAGE(A1:A1)", "="])
  assert.throws(() => run(formula), undefined, formula)
console.log("formulas: fine")
