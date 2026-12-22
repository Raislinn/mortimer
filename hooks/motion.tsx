import type { ClientModule } from 'claude-code'

// Draws nothing. It passes on the app's own reduced-motion setting, which only
// a surface module can read.
const Motion: ClientModule<null, boolean> = (_props, surface) => {
  const { Box } = surface.elements

  if (surface.state !== surface.isMotionReduced) {
    surface.setState(surface.isMotionReduced)
    surface.post({ isMotionReduced: surface.isMotionReduced })
  }

  return <Box />
}

export default Motion
