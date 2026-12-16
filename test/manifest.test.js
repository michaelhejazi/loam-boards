import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { boardLines, boardSections } from '../page/items.js'

const read = name => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8')

test('PLUGIN.md declares agent_notes switch (default on) and gates agent-notes.md on it', () => {
  const manifest = read('PLUGIN.md')
  assert.match(manifest, /^version:\s+0\.3\.3$/m)
  assert.match(manifest, /-\s+key:\s+agent_notes\n\s+label:\s+Notes from agents\n[\s\S]*?choices:\s+\["on",\s+"off"\]\n\s+default:\s+"on"\n\s+control:\s+switch/)
  assert.match(manifest, /-\s+file:\s+agent-notes\.md\n\s+when:\n\s+setting:\s+agent_notes\n\s+in:\s+\["on"\]/)
})

test('agent-chat.md omits agent-note guidance so turning Notes from agents off tells agents nothing about it', () => {
  const chat = read('agent-chat.md')
  assert.doesNotMatch(chat, /From the agents/i)
  assert.doesNotMatch(chat, /leave the owner a note/i)
})

test('agent-notes.md describes urgency headings, missing file/heading creation, and sweeps-compatible item format', () => {
  const notes = read('agent-notes.md')
  assert.match(notes, /Boards\/Chat board\.md/)
  assert.match(notes, /## From the agents · urgent/)
  assert.match(notes, /## From the agents · important/)
  assert.match(notes, /## From the agents · other/)
  assert.match(notes, /# Chat board/)
  assert.match(notes, /until YYYY-MM-DD/)

  const sample = '# Chat board\n\n## From the agents · important\n- 2026-12-16 · Heads up on [[Notes/Plan|the plan]] <!-- Scout · new · until 2026-12-30 -->\n'
  const sections = boardSections(sample)
  const section = sections.find(s => s.name === 'From the agents · important')
  assert.ok(section)
  const item = boardLines(sample).find(l => l.item)
  assert.equal(item.date, '2026-12-16')
  assert.equal(item.text, 'Heads up on [[Notes/Plan|the plan]]')
  assert.equal(item.author, 'Scout')
  assert.equal(item.unseen, true)
  assert.equal(item.until, '2026-12-30')
  assert.equal(item.checked, null)
})
