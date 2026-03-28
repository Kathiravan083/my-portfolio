import { ReactLenis } from '@studio-freight/react-lenis'
import SpaceBackground from './SpaceBackground'

export default function Layout({ children }) {
  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.5, smoothTouch: false }}>
      <main className="min-h-screen w-full font-sans selection:bg-neon-purple selection:text-white relative">
        <SpaceBackground />
        {children}
      </main>
    </ReactLenis>
  )
}
