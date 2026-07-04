import React from 'react'
import Hero from './Hero'
import WhyChooseSolar from './WhyChoose'
import AboutUs from './AboutUs'
import OurServices from './OurServices'
import HowItWorks from './HowItWorks'
import ContactUS from './ContactUS'
import Testimonials from './Testimonials'
import FAQ from './FAQ'
import Map from './Map'
import DirectorMessage from './DirectorMessage'

function Home() {
  return (
    <>
       <Hero />
      <WhyChooseSolar />
      <AboutUs />
      <OurServices />
      <DirectorMessage/>
      <HowItWorks />
      <Map/>
      <Testimonials />
      <FAQ />
    </>
  )
}

export default Home
