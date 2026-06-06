import Navbar     from '@/components/Navbar'
import Hero       from '@/components/Hero'
import StatsStrip from '@/components/StatsStrip'
import Servicios  from '@/components/Servicios'
import Proceso    from '@/components/Proceso'
import Proyectos  from '@/components/Proyectos'
import FAQs       from '@/components/FAQs'
import Contacto   from '@/components/Contacto'
import CTASection from '@/components/CTASection'
import Footer     from '@/components/Footer'

export default function Page() {
  return (
    <>
      <Navbar />
      <Hero />
      <StatsStrip />
      <Servicios />
      <Proceso />
      <Proyectos />
      <FAQs />
      <Contacto />
      <CTASection />
      <Footer />
    </>
  )
}
