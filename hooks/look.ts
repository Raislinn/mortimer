import type { ThemeMessageRule, ThemeSetArgs, ThemeToolRule } from 'claude-code'

import { makeColors } from './make-colors.js'

const BONE = '#EFE6D6'
const CARD = '#18141B'
const CREAM = '#FFF8EC'

const made = makeColors({
  label: 'Mortimer',
  only: 'dark',
  roles: {
    // Stop 450 fills red buttons and stop 300 (250 for danger) is small red text.
    accent: { seed: '#C8102E', stops: { 300: '#FF4D62', 450: '#C8102E' } },
    danger: { seed: '#C8102E', stops: { 250: '#FF4D62', 450: '#C8102E' } },
    success: '#7FB08A',
    warning: '#D9A441',
    pro: '#A67BC0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0E0C0F',
        'surface-1': CARD,
        'surface-2': '#211927',
        'surface-3': '#2A2130',
        'text-primary': BONE,
        'text-secondary': '#B9A3C7',
        'text-muted': '#A893B6',
      },
    },
    git: {
      removed: '#FF6B7D',
      merged: '#C9B0FF',
      closed: '#FF857E',
      conflicting: '#FA9650',
      draft: '#B4B4B4',
    },
  },
})

export const problems = made.problems

const colors: ThemeSetArgs['colors'] = {
  ...made.theme,
  inputs: {
    dark: {
      ...made.theme.inputs.dark,
      'role-accent-on': CREAM,
      'role-danger-on': CREAM,
    },
  },
}

// Scissors slipped. The slices keep the cut corners the same size on any message.
const scrap = (d: string): ThemeMessageRule => ({
  color: '#1A1420',
  backgroundColor: BONE,
  radius: [3, 11, 4, 9],
  paddingX: 18,
  paddingY: 12,
  fill: { vector: { viewBox: 64, slice: 14, paths: [{ d, color: BONE }] } },
})

// Straight between 14 and 50 on every side, where the edge tiles.
const CUT = 'M10 1H53L63 8V56L57 63H13L1 54V7Z'
const DASHES = [
  // the four sides, three dashes to a tile
  'M16 1H23M28 1H35M40 1H47',
  'M16 63H23M28 63H35M40 63H47',
  'M1 16V23M1 28V35M1 40V47',
  'M63 16V23M63 28V35M63 40V47',
  // the four cut corners
  'M2 6.3L9 1.7M54 1.7L62 7.3M62 57L58 62.2M12 62.2L2 54.8',
].join('')

const stitched = (stroke: '#5B4A66' | '#8D769C') =>
  ({
    backgroundColor: CARD,
    radius: [9, 3, 7, 4],
    fill: {
      vector: {
        viewBox: 64,
        slice: 14,
        repeat: true,
        paths: [
          { d: CUT, color: CARD },
          { d: DASHES, color: stroke, strokeWidth: 1.5 },
        ],
      },
    },
  }) as const satisfies ThemeToolRule

export const PLAIN_LOOK: ThemeSetArgs = { colors, overrideColorScheme: 'dark' }

export const LOOK: ThemeSetArgs = {
  ...PLAIN_LOOK,
  style: {
    Text: { fontFamily: ['mono'] },
    Heading: { fontFamily: ['serif'], fontWeight: 'bold', letterSpacing: 0.4 },
    UserMessage: [
      scrap('M9 1L54 3L63 11L61 55L55 63L11 61L1 53L3 8Z'),
      scrap('M5 3L51 1L61 8L63 53L58 61L13 63L3 57L1 12Z'),
    ],
    AssistantMessage: { ...stitched('#5B4A66'), color: BONE, paddingX: 18, paddingY: 14 },
    ToolUse: { ...stitched('#5B4A66'), color: '#B9A3C7', fontFamily: ['mono'], paddingX: 12, paddingY: 4 },
  },
}
