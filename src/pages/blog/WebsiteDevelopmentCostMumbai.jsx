import { Link } from "react-router-dom";
import Navbar from "../../components/home/Navbar";
import Footer from "../../components/home/Footer";
import SEO from "../../components/SEO";
import BackLink from '../../components/BackLink'

// Single source of truth for CH Digital Solutions pricing. Other pages should
// link here instead of quoting their own ranges.
const UPDATED = "2026-12-21";

const PRICES = [
  {
    type: "Basic business website",
    price: "₹10,000 – ₹15,000",
    fits: "Shops, clinics, coaching classes, schools and service businesses that need a professional site with their services, photos, location and an enquiry button.",
  },
  {
    type: "E-commerce store (monthly plan)",
    price: "From ₹3,000 / month",
    fits: "Sellers who want to start selling online quickly without a large upfront cost.",
  },
  {
    type: "Custom e-commerce website",
    price: "From ₹30,000",
    fits: "Brands that need their own design, product catalogue, payments and order management.",
  },
  {
    type: "Custom software / web application",
    price: "₹40,000 – ₹60,000 (typical)",
    fits: "Dashboards, booking systems, internal tools and portals built around how your business works.",
  },
  {
    type: "ERP system",
    price: "Quoted on requirements",
    fits: "Inventory, billing, staff, fees or operations in one system. Priced after we map your modules.",
  },
  {
    type: "Mobile app",
    price: "Quoted on requirements",
    fits: "Android / iOS apps. Priced after we agree on screens, features and integrations.",
  },
];

const PROJECTS = [
  { name: "BloomTale", slug: "bloomtale", kind: "E-commerce website", weeks: "4 weeks" },
  { name: "Chhota School", slug: "chhota-school", kind: "Preschool & daycare website", weeks: "4 weeks" },
  { name: "Muntazar Classes", slug: "muntazar-classes", kind: "Coaching institute website", weeks: "4 weeks" },
  { name: "STMS", slug: "stms", kind: "Stock & trade management system", weeks: "6 weeks" },
  { name: "Zevika", slug: "zevika", kind: "Inventory & retail ERP", weeks: "6 weeks" },
  { name: "Dreamers Classes", slug: "dreamers-classes", kind: "Coaching management system", weeks: "6 weeks" },
  { name: "MindSeeds Tutorials", slug: "mindseeds-tutorials", kind: "Coaching automation system", weeks: "8 weeks" },
];

const FAQS = [
  {
    q: "How much does a basic website cost in Mumbai?",
    a: "At CH Digital Solutions a basic business website costs ₹10,000 – ₹15,000. The final price depends on the number of pages and whether you need extras such as a blog, booking form or WhatsApp integration.",
  },
  {
    q: "How much does an e-commerce website cost?",
    a: "You can start with an e-commerce store on a monthly plan from ₹3,000 per month, or get a custom e-commerce website from ₹30,000. A custom store costs more when you need your own design, many product variants, or integrations with shipping and accounting tools.",
  },
  {
    q: "Is website maintenance included in the price?",
    a: "No. Maintenance (updates, fixes, content changes and monitoring) is quoted separately based on what you need, so you only pay for the support you actually use.",
  },
  {
    q: "How long does it take to build a website?",
    a: "Our delivered projects took 4 weeks for websites and e-commerce stores, and 6 – 8 weeks for management systems and ERPs. Timelines depend on how quickly content and feedback are shared.",
  },
  {
    q: "Why do ERP and mobile app prices vary so much?",
    a: "Their cost depends on the number of modules, user roles, screens and integrations. We give a fixed quote after a requirement call, so you know the price before work starts.",
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Website Development Cost in Mumbai (2026): Real Prices",
  "description": "Website development prices in Mumbai from CH Digital Solutions: basic websites ₹10,000 – ₹15,000, e-commerce from ₹3,000/month or ₹30,000, custom software ₹40,000 – ₹60,000.",
  "image": "https://chdigitalsolutions.in/og-image.png",
  "author": { "@id": "https://chdigitalsolutions.in/#organization" },
  "publisher": { "@id": "https://chdigitalsolutions.in/#organization" },
  "datePublished": UPDATED,
  "dateModified": UPDATED,
  "mainEntityOfPage": "https://chdigitalsolutions.in/website-development-cost-mumbai"
};

const card = "bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl";

const WebsiteDevelopmentCostMumbai = () => {
  return (
    <>
      <SEO
        title="Website Development Cost in Mumbai (2026) | Real Prices"
        description="Website development cost in Mumbai: basic websites ₹10,000 – ₹15,000, e-commerce from ₹3,000/month or ₹30,000, custom software ₹40,000 – ₹60,000. See what affects the price."
        canonicalPath="/website-development-cost-mumbai"
        schema={pageSchema}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Website Development Cost Mumbai", path: "/website-development-cost-mumbai" }
        ]}
      />
      <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen">
        <Navbar />

        <div className="max-w-5xl mx-auto px-6 pt-40 pb-24">
          <BackLink />

          <h1 className="text-4xl sm:text-5xl font-semibold mb-6">
            Website Development Cost in Mumbai (2026)
          </h1>

          <p className="text-sm text-[var(--text-muted)] mb-8">
            Prices from CH Digital Solutions, Agripada, Mumbai · Updated <time dateTime={UPDATED}>21 December 2026</time>
          </p>

          {/* Answer first */}
          <div className={`${card} p-6 mb-12`}>
            <p className="text-lg text-[var(--text-secondary)]">
              <strong>Short answer:</strong> a basic business website in Mumbai costs
              <strong> ₹10,000 – ₹15,000</strong> with us. An online store starts at
              <strong> ₹3,000 per month</strong>, or <strong>₹30,000</strong> for a custom e-commerce website.
              Custom software usually costs <strong>₹40,000 – ₹60,000</strong>. ERP systems and mobile apps
              are quoted after a requirement call. Maintenance is charged separately.
            </p>
          </div>

          <h2 className="text-3xl font-semibold mt-12 mb-6">Our prices</h2>

          <div className={`${card} overflow-x-auto mb-4`}>
            <table className="w-full text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-[var(--border-color)]">
                  <th className="p-4 font-semibold">What you need</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Price</th>
                  <th className="p-4 font-semibold">Good for</th>
                </tr>
              </thead>
              <tbody>
                {PRICES.map((row) => (
                  <tr key={row.type} className="border-b border-[var(--border-color)] last:border-0 align-top">
                    <td className="p-4 font-medium">{row.type}</td>
                    <td className="p-4 whitespace-nowrap">{row.price}</td>
                    <td className="p-4 text-[var(--text-muted)]">{row.fits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[var(--text-muted)] mb-12">
            Every project is priced on your requirements; these ranges are where most projects land.
            Maintenance and support are quoted separately.
          </p>

          <h2 className="text-3xl font-semibold mt-16 mb-6">What changes the price</h2>
          <ul className="space-y-4 text-[var(--text-secondary)] mb-12">
            <li><strong>Number of pages and sections.</strong> A 5-page business site costs less than a site with service pages for every offering.</li>
            <li><strong>Custom design vs. a ready layout.</strong> A fully custom design takes more design and development time.</li>
            <li><strong>Logins, dashboards and roles.</strong> Anything where users sign in and see their own data moves a project from "website" to "software".</li>
            <li><strong>Payments and integrations.</strong> Payment gateways, WhatsApp, SMS, shipping or accounting integrations add setup and testing work.</li>
            <li><strong>Content readiness.</strong> Projects move faster and cost less when text, photos and product details are ready.</li>
          </ul>

          <h2 className="text-3xl font-semibold mt-16 mb-6">How long it takes: our delivered projects</h2>
          <div className={`${card} overflow-x-auto mb-4`}>
            <table className="w-full text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-[var(--border-color)]">
                  <th className="p-4 font-semibold">Project</th>
                  <th className="p-4 font-semibold">Type</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Delivered in</th>
                </tr>
              </thead>
              <tbody>
                {PROJECTS.map((p) => (
                  <tr key={p.slug} className="border-b border-[var(--border-color)] last:border-0">
                    <td className="p-4"><Link to={`/project/${p.slug}`} className="underline underline-offset-4">{p.name}</Link></td>
                    <td className="p-4 text-[var(--text-muted)]">{p.kind}</td>
                    <td className="p-4 whitespace-nowrap">{p.weeks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[var(--text-muted)] mb-12">
            Websites and online stores took about 4 weeks; management systems and ERPs took 6 – 8 weeks.
          </p>

          <h2 className="text-3xl font-semibold mt-16 mb-6">Frequently asked questions</h2>
          <div className="space-y-6 mb-12">
            {FAQS.map((f) => (
              <div key={f.q}>
                <h3 className="text-xl font-semibold mb-2">{f.q}</h3>
                <p className="text-[var(--text-muted)]">{f.a}</p>
              </div>
            ))}
          </div>

          <h2 className="text-3xl font-semibold mt-16 mb-6">Related services</h2>
          <ul className="space-y-2 text-[var(--text-secondary)] mb-12">
            <li><Link to="/website-development-company-mumbai" className="underline underline-offset-4">Website development in Mumbai</Link></li>
            <li><Link to="/ecommerce-website-development-mumbai" className="underline underline-offset-4">E-commerce website development</Link></li>
            <li><Link to="/custom-software-development-mumbai" className="underline underline-offset-4">Custom software development</Link></li>
            <li><Link to="/erp-software-development-mumbai" className="underline underline-offset-4">ERP software development</Link></li>
            <li><Link to="/mobile-app-development-mumbai" className="underline underline-offset-4">Mobile app development</Link></li>
          </ul>

          <div className={`${card} mt-16 p-8 text-center`}>
            <h3 className="text-2xl font-semibold mb-4">Get an exact quote</h3>
            <p className="text-[var(--text-muted)] mb-6">
              Tell us what you need and we will reply with a fixed price and timeline.
            </p>
            <Link
              to="/#contact"
              className="bg-[var(--cta-bg)] text-[var(--cta-text)] px-8 py-3.5 rounded-full font-semibold text-sm sm:text-base inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cta-hover)] transition-all active:scale-[0.98]"
            >
              Contact Us
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default WebsiteDevelopmentCostMumbai;
