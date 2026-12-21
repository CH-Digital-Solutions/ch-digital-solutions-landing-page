import React from 'react'
import Navbar from '../components/home/Navbar'
import Hero from '../components/home/Hero'
import Clients from '../components/home/Clients'
import Capabilities from '../components/home/Capabilities'
import Products from '../components/home/Products'
import Services from '../components/home/Services'
import Work from '../components/home/Work'
import Contact from '../components/home/Contact'
import Footer from '../components/home/Footer'
import SEO from '../components/SEO'
import GoogleReviews from '../components/GoogleReviews'
import QuickAnswers from '../components/home/QuickAnswers'

function Home() {
  return (
    <>
      <SEO
        title="CH Digital Solutions | Software, ERP & App Development in Mumbai"
        description="Mumbai software company building custom ERPs, business websites, mobile apps and WhatsApp automation. See our case studies, then call or WhatsApp us for a quote."
        canonicalPath="/"
      />
      <div className='bg-[var(--bg-primary)]'>
        <Navbar />
        <Hero />
        <Clients />
        <Capabilities />
        <div id='work' className='scroll-mt-16'><Work /></div>
        <div id='products' className='scroll-mt-16'><Products /></div>
        <div id='services' className='scroll-mt-16'><Services /></div>
        <div id='faq' className='scroll-mt-16'><QuickAnswers /></div>
        <div className='mx-auto w-full max-w-[1192px] px-5 py-16 md:py-20'>
          <GoogleReviews ids={['saif', 'meet', 'nikunj']} className='' />
        </div>
        <div id='contact' className='scroll-mt-16'><Contact /></div>
        <Footer />
      </div>
    </>
  )
}

export default Home
