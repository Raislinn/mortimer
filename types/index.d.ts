export type Mood = 'idle' | 'working' | 'done' | 'error'

/** `stamp` goes up with every change, so a late timer can tell it is stale. */
export type Now = { mood: Mood; isTurnRunning: boolean; stamp: number }

declare module 'claude-code' {
  interface PluginState {
    mortimer: { now: Shaped<Now>; isStill: Shaped<boolean> }
  }
}
