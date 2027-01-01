import { Link } from 'react-router-dom'
import ArticleShell from '../../components/blog/ArticleShell'

// Single source of truth for CH Digital Solutions pricing. Other pages should
// link here instead of quoting their own ranges. Update UPDATED when prices change.
const UPDATED = '2026-12-28'
const UPDATED_LABEL = '28 December 2026'

const PRICES = [
  ['Business website', '₹10,000 – ₹15,000', 'Shops, clinics, coaching classes, schools and service businesses that need their services, photos, location and an enquiry button online.'],
  ['Online store (monthly plan)', 'From ₹3,000 / month', 'Sellers who want to start selling online without a big upfront cost.'],
  ['Custom online store', 'From ₹30,000', 'Brands that want their own design, catalogue, payments and order management.'],
  ['Custom software', '₹40,000 – ₹60,000 (typical)', 'Dashboards, booking systems, internal tools and portals built around how you work.'],
  ['ERP system', 'Quoted on requirements', 'Stock, billing, staff, fees or operations in one system, priced after we map the modules.'],
  ['Mobile app', 'Quoted on requirements', 'Android and iOS apps, priced after we agree on screens and features.'],
]

const PROJECTS = [
  ['BloomTale', 'bloomtale', 'Online store', '4 weeks'],
  ['Chhota School', 'chhota-school', 'Preschool website', '4 weeks'],
  ['Muntazar Classes', 'muntazar-classes', 'Coaching institute website', '4 weeks'],
  ['STMS', 'stms', 'Job work and stock system', '6 weeks'],
  ['Zevika', 'zevika', 'Retail and wholesale ERP', '6 weeks'],
  ['Dreamers Classes', 'dreamers-classes', 'Coaching management system', '6 weeks'],
  ['MindSeeds Tutorials', 'mindseeds-tutorials', 'Multi-branch institute system', '8 weeks'],
]

// What the ₹10,000 – ₹15,000 website covers. Keep in step with the INCLUDED list
// on /website-development-company-mumbai and with the Terms page.
const BUDGET = [
  ['Pages for your services, photos, prices and location', 'Customer logins and dashboards'],
  ['Call, WhatsApp and enquiry buttons', 'Online payments and a shopping cart'],
  ['A design made for phones first', 'Domain and hosting, listed separately in your quote'],
  ['Page titles and business details Google can read', 'Maintenance after the first 30 days'],
  ['Free bug fixes for 30 days, and the code is yours', 'Photography and long-form writing'],
]

const FAQS = [
  ['What is the cheapest way to get a proper website in Mumbai?', 'Start with a small business website. With us that is ₹10,000 – ₹15,000. You save more by giving us your photos and text ready to use and by adding extra pages later. If you only need a phone number and address online, a free Google Business Profile may be enough for now.'],
  ['How much does a basic website cost in Mumbai?', 'With us, a basic business website costs ₹10,000 – ₹15,000. The final price depends on how many pages you need and extras like a blog, a booking form or WhatsApp buttons.'],
  ['How much does an online store cost?', 'You can start on a monthly plan from ₹3,000 per month, or get a custom store from ₹30,000. A custom store costs more if you need your own design, many product variants or connections to shipping and accounting tools.'],
  ['Is maintenance included?', 'No. Maintenance, like updates, fixes and content changes, is quoted separately, so you only pay for the support you actually use.'],
  ['How long does a website take?', 'Our websites and online stores took about 4 weeks. Business systems and ERPs took 6 to 8 weeks. It goes faster when your text, photos and feedback come in on time.'],
  ['Why are ERP and app prices not fixed?', 'They depend on the number of modules, users, screens and connections. We give a fixed quote after a requirement call, so you know the price before work starts.'],
]

export default function WebsiteDevelopmentCostMumbai() {
  return (
    <ArticleShell
      path="/website-development-cost-mumbai"
      seoTitle="Website Development Cost in Mumbai (2026) | Real Prices"
      description="Website cost in Mumbai: an affordable small business website is ₹10,000 – ₹15,000, online stores start at ₹3,000 a month. See what is included and how to pay less."
      title="Website Development Cost in Mumbai (2026)"
      category="Pricing"
      published="2026-12-21"
      updated={UPDATED}
      updatedLabel={UPDATED_LABEL}
      readMinutes={6}
      related={[
        ['How much custom software costs in India', '/cost-of-custom-software-development-india'],
        ['How much an e-commerce website costs', '/blog/cost-of-ecommerce-app-development-mumbai'],
        ['Website development in Mumbai', '/website-development-company-mumbai'],
        ['What every clinic website needs', '/blog/clinic-website-guide'],
        ['How to build an e-commerce website, step by step', '/how-to-build-ecommerce-website'],
      ]}
    >
      <div className="note">
        <strong>Short answer:</strong> a business website costs <strong>₹10,000 – ₹15,000</strong> with us. An online
        store starts at <strong>₹3,000 per month</strong>, or <strong>₹30,000</strong> for a custom store. Custom
        software usually costs <strong>₹40,000 – ₹60,000</strong>. ERP systems and mobile apps are quoted after a
        requirement call. Maintenance is separate.
      </div>

      <h2>Our prices</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>What you need</th><th>Price</th><th>Good for</th></tr>
          </thead>
          <tbody>
            {PRICES.map(([type, price, fits]) => (
              <tr key={type}>
                <td><strong>{type}</strong></td>
                <td style={{ whiteSpace: 'nowrap' }}>{price}</td>
                <td>{fits}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Every project is priced on what you need. These ranges are where most projects land.</p>

      <h2 id="affordable-website">Affordable website for a small business: what you get for ₹10,000 – ₹15,000</h2>
      <p>
        Most small businesses do not need a big website. They need a customer to open the site on a phone, see what is
        offered and call. This budget covers exactly that.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Included</th><th>Not included</th></tr>
          </thead>
          <tbody>
            {BUDGET.map(([yes, no]) => (
              <tr key={yes}><td>{yes}</td><td>{no}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>How to keep the bill low</h3>
      <ul>
        <li><strong>Start with what customers ask for.</strong> Services, prices or fees, photos, timings and location. Add the rest later.</li>
        <li><strong>Bring your own photos and text.</strong> Clear phone photos of your real shop or work are better than stock pictures, and free.</li>
        <li><strong>Choose a clean standard layout.</strong> A fully custom design is what usually pushes the price up.</li>
        <li><strong>Give feedback once, together.</strong> One list of changes is quicker than ten small messages.</li>
      </ul>

      <h3>Before you pay for a very cheap website</h3>
      <p>Some quotes are low because part of the cost comes later. Ask these four questions first:</p>
      <ul>
        <li>Is the domain registered in my name?</li>
        <li>What will I pay every year from the second year?</li>
        <li>Can I move the website to someone else, and will I get the code?</li>
        <li>Can I open three live websites you have made?</li>
      </ul>

      <h2>What changes the price</h2>
      <ul>
        <li><strong>Number of pages.</strong> A five-page business site costs less than one with a page for every service.</li>
        <li><strong>Custom design or a clean standard layout.</strong> A fully custom design takes more time. Our guide on <Link to="/react-vs-wordpress-for-startups">React or WordPress</Link> explains which suits you.</li>
        <li><strong>Logins and dashboards.</strong> Once people sign in and see their own data, it's software rather than a website.</li>
        <li><strong>Payments and connections.</strong> Payment gateways, WhatsApp, SMS, shipping or accounting tools add setup and testing.</li>
        <li><strong>Content.</strong> Projects move faster when your text, photos and product details are ready.</li>
      </ul>

      <h2>How long it takes: our delivered projects</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Project</th><th>Type</th><th>Built in</th></tr>
          </thead>
          <tbody>
            {PROJECTS.map(([name, slug, kind, weeks]) => (
              <tr key={slug}>
                <td><Link to={`/project/${slug}`}>{name}</Link></td>
                <td>{kind}</td>
                <td style={{ whiteSpace: 'nowrap' }}>{weeks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Questions people ask</h2>
      {FAQS.map(([q, a]) => (
        <div key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}

      <h2>Related services</h2>
      <ul>
        <li><Link to="/website-development-company-mumbai">Website development in Mumbai</Link></li>
        <li><Link to="/ecommerce-website-development-mumbai">E-commerce website development</Link></li>
        <li><Link to="/custom-software-development-mumbai">Custom software development</Link></li>
        <li><Link to="/erp-software-development-mumbai">ERP software development</Link></li>
        <li><Link to="/mobile-app-development-mumbai">Mobile app development</Link></li>
      </ul>
    </ArticleShell>
  )
}
