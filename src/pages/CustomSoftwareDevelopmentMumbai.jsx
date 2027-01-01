import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import GoogleReviews from "../components/GoogleReviews";
import WorkStage from "../components/service/WorkStage";
import {
  ClosingCta, DetailRows, Faq, PriceRows, Section, ServiceHero, ServicePage, Steps, TextLink,
} from "../components/service/ServiceBlocks";
import { serviceSchema } from "../components/service/schema";

// Pillar page for "software development company in mumbai" and "software company
// in mumbai". The homepage stays city-neutral in its heading, on purpose (brief:
// seo/briefs/software-development-company-mumbai.md). Every claim here must be
// backed by a delivered project, the Terms page or an owner-confirmed fact.
const PATH = "/custom-software-development-mumbai";
const UPDATED = "2027-01-01";
const MESSAGE = "Hi, I need software for my business. My business is: ";

const WORK = [
  {
    tab: "Trading and job work", client: "STMS", color: "#E8641B", time: "6 weeks", to: "/project/stms",
    desktop: "stms", alt: "STMS dashboard showing raw, cleaned, distributed and pending stock in kilograms",
    text: "Super Imli Traders ran on pen and paper. Now raw stock, work given out, returns and worker payments are tracked in one system.",
  },
  {
    tab: "Coaching institute", client: "MindSeeds Tutorials", color: "#20264D", time: "8 weeks", to: "/project/mindseeds-tutorials",
    desktop: "mindseeds", phone: "mindseeds", alt: "MindSeeds dashboard showing students by branch and the daily attendance summary",
    text: "One system for several branches: attendance, fee instalments, staff records and new admission enquiries.",
  },
  {
    tab: "Service bookings", client: "Glamique by ST", color: "#CDB9A6", time: "4 weeks", to: "/project/glamique-by-st",
    desktop: "glamique", phone: "glamique", alt: "Glamique by ST at-home beauty website home page with a Book a Service button",
    text: "Clients find a treatment, choose a date and time and request a home visit online.",
  },
  {
    tab: "Online store", client: "Zevika E-Commerce", color: "#5C0F24", time: "5 weeks", to: "/project/zevika-ecommerce",
    desktop: "zevika", phone: "zevika", alt: "Zevika Fragrances online store home page showing its perfume range",
    text: "A perfume store with WhatsApp login, coupons and Razorpay payments, built after we delivered the same client’s billing system.",
  },
];

const SERVICE_LINKS = {
  "/erp-software-development-mumbai": "See ERP software",
  "/salon-booking-website-development": "See booking websites",
  "/website-for-coaching-classes": "See websites for coaching classes",
  "/project/stms": "See the STMS project",
  "/ecommerce-website-development-mumbai": "See online stores",
  "/whatsapp-automation": "See WhatsApp automation",
};

const PRICES = [
  ["Custom software or web application", "Dashboards, booking systems, internal tools and portals.", "₹40,000 – ₹60,000", "6 – 8 weeks"],
  ["ERP system", "Stock, billing, staff, fees or operations in one system.", "Quoted for you", "6 – 8 weeks"],
  ["Mobile app", "Android and iOS apps, priced once we agree on the screens.", "Quoted for you", "Agreed in the quote"],
  ["Custom online store", "Your own design, catalogue, payments and orders.", "From ₹30,000", "4 – 5 weeks"],
  ["Business website", "Your services, photos, location and an enquiry button.", "₹10,000 – ₹15,000", "About 4 weeks"],
];

const PRODUCTS = [
  ["ClassControl", "https://classcontrol.online/", "Management software for coaching institutes: students, batches, attendance and fees."],
  ["Outvia", "https://outvia.in/", "WhatsApp for teams: shared inbox, chatbots, broadcasts, billing and APIs."],
  ["Nexamify", "https://nexamify.onrender.com/", "CBT-style practice tests for NEET, JEE and competitive exams."],
];

const SERVICES = [
  ["ERP and inventory systems", "Stock, billing, purchases and reports in one place.", "Zevika (retail ERP), STMS (stock & job work)", "/erp-software-development-mumbai"],
  ["Booking and service systems", "Online booking, schedules and customer follow-up for service businesses.", "Glamique by ST", "/salon-booking-website-development"],
  ["Institute management systems", "Admissions, batches, attendance and fee instalments for coaching institutes.", "MindSeeds Tutorials, Dreamers Classes", "/website-for-coaching-classes"],
  ["Dashboards and reports", "Live numbers for owners: sales, dues, stock and staff in one screen.", "STMS", "/project/stms"],
  ["E-commerce and online payments", "Online stores with catalogue, cart and Razorpay payments.", "BloomTale, Zevika E-Commerce", "/ecommerce-website-development-mumbai"],
  ["WhatsApp and AI automation", "Auto-replies, reminders and broadcasts connected to your system.", "our own platform, Outvia", "/whatsapp-automation"],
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
  ["Requirement call", "We learn how your business works today: who does what, where the data lives, what slows you down. We then cut the first version down to what you need now."],
  ["Fixed quote", "You get a written scope, price and delivery date before any work starts. No hourly billing surprises."],
  ["Weekly demos", "You see working screens every week and give feedback while changes are still cheap."],
  ["Launch and training", "We deploy, train your staff and fix any bugs from our work free for 30 days after launch, as stated in our terms. Ongoing maintenance is quoted separately."],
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
  ["Is CH Digital Solutions actually based in Mumbai?", "Yes. We are a software company in Mumbai with our own office at Modern Enclave, Shree Sai CHS, 25 Gell Street, New Police Line, Agripada, Mumbai 400011, open Monday to Saturday. You can visit us to plan your project."],
  ["Do you work with businesses outside Mumbai?", "Yes. We work with businesses across India over calls and WhatsApp. Clients in Mumbai can also meet us at our office in Agripada."],
  ["Should I build custom software or buy a ready-made tool?", "Buy ready-made if a tool already fits how you work. Build custom when your process is specific, when you are paying for many tools that don't talk to each other, or when spreadsheets have become the bottleneck."],
];

export default function CustomSoftwareDevelopmentMumbai() {
  return (
    <>
      <SEO
        title="Custom Software Development Company in Mumbai | CH Digital"
        description="Software development company in Mumbai building custom software, ERPs and web apps, typically ₹40,000 – ₹60,000. See 9 delivered projects. Get a quote."
        canonicalPath={PATH}
        schema={serviceSchema({
          path: PATH,
          name: "Custom Software Development Company in Mumbai",
          serviceType: "Custom Software Development",
          description: "Custom software, ERP and web application development for Mumbai businesses, typically ₹40,000 – ₹60,000 per project, delivered in 4 – 8 weeks.",
          updated: UPDATED,
          faqs: FAQS,
        })}
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Custom Software Development Mumbai", path: PATH }]}
      />
      <ServicePage>
        <ServiceHero title="Custom software development company in Mumbai" message={MESSAGE} secondary={["See prices", "#prices"]}>
          <p>
            CH Digital Solutions is a software development company in Mumbai. We build custom software, ERPs and web
            apps for small businesses across India. 9 client projects delivered so far.
          </p>
        </ServiceHero>

        <div className="mt-12 md:mt-16">
          <WorkStage prompt="What do you run?" items={WORK} />
        </div>

        <Section side title="What we build as a software company in Mumbai" intro="We have already delivered every type of software listed here, so you can see a working example before you order yours.">
          <DetailRows
            items={SERVICES.map(([name, text, proof, to]) => [
              name,
              <>{text} Example: {proof}. <TextLink to={to}>{SERVICE_LINKS[to]}</TextLink></>,
            ])}
          />
        </Section>

        <Section id="prices" title="What software development costs in Mumbai" intro="These are our own prices as a software development company in Mumbai. Most projects land in these ranges, and yours is fixed in writing before work starts.">
          <PriceRows items={PRICES} />
          <p className="mt-5 max-w-[66ch] text-[16px] leading-relaxed text-[var(--text-secondary)]">
            Four things change the price: how many modules you need, how many kinds of users log in, connections such as
            payments or WhatsApp, and how much old Excel data has to be cleaned and moved. Maintenance is quoted
            separately. See the full <TextLink to="/website-development-cost-mumbai">pricing guide</TextLink>, or read{" "}
            <TextLink to="/cost-of-custom-software-development-india">what custom software costs in India</TextLink>.
          </p>
        </Section>

        <Section title="How we work">
          <Steps items={STEPS} />
        </Section>

        <Section side title="How to choose a software company in Mumbai" intro="Ask any company you are considering these six questions. Here are our answers.">
          <DetailRows items={CHOOSE} />
        </Section>

        <Section side title="Industries we have built software for" intro="We list only industries where we have a delivered project you can look at.">
          <DetailRows
            items={INDUSTRIES.map(([name, text, slug, client, page, pageLabel]) => [
              name,
              <>
                {text}
                <span className="mt-1 flex flex-wrap gap-x-5">
                  <Link to={page} className="inline-flex min-h-11 items-center font-medium text-[var(--text-primary)] underline underline-offset-4 md:min-h-8">{pageLabel}</Link>
                  <Link to={`/project/${slug}`} className="inline-flex min-h-11 items-center underline underline-offset-4 md:min-h-8">{client} case study</Link>
                </span>
              </>,
            ])}
          />
        </Section>

        <GoogleReviews ids={["saif", "meet"]} className="mt-24 md:mt-32" />

        <Section side title="Software we build and run ourselves" intro="We also operate our own products, so we know what it takes to keep software running long after launch.">
          <DetailRows
            items={PRODUCTS.map(([name, href, text]) => [
              name,
              <>{text} <a href={href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-medium text-[var(--text-primary)] underline underline-offset-4 md:min-h-8">Visit {name}</a></>,
            ])}
          />
          <p className="mt-6 max-w-[64ch] text-[16px] leading-relaxed text-[var(--text-secondary)]">
            Our projects use React and Tailwind CSS on the front end, Node.js and Express on the back end, MongoDB for
            data and Razorpay for payments. One well-tested stack keeps your software easy to maintain.
          </p>
        </Section>

        <Section side title="Frequently asked questions">
          <Faq items={FAQS} />
          <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Related: <TextLink to="/erp-software-development-mumbai">ERP software development</TextLink>,{" "}
            <TextLink to="/website-development-company-mumbai">website development</TextLink>,{" "}
            <TextLink to="/whatsapp-automation">WhatsApp automation</TextLink>,{" "}
            <TextLink to="/blog/ultimate-guide-to-custom-software">our custom software guide</TextLink>,{" "}
            <TextLink to="/about">about us</TextLink> and <TextLink to="/terms">terms</TextLink>. Page checked on{" "}
            <time dateTime={UPDATED}>1 January 2027</time>.
          </p>
        </Section>

        <ClosingCta
          title="Get a fixed quote for your software"
          text="Tell us what slows your business down. We will reply with a scope, a fixed price and a delivery date."
          message={MESSAGE}
        />
      </ServicePage>
    </>
  );
}
