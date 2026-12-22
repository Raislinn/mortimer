import { expect, mock, test } from 'claude-code/testing'
import type { On } from 'claude-code'

import { problems } from './look'

const PANE = {
  plugin: 'mortimer',
  component: 'Pane',
  requestId: 'mortimer',
  props: { title: 'Mortimer', isFocused: false, bodyColumns: 38, placement: 'dock', scroll: { offset: 0, bodyRows: 40 }, view: {} },
} as const

const engine = (on: On) => {
  on('command.register', () => ({ value: { command: 'mortimer' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('theme.set', () => ({ value: { isDrawn: true, requestId: 'theme' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('turn.complete', (_, e) => ({ text: e.answer }))
  on('ui.message', () => ({}))
}

test('the app will paint the palette', async () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
})

const END = { answer: 'ok', durationMs: 1, isAborted: false, turnId: 't' } as const

test('his mood follows the session on every surface', async ($, on) => {
  const clock = mock.clock(on)
  engine(on)
  let isBroken = false
  on('tool.call', () => (isBroken ? { deny: 'no' } : { result: {} }))

  for (const surface of ['desktop', 'mobile', 'vscode', 'terminal'] as const) {
    isBroken = false
    await $.session.start({ cwd: '/', surface, isInteractive: true })
    const ui = await $.ui.mount({ ...PANE, surface })
    const shows = async (words: string) => expect(JSON.stringify(await ui.drawn())).toContain(words)

    await shows('Oh. You’re back.')
    await $.turn.start({ text: 'hi', turnId: 't' })
    await shows('The void says to check line 42.')
    await $.tool.call({ tool: 'Bash', command: 'ls' })
    await shows('Consulting the void…')
    isBroken = true
    await $.tool.call({ tool: 'Bash', command: 'ls' })
    await shows('I didn’t touch it. It was like that.')
    await clock.advance(5_000)
    await shows('Consulting the void…')
    await $.turn.complete({ ...END, reason: 'answer' })
    await shows('This is my thrilled face.')
    await clock.advance(30_000)
    await shows('Brooding…')
    await $.turn.start({ text: 'hi', turnId: 't' })
    await $.turn.complete({ ...END, reason: 'error' })
    await shows('Something died. Investigating…')
    await ui.unmount()
  }
})

test('he holds still when the app asks for less motion', async ($, on) => {
  engine(on)
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const isSwaying = async () => JSON.stringify(await ui.drawn()).includes('infinite')

  expect(await isSwaying()).toBe(true)
  await ui.setMotionReduced(true)
  expect(await isSwaying()).toBe(false)
  await ui.setMotionReduced(false)
  expect(await isSwaying()).toBe(true)
  await ui.unmount()
})
