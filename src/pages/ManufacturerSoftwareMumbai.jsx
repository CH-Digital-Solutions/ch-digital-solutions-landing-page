import SEO from '../components/SEO'
import WorkStage from '../components/service/WorkStage'
import {
  BuyerQuestions, ClosingCta, DetailRows, Faq, PriceRows, Quotes, Section, ServiceHero, ServicePage, TextLink,
} from '../components/service/ServiceBlocks'
import { serviceSchema } from '../components/service/schema'

// For businesses that make or process goods. Retail billing lives on
// /inventory-billing-software-development and pure job work on
// /job-work-management-software, so keep those topics short here.
// Only features that exist in Zevika or STMS are described as built.
const PATH = '/erp-software-for-manufacturers-mumbai'
const UPDATED = '2026-12-28'
const MESSAGE = 'Hi, I need software for my manufacturing business. We make: '

const WORK = [
  {
    tab: 'We make goods in batches', client: 'Zevika', color: '#D6DEF5', time: '6 weeks', to: '/project/zevika',
    phone: 'zevika-stock', alt: 'Zevika stock screen listing perfumes with bottles in stock, a low stock warning and a Produce button',
    text: 'Zevika makes perfume and sells it by the bottle and in bulk. The owner records a batch, sees what each bottle cost to make, and bills from the same phone.',
  },
  {
    tab: 'Workers process our material', client: 'STMS', color: '#E8641B', time: '6 weeks', to: '/project/stms',
    desktop: 'stms', alt: 'STMS dashboard showing raw, cleaned, distributed and pending tamarind in kilograms',
    text: 'Super Imli Traders gives raw tamarind to local workers and takes it back cleaned. Every kilo out, back and pending is on one screen, in English or Urdu.',
  },
]

const FLOW = [
  ['Raw material comes in', 'Enter the purchase once. Material stock goes up, and the vendor, bill amount and payment are saved with it.'],
  ['You make a batch', 'Pick the product and the quantity. The batch is saved with its cost, and the finished pieces are added to stock.'],
  ['Or it goes out for job work', 'Note who took how much. When it comes back you see what is still pending with them and what you owe them.'],
  ['Finished stock is ready', 'You see the count of every product, with a warning when something runs low.'],
  ['You bill the customer', 'Make a GST invoice in A4 or A5 at the retail or wholesale rate, then print it or send it on WhatsApp.'],
  ['The money comes in', 'Unpaid bills go to the customer’s udhaar account with a due date, and you can send a reminder on WhatsApp.'],
]

// Worked example only. 100 pieces made for ₹5,000, 8 of them rejected.
const BATCH = [
  ['Main material', '₹2,400'],
  ['100 bottles at ₹12', '₹1,200'],
  ['Labels and boxes at ₹6 a piece', '₹600'],
  ['Labour for the day', '₹800'],
  ['Total for 100 pieces', '₹5,000'],
]

const CHOICES = [
  ['Tally, Vyapar or a similar app', 'Best when you mainly need accounts, GST returns and simple bills. It costs less and you can start the same day.'],
  ['A packaged manufacturing ERP', 'Best for a larger factory that needs machine planning, quality checks and many departments. Expect a longer setup and training.'],
  ['Software made for you', 'Best for a small unit with its own way of working, such as batches, job workers, udhaar and two price lists. You get only the screens you need.'],
]

const COST = [
  ['One part, done well', 'For example stock and billing, or job work tracking.', '₹40,000 – ₹60,000', 'About 6 weeks'],
  ['Full ERP', 'Purchase, production, stock, billing, staff and reports together. Priced after we see how you work.', 'Quoted for you', '6 – 8 weeks'],
]

const QUESTIONS = [
  [
    'Can it show the real cost of one piece?',
    'If the software only counts stock, you still will not know which product earns and which one loses. Ask to see the costing screen with your own numbers.',
    'yes. Zevika sees the ready cost of each perfume next to its retail and wholesale price.',
  ],
  [
    'Will the people on the floor use it?',
    'The owner buys the software, but a worker or supervisor fills it in. If their screen is hard, your stock will be wrong within a week.',
    'we keep that screen to two or three boxes. In STMS you pick a worker, type the kilos and save, in English or Urdu.',
  ],
  [
    'What happens when we add a new product or process?',
    'Small units change often. Ask who makes the change, how long it takes and how it is charged.',
    'you can add products yourself. A new process is quoted separately, and because the code is yours, any developer can do it.',
  ],
]

const FAQS = [
  ['How much does ERP software cost for a small manufacturer in Mumbai?', 'With us, software for one part of the work, such as stock and billing, usually costs ₹40,000 – ₹60,000. A full ERP is quoted after we see how you work, because the price depends on the number of processes, users and reports. The quote is fixed and in writing.'],
  ['How long does it take to build?', 'Our two systems for businesses that make or process goods, Zevika and STMS, took 6 weeks each. A bigger system is built in parts, so you can start with the first one while we build the next.'],
  ['Can it make GST bills?', 'Yes. The system we built for Zevika makes GST tax invoices in A4 and A5 and shares them on WhatsApp. Connecting to the government e-invoice or e-way bill portal is extra work, so mention it on the first call and we will include it in the quote.'],
  ['Can we keep using Tally?', 'Yes. You can keep Tally for accounts and use our software for material, production, stock and billing. Reports can be exported to Excel for your accountant.'],
  ['Which kinds of manufacturers is this for?', 'Small units that buy material, make or process something and sell it. We have built for a perfume maker and a tamarind processor. The same flow suits food and masala, cosmetics, garments, embroidery and packing units.'],
  ['Does it work on a phone and without internet?', 'It works on phones, tablets and computers. It needs an internet connection, and normal mobile data is enough.'],
  ['Who owns the software and our data?', 'You do. After the final payment the source code, the database and your data belong to you.'],
]

export default function ManufacturerSoftwareMumbai() {
  return (
    <>
      <SEO
        title="ERP & Billing Software for Small Manufacturers in Mumbai"
        description="Software for small manufacturers in Mumbai: raw material, batch cost, job work, stock, GST billing and udhaar in one system. See two we built in 6 weeks each."
        keywords="erp software for manufacturers in mumbai, manufacturing erp software in mumbai, billing software for small manufacturers"
        canonicalPath={PATH}
        schema={serviceSchema({
          path: PATH,
          name: 'ERP and Billing Software for Small Manufacturers in Mumbai',
          serviceType: 'Manufacturing ERP and billing software development',
          description: 'Custom software for small manufacturers in Mumbai: raw material, batch costing, job work, stock, GST billing and customer dues.',
          updated: UPDATED,
          faqs: FAQS,
        })}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'ERP Software Development Mumbai', path: '/erp-software-development-mumbai' },
          { name: 'Software for Manufacturers', path: PATH },
        ]}
      />
      <ServicePage>
        <ServiceHero title="ERP and billing software for small manufacturers in Mumbai" message={MESSAGE} secondary={['See the cost', '#cost']}>
          <p>
            Know what material you have, what each piece cost you and who still has to pay. We build one system for
            purchase, production, stock and GST billing, made around how your unit already works.
          </p>
        </ServiceHero>

        <div className="mt-12 md:mt-16">
          <WorkStage prompt="How do you work?" items={WORK} />
        </div>

        <Section side title="From raw material to paid bill" intro="Each step updates the next one, so nobody copies the same number from one register to another. Zevika and STMS already run on these screens.">
          <DetailRows items={FLOW} />
        </Section>

        <Section side title="Do you know what one piece costs you?" intro="If you only guess this number, you can sell at a loss without noticing. Here is a simple example with made-up figures, not a client’s numbers.">
          <table className="w-full border-y border-[var(--border-medium)] text-left text-[17px]">
            <caption className="sr-only">Example cost of a batch of 100 pieces</caption>
            <tbody className="divide-y divide-[var(--border-medium)]">
              {BATCH.map(([item, cost], i) => (
                <tr key={item} className={i === BATCH.length - 1 ? 'font-semibold' : 'text-[var(--text-secondary)]'}>
                  <th scope="row" className="py-4 pr-4 font-[inherit]">{item}</th>
                  <td className="py-4 text-right tabular-nums">{cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 max-w-[62ch] text-[17px] leading-relaxed text-[var(--text-secondary)]">
            On paper each piece costs <strong className="font-semibold text-[var(--text-primary)]">₹50</strong>. If 8
            pieces are rejected, the 92 good ones really cost{' '}
            <strong className="font-semibold text-[var(--text-primary)]">₹54.35</strong> each. Sell them in bulk at ₹60
            and your profit is ₹5.65 a piece, not ₹10. When the batch is in the system you see this before you quote a
            price, not at the end of the year.
          </p>
        </Section>

        <Section title="Which software does a small unit need?" intro="Custom software is not always the right answer. This is how we would choose.">
          <DetailRows items={CHOICES} />
        </Section>

        <Section id="cost" title="What it costs" intro="You get a fixed price and a date in writing before work starts, and you pay in stages.">
          <PriceRows items={COST} />
          <p className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-[var(--text-secondary)]">
            Bugs in our work are fixed free for 30 days after launch. Maintenance after that is quoted separately. See{' '}
            <TextLink to="/website-development-cost-mumbai">all our prices</TextLink>.
          </p>
        </Section>

        <Section title="What the owners say">
          <Quotes
            items={[
              { quote: 'We can generate tax invoices in seconds, monitor our batch compound margins, and follow up on customer udhaar effortlessly.', by: 'Founder, Zevika Fragrances', color: '#D6DEF5', ink: '#15203F' },
              { quote: 'It’s intuitive, fast, and has saved us countless hours every week.', by: 'Super Imli Traders, on STMS', color: '#E8641B', ink: '#1E0C02' },
            ]}
          />
        </Section>

        <Section title="Three things to ask before you buy" intro="Ask every software company these, including us.">
          <BuyerQuestions items={QUESTIONS} />
        </Section>

        <Section side title="Common questions">
          <Faq items={FAQS} />
          <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Read more: <TextLink to="/job-work-management-software">job work software</TextLink>,{' '}
            <TextLink to="/inventory-billing-software-development">billing software for shops and wholesalers</TextLink>,{' '}
            <TextLink to="/erp-software-development-mumbai">ERP software development</TextLink> and{' '}
            <TextLink to="/blog/why-startups-need-custom-erp-software">Tally or custom ERP</TextLink>. Page checked on{' '}
            <time dateTime={UPDATED}>28 December 2026</time>.
          </p>
        </Section>

        <ClosingCta
          title="Tell us what you make"
          text="Send a photo of your stock register or a recent batch sheet. We will tell you which part is worth putting in software first."
          message={MESSAGE}
        />
      </ServicePage>
    </>
  )
}
