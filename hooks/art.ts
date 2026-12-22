import type { Mood } from '../types'
import { BATS } from './bats'

export const TAGLINE = 'Resident bat. Not a morning person.'

export const STATUS: Record<Mood, string> = {
  idle: 'Brooding…',
  working: 'Consulting the void…',
  done: 'It is done. Try to contain yourself.',
  error: 'Something died. Investigating…',
}

export const SAYS: Record<Mood, string> = {
  idle: 'Oh. You’re back.',
  working: 'The void says to check line 42.',
  done: 'It works. I’m thrilled. This is my thrilled face.',
  error: 'I didn’t touch it. It was like that.',
}

// An Svg can carry no font file, but it does use fonts installed on the computer.
const GOTHIC = "'Grenze Gotisch', Luminari, 'Old English Text MT', serif"
const COURIER = "'Courier Prime', 'Courier New', Courier, monospace"
const PANEL = '#211927'

const wrap = (text: string, room: number): string[] => {
  const lines = ['']

  for (const word of text.split(' ')) {
    const last = lines[lines.length - 1] ?? ''
    if (last !== '' && last.length + 1 + word.length > room) lines.push(word)
    else lines[lines.length - 1] = last === '' ? word : `${last} ${word}`
  }

  return lines
}

const rows = (lines: string[], x: number, y: number, step: number): string =>
  lines.map((line, i) => `<tspan x="${x}" y="${y + i * step}">${line}</tspan>`).join('')

/** His name, his line and his drawing. It sways unless `isStill` or the system asks for less motion. */
export const portrait = (mood: Mood, isStill: boolean): string => {
  const sway = isStill
    ? ''
    : `<style>.sway{transform-origin:140px 252px;animation:sway 3.2s ease-in-out infinite alternate}` +
      `@keyframes sway{from{transform:rotate(-2.2deg)}to{transform:rotate(2.2deg)}}` +
      `@media (prefers-reduced-motion:reduce){.sway{animation:none}}</style>`

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="320" viewBox="0 0 280 320">${sway}` +
    `<rect width="280" height="320" fill="${PANEL}"/>` +
    `<text x="140" y="50" text-anchor="middle" transform="rotate(-2.5 140 40)" font-family="${GOTHIC}" font-weight="700" font-size="46" fill="#EFE6D6">Mortimer</text>` +
    `<text x="140" y="80" text-anchor="middle" font-family="${COURIER}" font-size="12" fill="#B9A3C7">${TAGLINE}</text>` +
    // The drawing sits centred in the 280 by 320 box: this brings it under the text.
    `<g transform="translate(0 44)"><g class="sway">${BATS[mood]}</g></g></svg>`
  )
}

/** The status line, and what he says in a badly cut speech bubble. */
export const speech = (mood: Mood): string => {
  const status = wrap(STATUS[mood], 30)
  const says = wrap(SAYS[mood], 26)
  const top = 18 + status.length * 18
  const foot = top + 28 + says.length * 21
  const bubble =
    `M14 ${top + 14}L23 ${top + 6}L126 ${top + 8}L139 ${top - 6}L150 ${top + 7}L259 ${top + 5}` +
    `L268 ${top + 17}L265 ${foot - 9}L255 ${foot}L27 ${foot - 2}L12 ${foot - 12}Z`

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="${foot + 6}" viewBox="0 0 280 ${foot + 6}">` +
    `<text text-anchor="middle" font-family="${COURIER}" font-weight="700" font-size="14" fill="#FF4D62">${rows(status, 140, 16, 18)}</text>` +
    `<path d="${bubble}" fill="#18141B" stroke="#8D769C" stroke-width="1.5" stroke-dasharray="7 5" stroke-linejoin="round"/>` +
    `<text font-family="${COURIER}" font-size="15" fill="#EFE6D6">${rows(says, 28, top + 31, 21)}</text></svg>`
  )
}

// The terminal shows no Svg: the closest simple bat, ears, fang, pin and all.
const FACE: Record<Mood, [string, string]> = {
  idle: ['-_-', ' ^,'],
  working: ['<_<', ' -,'],
  done: ['O_O', '\\_/'],
  error: ['o_o', ' O '],
}

export const textBat = (mood: Mood): string[] => {
  const [eyes, mouth] = FACE[mood]

  return [
    '     /\\___/\\-o',
    ` /\\/( ${eyes} )\\/\\`,
    ` \\/\\( ${mouth} )/\\/`,
    '      "   "',
  ]
}
