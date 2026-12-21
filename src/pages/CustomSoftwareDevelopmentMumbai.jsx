import { Link } from "react-router-dom";
import Navbar from "../components/home/Navbar";
import Footer from "../components/home/Footer";
import SEO from "../components/SEO";
import ServiceProof from "../components/ServiceProof";
import GoogleReviews from "../components/GoogleReviews";

// Pillar page for "software development company in mumbai" (brief:
// seo/briefs/software-development-company-mumbai.md). Every claim here must be
// backed by a delivered project, the Terms page or an owner-confirmed fact.


const FACTS = [
  ["Office", "Agripada, Mumbai (near Byculla and Mumbai Central)"],
  ["Founded", "October 2025 · Udyam-registered MSME"],
  ["Delivered", "9 client projects, plus our own products"],
  ["Typical price", "₹40,000 – ₹60,000 for custom software"],
  ["Typical timeline", "4 weeks (websites) to 6 – 8 weeks (systems, ERPs)"],
  ["Ownership", "You own the source code and data after final payment"],
];

const SERVICES = [
  ["ERP and inventory systems", "Stock, billing, purchases and reports in one place.", "Zevika (retail ERP), STMS (stock & job work)", "/erp-software-development-mumbai"],
  ["Booking and service systems", "Online booking, schedules and customer follow-up for service businesses.", "Glamique by ST", "/salon-booking-website-development"],
  ["Institute management systems", "Admissions, batches, attendance and fee instalments for coaching institutes.", "MindSeeds Tutorials, Dreamers Classes", "/website-for-coaching-classes"],
  ["Dashboards and reports", "Live numbers for owners: sales, dues, stock and staff in one screen.", "STMS", "/project/stms"],
  ["E-commerce and online payments", "Online stores with catalogue, cart and Razorpay payments.", "BloomTale, Zevika E-Commerce", "/ecommerce-website-development-mumbai"],
  ["WhatsApp and AI automation", "Auto-replies, reminders and broadcasts connected to your system.", "Built on our own platform, Outvia", "/whatsapp-automation"],
];

const INDUSTRIES = [
  ["Coaching institutes", "Multi-branch attendance, fees and admissions systems, and institute websites.", "mindseeds-tutorials", "MindSeeds Tutorials", "/website-for-coaching-classes", "Coaching class websites"],
  ["Schools and preschools", "Websites with programme guides and school-visit booking for parents.", "chhota-school", "Chhota School", "/school-website-development", "School website development"],
  ["Retail and wholesale", "Inventory and billing software for stock, GST invoices, purchases and customer udhaar.", "zevika", "Zevika", "/inventory-billing-software-development", "Inventory & billing software"],
  ["Traders and processors", "Job work tracking: raw stock given to workers, returns, pending balances and payments.", "stms", "STMS", "/job-work-management-software", "Job work & stock software"],
  ["E-commerce and D2C brands", "Online stores for gifting and fashion brands with online payments.", "bloomtale", "BloomTale", "/ecommerce-website-development-mumbai", "E-commerce website development"],
  ["Beauty and home services", "Service booking website for at-home treatments.", "glamique-by-st", "Glamique by ST", "/salon-booking-website-development", "Salon booking websites"],
];

const STEPS = [
  ["1. Requirement call", "We learn how your business works today: who does what, where the data lives, what slows you down. We then cut the first version down to what you need now."],
  ["2. Fixed quote and timeline", "You get a written scope, price and delivery date before any work starts. No hourly billing surprises."],
  ["3. Build with weekly demos", "You see working screens every week and give feedback while changes are still cheap."],
  ["4. Launch, training and support", "We deploy, train your staff and fix any bugs from our work free for 30 days after launch, as stated in our terms. Ongoing maintenance is quoted separately."],
];

const CHOOSE = [
  ["Can they show a live system a client uses today?", "Ask for a working demo or a link, not just screenshots. Our case studies link to the real projects."],
  ["Who owns the code and the data?", "You should. With us, the source code, database and deliverables are yours after final payment."],
  ["Is the price fixed before work starts?", "A written scope and fixed quote protects you from open-ended bills. We quote before we build."],
  ["How long will it really take?", "Ask for timelines of past projects. Ours: 4 weeks for websites and stores, 6 – 8 weeks for systems and ERPs."],
  ["Who fixes problems after launch?", "Check the warranty and maintenance terms in writing. Ours include a 30-day bug-fix warranty."],
  ["Will they tell you to buy something ready-made?", "If an off-the-shelf tool fits, a good vendor says so. For coaching institutes, for example, our ready-made ClassControl is often a better fit than a custom build."],
];

const FAQS = [
  ["What does a software development company in Mumbai build?", "Business software made for one company's workflow: ERP and inventory systems, booking systems, institute management systems, dashboards, web applications and online stores. We have built each of these for Mumbai businesses; see the case studies above."],
  ["How much does custom software cost in Mumbai?", "Most custom software projects with us cost ₹40,000 – ₹60,000. Larger systems such as multi-module ERPs and mobile apps are quoted after a requirement call. A basic business website costs ₹10,000 – ₹15,000. See the full pricing guide for details."],
  ["How long does a software project take?", "Our delivered projects took 4 weeks for websites and online stores, and 6 – 8 weeks for management systems and ERPs. The exact timeline is written into the quote before work starts."],
  ["Who owns the source code?", "You do. After final payment you receive full ownership of the source code, database and project deliverables, and you are free to host and modify them. Details are in our terms and conditions."],
  ["We use Excel or Tally today. Do we have to replace them?", "Not necessarily. Many projects start by importing your existing Excel data and replacing only the manual steps that slow you down. Whether a direct Tally integration makes sense is decided in the requirement call."],
  ["Do you work with startups and small businesses?", "Yes. Most of our clients are small businesses and institutes, and our pricing is set for them: custom software typically costs ₹40,000 – ₹60,000."],
  ["What happens after launch?", "We train your team and fix bugs from our work free for 30 days. After that, maintenance, updates and new features are quoted separately based on what you need."],
  ["Is CH Digital Solutions actually based in Mumbai?", "Yes. Our office is at Modern Enclave, Shree Sai CHS, 25 Gell Street, New Police Line, Agripada, Mumbai 400011, open Monday to Saturday. You can visit us to plan your project."],
  ["Should I build custom software or buy a ready-made tool?", "Buy ready-made if a tool already fits how you work. Build custom when your process is specific, when you are paying for many tools that don't talk to each other, or when spreadsheets have become the bottleneck."],
];

// Change both when the page content is updated.
const UPDATED = "2026-12-21";
const UPDATED_LABEL = "21 December 2026";

const customSoftwareSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://chdigitalsolutions.in/custom-software-development-mumbai#webpage",
      "url": "https://chdigitalsolutions.in/custom-software-development-mumbai",
      "name": "Custom Software Development Company in Mumbai",
      "dateModified": UPDATED,
      "publisher": { "@id": "https://chdigitalsolutions.in/#organization" }
    },
    {
      "@type": "Service",
      "name": "Custom Software Development in Mumbai",
      "serviceType": "Custom Software Development",
      "provider": { "@id": "https://chdigitalsolutions.in/#organization" },
      "areaServed": { "@type": "City", "name": "Mumbai" },
      "description": "Custom software, ERP and web application development for Mumbai businesses, typically ₹40,000 – ₹60,000 per project, delivered in 4 – 8 weeks."
    },
    {
      "@type": "FAQPage",
      "mainEntity": FAQS.map(([q, a]) => ({
        "@type": "Question",
        "name": q,
        "acceptedAnswer": { "@type": "Answer", "text": a }
      }))
    }
  ]
};

const card = "bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl";

const CustomSoftwareDevelopmentMumbai = () => {
    return (
        <>
            <SEO
                title="Custom Software Development Company in Mumbai | CH Digital"
                description="Software development company in Mumbai building custom software, ERPs and web apps, typically ₹40,000 – ₹60,000. See 9 delivered projects. Get a quote."
                canonicalPath="/custom-software-development-mumbai"
                schema={customSoftwareSchema}
                breadcrumbs={[
                  { name: "Home", path: "/" },
                  { name: "Custom Software Development Mumbai", path: "/custom-software-development-mumbai" }
                ]}
            />
            <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen">
                <Navbar />

            <div className="max-w-6xl mx-auto px-6 pt-40 pb-24">

                <h1 className="text-4xl sm:text-5xl font-semibold mb-3 leading-tight">
                    Custom Software Development Company in Mumbai
                </h1>
                <p className="text-sm text-[var(--text-muted)]">
                    CH Digital Solutions, Agripada, Mumbai · Updated <time dateTime={UPDATED}>{UPDATED_LABEL}</time>
                </p>

                <p className="text-[var(--text-secondary)] text-lg max-w-3xl mt-6">
                    CH Digital Solutions is a software development company in Mumbai, based in Agripada. We build
                    custom software, ERP systems and web applications for small businesses, institutes and growing
                    brands. We have delivered 9 client projects, from retail ERPs to coaching institute systems, and
                    most custom software projects with us cost ₹40,000 – ₹60,000.
                </p>

                {/* Quick facts */}
                <dl className={`${card} mt-10 grid sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 divide-[var(--border-color)]`}>
                    {FACTS.map(([k, v]) => (
                        <div key={k} className="p-5">
                            <dt className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">{k}</dt>
                            <dd className="mt-1 font-medium">{v}</dd>
                        </div>
                    ))}
                </dl>

                {/* Services */}
                <div className="mt-24">
                    <h2 className="text-3xl font-semibold mb-4">Software we build for Mumbai businesses</h2>
                    <p className="text-[var(--text-muted)] max-w-3xl mb-8">
                        Every type of software below is something we have already delivered, so you can see a working
                        example before you commission yours.
                    </p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {SERVICES.map(([name, text, proof, to]) => (
                            <Link key={name} to={to} className={`${card} p-6 hover:border-[var(--border-hover)] transition-colors`}>
                                <h3 className="font-semibold mb-2">{name}</h3>
                                <p className="text-[var(--text-muted)] text-sm">{text}</p>
                                <p className="mt-3 text-[12px] font-semibold text-[var(--text-secondary)]">Built for: {proof}</p>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Industries: proven only */}
                <div className="mt-24">
                    <h2 className="text-3xl font-semibold mb-4">Industries we have built software for</h2>
                    <p className="text-[var(--text-muted)] max-w-3xl mb-8">
                        We list only industries where we have a delivered project you can look at.
                    </p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {INDUSTRIES.map(([name, text, slug, client, page, pageLabel]) => (
                            <div key={name} className={`${card} p-6`}>
                                <h3 className="font-semibold mb-2">{name}</h3>
                                <p className="text-[var(--text-muted)] text-sm">{text}</p>
                                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
                                    <Link to={page} className="inline-block py-1.5 underline underline-offset-4">{pageLabel}</Link>
                                    <Link to={`/project/${slug}`} className="inline-block py-1.5 text-[var(--text-muted)] underline underline-offset-4">{client} case study</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Process */}
                <div className="mt-24">
                    <h2 className="text-3xl font-semibold mb-8">How we work</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {STEPS.map(([name, text]) => (
                            <div key={name} className={`${card} p-6`}>
                                <h3 className="font-semibold mb-2">{name}</h3>
                                <p className="text-[var(--text-muted)] text-sm">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Cost */}
                <div className="mt-24">
                    <h2 className="text-3xl font-semibold mb-4">What software development costs in Mumbai</h2>
                    <p className="text-[var(--text-muted)] max-w-3xl mb-6">
                        These are our own prices as a software development company in Mumbai. Every project is quoted
                        on its requirements; most land in these ranges.
                    </p>
                    <div className={`${card} overflow-x-auto`}>
                        <table className="w-full text-left text-sm sm:text-base">
                            <thead>
                                <tr className="border-b border-[var(--border-color)]">
                                    <th className="p-4 font-semibold">Project</th>
                                    <th className="p-4 font-semibold whitespace-nowrap">Price</th>
                                    <th className="p-4 font-semibold whitespace-nowrap">Typical timeline</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Custom software / web application", "₹40,000 – ₹60,000", "6 – 8 weeks"],
                                    ["ERP system", "Quoted on requirements", "6 – 8 weeks"],
                                    ["Mobile app", "Quoted on requirements", "Agreed in the quote"],
                                    ["Business website", "₹10,000 – ₹15,000", "About 4 weeks"],
                                    ["Custom e-commerce store", "From ₹30,000", "4 – 5 weeks"],
                                ].map(([a, b, c]) => (
                                    <tr key={a} className="border-b border-[var(--border-color)] last:border-0">
                                        <td className="p-4">{a}</td>
                                        <td className="p-4 whitespace-nowrap">{b}</td>
                                        <td className="p-4 whitespace-nowrap">{c}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <h3 className="font-semibold mt-8 mb-3">What changes the price</h3>
                    <ul className="space-y-2 text-[var(--text-muted)] max-w-3xl">
                        <li>• <strong className="text-[var(--text-primary)]">Number of modules:</strong> billing only, or billing plus stock, staff and reports.</li>
                        <li>• <strong className="text-[var(--text-primary)]">User roles:</strong> owner, staff and customer logins each need their own screens and permissions.</li>
                        <li>• <strong className="text-[var(--text-primary)]">Integrations:</strong> payments, WhatsApp or existing tools add setup and testing.</li>
                        <li>• <strong className="text-[var(--text-primary)]">Existing data:</strong> moving years of Excel records takes cleaning and checking.</li>
                    </ul>
                    <p className="text-[var(--text-muted)] mt-4">
                        All our prices are on the <Link to="/website-development-cost-mumbai" className="text-[var(--text-primary)] underline">pricing guide</Link>. Maintenance is quoted separately.
                    </p>
                </div>

                {/* How to choose */}
                <div className="mt-24">
                    <h2 className="text-3xl font-semibold mb-4">How to choose a software development company in Mumbai</h2>
                    <p className="text-[var(--text-muted)] max-w-3xl mb-8">
                        Ask any company you are considering these six questions. Here are our answers.
                    </p>
                    <ol className="grid md:grid-cols-2 gap-6">
                        {CHOOSE.map(([q, a], i) => (
                            <li key={q} className={`${card} p-6`}>
                                <h3 className="font-semibold mb-2">{i + 1}. {q}</h3>
                                <p className="text-[var(--text-muted)] text-sm">{a}</p>
                            </li>
                        ))}
                    </ol>
                </div>

                <ServiceProof
                    slugs={['stms', 'zevika', 'glamique-by-st']}
                    heading="Custom software we have built"
                    intro="Real systems running for Mumbai businesses, with the time each one took to deliver."
                />

                <GoogleReviews ids={['saif', 'meet']} />

                {/* Own products */}
                <div className="mt-24">
                    <h2 className="text-3xl font-semibold mb-4">Software we build and run ourselves</h2>
                    <p className="text-[var(--text-muted)] max-w-3xl mb-8">
                        Besides client projects, we build and operate our own products. That means we maintain software
                        long after launch, not just deliver it.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            ["ClassControl", "https://classcontrol.online/", "Management software for coaching institutes: students, batches, attendance and fees."],
                            ["Outvia", "https://outvia.tech/", "WhatsApp for teams: shared inbox, chatbots, broadcasts, billing and APIs."],
                            ["Nexamify", "https://nexamify.onrender.com/", "CBT-style practice tests for NEET, JEE and competitive exams."],
                        ].map(([name, href, text]) => (
                            <a key={name} href={href} target="_blank" rel="noopener" className={`${card} p-6 hover:border-[var(--border-hover)] transition-colors`}>
                                <h3 className="font-semibold mb-2">{name}</h3>
                                <p className="text-[var(--text-muted)] text-sm">{text}</p>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Technologies: real stack only */}
                <div className="mt-24">
                    <h2 className="text-3xl font-semibold mb-4">Technologies we use</h2>
                    <p className="text-[var(--text-muted)] max-w-3xl">
                        Our delivered projects are built with <strong className="text-[var(--text-primary)]">React</strong> and{" "}
                        <strong className="text-[var(--text-primary)]">Tailwind CSS</strong> on the front end,{" "}
                        <strong className="text-[var(--text-primary)]">Node.js and Express</strong> REST APIs on the back end,{" "}
                        <strong className="text-[var(--text-primary)]">MongoDB</strong> for data, Chart.js for dashboards and{" "}
                        <strong className="text-[var(--text-primary)]">Razorpay</strong> for online payments. It is one well-tested
                        stack, which keeps projects fast to build and easy to maintain.
                    </p>
                </div>

                {/* FAQ */}
                <div className="mt-24">
                    <h2 className="text-3xl font-semibold mb-8">Frequently asked questions</h2>
                    <div className="space-y-8">
                        {FAQS.map(([q, a]) => (
                            <div key={q}>
                                <h3 className="font-semibold text-lg">{q}</h3>
                                <p className="text-[var(--text-muted)] mt-2">{a}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-[var(--text-muted)] mt-8 text-sm">
                        More: <Link to="/terms" className="underline">terms and conditions</Link> ·{" "}
                        <Link to="/software-company-agripada-byculla" className="underline">visit our Agripada office</Link> ·{" "}
                        <Link to="/about" className="underline">about us</Link>
                    </p>
                </div>

                {/* Related services */}
                <div className="mt-24">
                    <h2 className="text-3xl font-semibold mb-6">Related services</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            ["ERP software development", "/erp-software-development-mumbai", "Inventory, billing, staff and reports in one system."],
                            ["Website development", "/website-development-company-mumbai", "Business websites from ₹10,000, delivered in about 4 weeks."],
                            ["WhatsApp automation", "/whatsapp-automation", "Auto-replies, chatbots and broadcasts set up for you."],
                        ].map(([name, to, text]) => (
                            <Link key={name} to={to} className={`${card} p-6 hover:border-[var(--border-hover)] transition-colors`}>
                                <h3 className="font-semibold mb-2">{name}</h3>
                                <p className="text-[var(--text-muted)] text-sm">{text}</p>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-24 text-center">
                    <h2 className="text-3xl font-semibold mb-4">Get a fixed quote for your software</h2>
                    <p className="text-[var(--text-muted)] mb-6 max-w-xl mx-auto">
                        Tell us what slows your business down. We will reply with a scope, a fixed price and a delivery date.
                    </p>
                    <Link
                        to="/#contact"
                        className="px-8 py-3.5 bg-[var(--cta-bg)] text-[var(--cta-text)] rounded-full font-semibold text-sm sm:text-base hover:bg-[var(--cta-hover)] transition-all inline-flex items-center justify-center"
                    >
                        Get a Free Quote
                    </Link>
                </div>
            </div>
            <Footer />
            </div>
        </>
    );
};

export default CustomSoftwareDevelopmentMumbai;
