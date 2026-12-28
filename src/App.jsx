import './App.css'
import { useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import MobileActionBar from './components/MobileActionBar'

// Lazy-loaded routes - each page loads only when visited
const Projects = lazy(() => import('./pages/Projects'))
const About = lazy(() => import('./pages/About'))
const IndustryWebsite = lazy(() => import('./pages/IndustryWebsite'))
const LocalOffice = lazy(() => import('./pages/LocalOffice'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const WebsiteDevelopmentMumbai = lazy(() => import('./pages/WebsiteDevelopmentMumbai'))
const CustomSoftwareDevelopmentMumbai = lazy(() => import('./pages/CustomSoftwareDevelopmentMumbai'))
const MobileAppDevelopmentMumbai = lazy(() => import('./pages/MobileAppDevelopmentMumbai'))
const EcommerceWebsiteDevelopmentMumbai = lazy(() => import('./pages/EcommerceWebsiteDevelopmentMumbai'))
const ERPSoftwareDevelopmentMumbai = lazy(() => import('./pages/ERPSoftwareDevelopmentMumbai'))
const ManufacturerSoftwareMumbai = lazy(() => import('./pages/ManufacturerSoftwareMumbai'))
const WhatsAppService = lazy(() => import('./pages/WhatsAppService'))
const AICallingService = lazy(() => import('./pages/AICallingService'))
const WebsiteDevelopmentCostMumbai = lazy(() => import('./pages/blog/WebsiteDevelopmentCostMumbai'))
const HowToBuildEcommerceWebsite = lazy(() => import('./pages/blog/HowToBuildEcommerceWebsite'))
const Terms = lazy(() => import('./pages/Terms'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const ComingSoon = lazy(() => import('./pages/ComingSoon'))
const CostOfCustomSoftwareDevelopmentIndia = lazy(() => import('./pages/blog/CostOfCustomSoftwareDevelopmentIndia'))
const ReactVsWordpressForStartups = lazy(() => import('./pages/blog/ReactVsWordpressForStartups'))
const DynamicBlog = lazy(() => import('./pages/DynamicBlog'))
const BlogIndex = lazy(() => import('./pages/BlogIndex'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    const id = hash.slice(1)
    let attempts = 0
    let rafId = 0

    const scrollToHash = () => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      if (attempts < 20) {
        attempts += 1
        rafId = requestAnimationFrame(scrollToHash)
      }
    }

    scrollToHash()
    return () => cancelAnimationFrame(rafId)
  }, [pathname, hash])

  // Smoothly scroll even if the user clicks a /#section link matching the current URL hash
  useEffect(() => {
    const handleSameHashClick = (e) => {
      const link = e.target.closest('a[href]')
      if (!link) return
      const href = link.getAttribute('href')
      if (!href || !href.includes('#')) return
      const [linkPath, linkHash] = href.split('#')
      const targetPath = linkPath || window.location.pathname
      if (
        targetPath === window.location.pathname &&
        `#${linkHash}` === window.location.hash
      ) {
        const el = document.getElementById(linkHash)
        if (el) {
          e.preventDefault()
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }
    }

    document.addEventListener('click', handleSameHashClick)
    return () => document.removeEventListener('click', handleSameHashClick)
  }, [])

  return null
}

// Minimal loading state - invisible to avoid layout shift
function PageLoader() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)]" />
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <MobileActionBar />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/software-company-agripada-byculla" element={<LocalOffice />} />
          <Route path="/website-for-coaching-classes" element={<IndustryWebsite slug="website-for-coaching-classes" />} />
          <Route path="/school-website-development" element={<IndustryWebsite slug="school-website-development" />} />
          <Route path="/inventory-billing-software-development" element={<IndustryWebsite slug="inventory-billing-software-development" />} />
          <Route path="/job-work-management-software" element={<IndustryWebsite slug="job-work-management-software" />} />
          <Route path="/salon-booking-website-development" element={<IndustryWebsite slug="salon-booking-website-development" />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/project/:slug" element={<ProjectDetail />} />
          <Route path="/blog/:slug" element={<DynamicBlog />} />
          <Route
            path="/website-development-company-mumbai"
            element={<WebsiteDevelopmentMumbai />
            }
          />
          <Route
            path="/custom-software-development-mumbai"
            element={<CustomSoftwareDevelopmentMumbai />}
          />
          <Route
            path="/mobile-app-development-mumbai"
            element={<MobileAppDevelopmentMumbai />}
          />
          <Route path="/ecommerce-website-development-mumbai" element={<EcommerceWebsiteDevelopmentMumbai />} />
          <Route path="/erp-software-development-mumbai" element={<ERPSoftwareDevelopmentMumbai />} />
          <Route path="/erp-software-for-manufacturers-mumbai" element={<ManufacturerSoftwareMumbai />} />
          <Route path="/whatsapp-automation" element={<WhatsAppService />} />
          <Route path="/ai-calling-agent" element={<AICallingService />} />
          <Route
            path="/website-development-cost-mumbai"
            element={<WebsiteDevelopmentCostMumbai />}
          />
          <Route path="/how-to-build-ecommerce-website" element={<HowToBuildEcommerceWebsite />} />

          <Route path="/erp-software-for-small-business" element={<Navigate to="/blog/why-startups-need-custom-erp-software" replace />} />
          <Route path="/cost-of-custom-software-development-india" element={<CostOfCustomSoftwareDevelopmentIndia />} />
          <Route path="/react-vs-wordpress-for-startups" element={<ReactVsWordpressForStartups />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/coming-soon" element={<ComingSoon />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App