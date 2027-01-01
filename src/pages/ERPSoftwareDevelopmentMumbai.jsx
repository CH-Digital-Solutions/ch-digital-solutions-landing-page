import SEO from '../components/SEO'
import WorkStage from '../components/service/WorkStage'
import {
  BuyerQuestions, ClosingCta, DetailRows, Faq, PriceRows, Quotes, Section, ServiceHero, ServicePage, Steps, TextLink,
} from '../components/service/ServiceBlocks'
import { serviceSchema } from '../components/service/schema'

// Only features that exist in a delivered system are listed here (Zevika, STMS,
// MindSeeds, Dreamers). ERP prices are quoted per requirement (owner decision).
const PATH = '/erp-software-development-mumbai'
const UPDATED = '2026-12-28'
const MESSAGE = 'Hi, I need an ERP system for my business. My business is: '

const WORK = [
  {
    tab: 'Trading and job work', client: 'STMS', color: '#E8641B', time: '6 weeks', to: '/project/stms',
    desktop: 'stms', alt: 'STMS dashboard showing raw, cleaned, distributed and pending stock in kilograms',
    text: 'Super Imli Traders gives raw tamarind to local workers and takes it back cleaned. The system records every kilo that goes out, comes back and is still pending, and what each worker is owed.',
  },
  {
    tab: 'Coaching institute', client: 'MindSeeds Tutorials', color: '#20264D', time: '8 weeks', to: '/project/mindseeds-tutorials',
    desktop: 'mindseeds', phone: 'mindseeds', alt: 'MindSeeds dashboard showing students by branch and the daily attendance summary',
    text: 'Branches in Byculla, Nagpada and nearby kept separate paper registers. Attendance, fee instalments, staff and new enquiries for every branch are now in one system.',
  },
  {
    tab: 'Retail and wholesale', client: 'Zevika', color: '#D6DEF5', time: '6 weeks', to: '/project/zevika',
    phone: 'zevika-erp', alt: 'Zevika reports screen showing retail sales, wholesale sales and customer udhaar',
    text: 'A perfume business that sells over the counter and in bulk. Billing, raw material, batches, customer udhaar and profit all run from the owner’s phone.',
  },
]

const REPLACES = [
  ['Udhaar diary', 'Every customer’s balance with its due date, and a payment reminder on WhatsApp in one tap.'],
  ['Bill book', 'GST invoices in A4 or A5, printed at the counter or sent on WhatsApp.'],
  ['Stock register', 'Live stock of finished goods, raw material and batches, with a warning when something runs low.'],
  ['Chits for goods given to workers', 'What each worker took, returned and still holds, and how much you need to pay them.'],
  ['Attendance and fee registers', 'Attendance and fee instalments for every branch, with pending fees on one screen.'],
  ['Month-end Excel totals', 'Sales, profit and dues for today, this week or this month, without adding anything up.'],
]

const STEPS = [
  ['Follow the paper', 'We look at your registers, bills and Excel files and note who fills what, and where mistakes happen.'],
  ['Choose the first part', 'We pick the part that hurts most, often billing or stock, and give you a fixed price and date for it.'],
  ['Build and try', 'You see working screens every week and test them with your own entries.'],
  ['Train and switch', 'We train your staff and fix bugs in our work free for 30 days after launch. More parts can be added later.'],
]

const COST = [
  ['ERP system', 'Priced after we map what it must do. The quote is fixed and paid in stages.', 'Quoted for you', '6 – 8 weeks'],
  ['Smaller business software', 'One job done well, such as bookings, a dashboard or a single register.', '₹40,000 – ₹60,000', '6 – 8 weeks'],
]

const QUESTIONS = [
  [
    'Will Tally or a ready-made ERP do the job?',
    'If you mainly need accounts and standard bills, buy a ready-made tool. It is usually cheaper and quicker to start. Custom ERP makes sense when your work has a step those tools do not understand, like job work, batches or udhaar with reminders.',
    <>we will tell you if you do not need us. Coaching institutes, for example, can often use our ready-made product, <a className="font-medium underline underline-offset-4" href="https://classcontrol.online/" target="_blank" rel="noopener">ClassControl</a>.</>,
  ],
  [
    'Will my staff actually use it?',
    'If a screen is hard to use, people quietly go back to the notebook. Ask to see the screen your staff will open many times a day.',
    'we design that screen first, in the language your staff is comfortable with. STMS, for example, switches between English and Urdu.',
  ],
  [
    'Can I start small?',
    'Buying every module at once means paying for parts you may not touch this year.',
    'yes. Start with one part, use it for a while, then add the next.',
  ],
  [
    'Who owns the software and my data?',
    'Your customer list and accounts should never be locked inside someone else’s system.',
    'you do. After the final payment the source code, database and data are yours.',
  ],
]

const FAQS = [
  ['What is ERP software, in simple words?', 'ERP stands for enterprise resource planning. It is one system for the work you now do in separate registers, Excel files and apps: stock, billing, purchases, staff, payments and reports. You enter something once and every part of the business sees it.'],
  ['How much does ERP software cost in Mumbai?', 'We quote each ERP after a requirement call, because the price depends on how many parts it has, how many kinds of users log in and what it must connect to. You get a fixed, written quote paid in stages. For comparison, our smaller business software usually costs ₹40,000 – ₹60,000.'],
  ['How long does it take to build an ERP?', 'The ERP systems we have delivered took 6 to 8 weeks each. A larger system is built in parts, so you can use the first part while we build the next.'],
  ['Is a custom ERP worth it for a small business?', 'It is when mistakes and double entry already cost you money every month. If a ready-made tool covers your work, use that instead.'],
  ['Can you move our Excel data into the new system?', 'Yes, in most cases. We check your files first, because old records often need cleaning before they can be moved.'],
  ['Does it work on a phone?', 'Yes. Zevika’s billing, stock and reports all run on a phone. Your staff can use a phone, tablet or computer.'],
  ['Do you support the ERP after launch?', 'Yes. We train your team and fix bugs in our work free for 30 days. After that, maintenance and new features are quoted separately.'],
]

export default function ERPSoftwareDevelopmentMumbai() {
  return (
    <>
      <SEO
        title="ERP Software Development Company in Mumbai | CH Digital"
        description="Custom ERP software in Mumbai for stock, GST billing, udhaar, job work and fees. See 3 systems we delivered in 6 – 8 weeks, and when Tally is enough instead."
        keywords="erp software development company in mumbai, erp software in mumbai, erp for small business in mumbai"
        canonicalPath={PATH}
        schema={serviceSchema({
          path: PATH,
          name: 'ERP Software Development Company in Mumbai',
          serviceType: 'ERP Software Development',
          description: 'Custom ERP systems for Mumbai businesses: stock, GST billing, customer dues, job work, attendance and fees, delivered in 6 – 8 weeks.',
          updated: UPDATED,
          faqs: FAQS,
        })}
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'ERP Software Development Mumbai', path: PATH }]}
      />
      <ServicePage>
        <ServiceHero title="ERP software development company in Mumbai" message={MESSAGE} secondary={['See what it replaces', '#replaces']}>
          <p>
            We build one system for your stock, billing, udhaar, staff and fees, shaped around how your business
            already works. The ERPs we have delivered took 6 to 8 weeks each.
          </p>
        </ServiceHero>

        <div className="mt-12 md:mt-16">
          <WorkStage prompt="What do you run?" items={WORK} />
        </div>

        <Section id="replaces" side title="From the notebook to one system" intro="You already have an ERP. It is spread over diaries, bill books and Excel files. This is what each one becomes. Every item here is running in a system we built.">
          <DetailRows items={REPLACES} />
        </Section>

        <Section title="How we build it">
          <Steps items={STEPS} />
        </Section>

        <Section title="What it costs" intro="Two shops never need the same ERP, so we do not print one price. You get a fixed quote after one requirement call.">
          <PriceRows items={COST} />
          <p className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-[var(--text-secondary)]">
            The number of parts, the kinds of users, old data and connections to other tools change the price. See{' '}
            <TextLink to="/website-development-cost-mumbai">all our prices</TextLink>.
          </p>
        </Section>

        <Section title="What owners say after switching">
          <Quotes
            items={[
              { quote: 'We can generate tax invoices in seconds, monitor our batch compound margins, and follow up on customer udhaar effortlessly.', by: 'Founder, Zevika Fragrances', color: '#D6DEF5', ink: '#15203F' },
              { quote: 'Managing our classes used to be a lot of work, but now keeping track of attendance, fees, and new admissions is just easy and saves us so much time.', by: 'Founder, MindSeeds Tutorials', color: '#20264D', ink: '#F3F5FF' },
            ]}
          />
        </Section>

        <Section title="Four questions before you buy any ERP" intro="Ask these to every ERP software company in Mumbai you speak to, including us.">
          <BuyerQuestions items={QUESTIONS} />
        </Section>

        <Section side title="Common questions">
          <Faq items={FAQS} />
          <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Read more: <TextLink to="/erp-software-for-manufacturers-mumbai">software for small manufacturers</TextLink>,{' '}
            <TextLink to="/inventory-billing-software-development">inventory and billing software</TextLink>,{' '}
            <TextLink to="/job-work-management-software">job work software</TextLink>,{' '}
            <TextLink to="/custom-software-development-mumbai">custom software development</TextLink>,{' '}
            <TextLink to="/cost-of-custom-software-development-india">custom software cost in India</TextLink> and{' '}
            <TextLink to="/blog/why-startups-need-custom-erp-software">custom ERP or Tally</TextLink>. Page checked on{' '}
            <time dateTime={UPDATED}>28 December 2026</time>.
          </p>
        </Section>

        <ClosingCta
          title="Show us your registers"
          text="Send a photo of the diary, bill book or Excel sheet that causes the most trouble. We will tell you what a system could do with it."
          message={MESSAGE}
        />
      </ServicePage>
    </>
  )
}
