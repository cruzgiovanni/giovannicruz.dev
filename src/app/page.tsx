import { Hero } from '@/components/lp/sections/hero'
import { PhoneHome } from '@/components/phone/phone-home'

export default function Home() {
  return (
    <>
      <PhoneHome />
      <main className="min-h-screen bg-background phone:hidden">
        <Hero />
      </main>
    </>
  )
}
