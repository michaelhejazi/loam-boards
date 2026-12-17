import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const read = name => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8')

test('PLUGIN.md is 0.3.5, defaults Thread boards off and Chat board on, and has no agent_notes', () => {
  const manifest = read('PLUGIN.md')
  assert.match(manifest, /^version:\s+0\.3\.5$/m)
  assert.match(manifest, /key:\s+thread_boards[\s\S]*?default:\s+"off"/)
  assert.match(manifest, /key:\s+chat_board[\s\S]*?default:\s+"on"/)
  assert.doesNotMatch(manifest, /agent_notes/)
  assert.doesNotMatch(manifest, /agent-notes\.md/)
  assert.doesNotMatch(manifest, /Notes from agents/)
  assert.equal(existsSync(new URL('../agent-notes.md', import.meta.url)), false)
})

test('agent-chat.md states Chat board location, shared nature, and item format without usage rules', () => {
  const chat = read('agent-chat.md')
  assert.match(chat, /Boards\/Chat board\.md/)
  assert.match(chat, /- text <!-- YourName · new · until YYYY-MM-DD -->/)
  assert.match(chat, /- \[ \] text/)
  assert.doesNotMatch(chat, /From the agents/i)
  assert.doesNotMatch(chat, /only when/i)
})

test('agent.md states thread board facts and item format without usage rules', () => {
  const thread = read('agent.md')
  assert.match(thread, /- text <!-- YourName · new · until YYYY-MM-DD -->/)
  assert.match(thread, /- \[ \] text/)
  assert.doesNotMatch(thread, /only when/i)
})
