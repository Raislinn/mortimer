import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Mood, Now } from '../types'
import { portrait, SAYS, speech, STATUS, TAGLINE, textBat } from './art'
import { LOOK, PLAIN_LOOK, problems } from './look'

const PANE = 'mortimer'
const OPEN = { id: PANE, title: 'Mortimer', backgroundColor: '#211927', columns: 38 } as const

/** How long an error's face holds while the turn carries on, and Done's before he broods again. */
const ERROR_MS = 5_000
const DONE_MS = 30_000

const IDLE: Now = { mood: 'idle', isTurnRunning: false, stamp: 0 }
const now = atom({ plugin: 'mortimer', key: 'now' } as const, IDLE, { shape: 'now-1' })
const isStill = atom({ plugin: 'mortimer', key: 'isStill' } as const, false, { shape: 'still-1' })

const become = async ($: EngineInterface, mood: Mood, isTurnRunning: boolean) => {
  await update($, now, was => ({ mood, isTurnRunning, stamp: was.stamp + 1 }))

  return (await read($, now)).stamp
}

/** Moves on to `mood` later, unless something else has happened by then. */
const later = ($: EngineInterface, ms: number, stamp: number, mood: Mood) => {
  $.clock.after(ms, () => {
    void update($, now, was => (was.stamp === stamp ? { ...was, mood, stamp: stamp + 1 } : was))
  })
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await become($, 'idle', false)
    await $.command.register({ name: 'mortimer', description: 'Open Mortimer’s side panel' })

    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.log(unpainted)

    try {
      await $.theme.set(LOOK)
    } catch (error) {
      // An older app takes the colors but not the message shapes.
      $.ui.log(String(error))
      await $.theme.set(PLAIN_LOOK)
    }
    void $.ui.open(OPEN)

    return next(e)
  })

  on('command.run', { command: 'mortimer' }, async $ => {
    await $.ui.open(OPEN)

    return { text: 'Mortimer is awake. He is not pleased.' }
  })

  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) await become($, 'working', true)

    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    const ran = await next(e)

    if (ran.deny !== undefined || ran.isError === true) {
      const { isTurnRunning } = await read($, now)
      if (isTurnRunning) later($, ERROR_MS, await become($, 'error', true), 'working')
    }

    return ran
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined) {
      if (e.reason === 'answer') later($, DONE_MS, await become($, 'done', false), 'idle')
      else await become($, e.reason === 'aborted' ? 'idle' : 'error', false)
    }

    return next(e)
  })

  on('ui.message', { element: 'motion' }, async ($, e, next) => {
    const data = e.data as { isMotionReduced?: unknown } | null
    if (typeof data?.isMotionReduced === 'boolean') {
      const isReduced = data.isMotionReduced
      await update($, isStill, () => isReduced)
    }

    return next(e)
  })

  // The app's own "working" line speaks Mortimer too.
  on('ui.render', { component: 'Spinner' }, async ($, e, next) => {
    const { mood } = await read($, now)
    const message = mood === 'error' ? STATUS.error : STATUS.working

    return next({ ...e, props: { ...e.props, message, suffix: '' } })
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { mood } = await read($, now)

    if (e.surface === 'terminal') {
      const { Box, Text } = $.ui.resolve(e)

      return (
        <Box flexDirection="column" gap={1}>
          <Box flexDirection="column">
            <Text bold color="#EFE6D6">Mortimer</Text>
            <Text color="#B9A3C7">{TAGLINE}</Text>
          </Box>
          <Box flexDirection="column">
            {textBat(mood).map(line => (
              <Text color="#EFE6D6" wrap="clip">{line}</Text>
            ))}
          </Box>
          <Text color="#FF4D62">{STATUS[mood]}</Text>
          <Box borderStyle="dashed" borderColor="#8D769C" paddingX={1}>
            <Text color="#EFE6D6">{SAYS[mood]}</Text>
          </Box>
        </Box>
      )
    }

    const still = await read($, isStill)
    const { Box, Svg } = $.ui.resolve(e)
    const art = (
      <Svg source={portrait(mood, still)} alt={`Mortimer, a small grumpy bat. ${TAGLINE}`} isInteractive />
    )
    const words = <Svg source={speech(mood)} alt={`${STATUS[mood]} Mortimer says: ${SAYS[mood]}`} />

    if (e.surface !== 'desktop') {
      return <Box flexDirection="column" alignItems="center" gap={1}>{art}{words}</Box>
    }
    const { Client } = $.ui.resolve(e)

    return (
      <Box flexDirection="column" alignItems="center" gap={1}>
        {art}
        {words}
        <Client key="motion" module="./motion.tsx" props={null} />
      </Box>
    )
  })
}
