import SEO from '../components/SEO'
import WorkStage from '../components/service/WorkStage'
import {
  BuyerQuestions, ClosingCta, DetailRows, Faq, PriceRows, Quotes, Section, ServiceHero, ServicePage, Steps, TextLink,
} from '../components/service/ServiceBlocks'
import { serviceSchema } from '../components/service/schema'

// Only features that exist in Zevika E-Commerce or BloomTale are listed as built.
// Prices come from /website-development-cost-mumbai, the single price source.
const PATH = '/ecommerce-website-development-mumbai'
const UPDATED = '2027-01-01'
const MESSAGE = 'Hi, I need an online store. I sell: '

const WORK = [
  {
    tab: 'Perfume brand', client: 'Zevika E-Commerce', color: '#5C0F24', time: '5 weeks', to: '/project/zevika-ecommerce',
    desktop: 'zevika', phone: 'zevika', alt: 'Zevika Fragrances online store home page showing its perfume range',
    text: 'Orders used to come in by message. Now customers filter the perfumes, log in with a WhatsApp code, use coupons and pay through Razorpay or cash on delivery.',
  },
  {
    tab: 'Flowers and gifts', client: 'BloomTale', color: '#E9C4CD', time: '4 weeks', to: '/project/bloomtale',
    desktop: 'bloomtale', alt: 'BloomTale flower shop page showing four bestselling bouquets with prices',
    text: 'Orders on phone calls and WhatsApp were slow and easy to get wrong. The store checks the delivery pin code, takes the order and lets the customer follow it.',
  },
]

const PRICES = [
  ['Monthly plan', 'Start selling without a big payment on day one. We go through what is included on a call.', 'From ₹3,000 a month', 'Agreed in the quote'],
  ['Custom online store', 'Your own design, catalogue, cart, online payments and order management.', 'From ₹30,000', '4 – 5 weeks'],
]

const FEATURES = [
  ['Finding the product', 'Search, categories and filters, so a customer on a phone reaches the right item in a few taps.'],
  ['Trusting the product', 'Large photos, sizes, reviews, stock status and the delivery charge, all shown before checkout.'],
  ['Checking delivery', 'The customer enters a pin code and sees at once if you deliver there.'],
  ['Logging in without a password', 'A code on WhatsApp is enough. Customers do not have to create and remember a password.'],
  ['Paying', 'UPI, cards and netbanking through Razorpay, plus cash on delivery if you offer it.'],
  ['Coming back', 'Coupons, gift vouchers, reward coins, wishlist and past orders in the customer’s account.'],
]

const STEPS = [
  ['List what you sell', 'You share your products, prices, photos and where you deliver. Even an Excel sheet or a WhatsApp catalogue works.'],
  ['Agree the price', 'You get the pages, features, price and date in writing before we start.'],
  ['Build and test', 'You see the store every week and place test orders yourself, on your own phone.'],
  ['Go live', 'We connect payments, show you how to add products and handle orders, and fix bugs in our work free for 30 days.'],
]

const RUNNING = [
  ['Payment gateway', 'Razorpay keeps a small part of each online payment. Check its current rate before you fix your prices.'],
  ['Domain and hosting', 'Paid every year or month. Ask us to list both in the quote so there is no surprise later.'],
  ['Packing and courier', 'On a low-priced product this can cost more than everything else. Decide early if the customer pays it or you do.'],
  ['Returns and failed deliveries', 'More common with cash on delivery. A small discount for paying online can bring them down.'],
  ['Maintenance', 'Updates and new features after the first 30 days are quoted separately.'],
]

const QUESTIONS = [
  [
    'Is Shopify enough for me?',
    'Shopify is quick to start and a fair choice for a simple catalogue. You pay a monthly fee as long as the store runs, and special features often need paid apps.',
    'if a Shopify store covers your needs, we will say so. A custom store makes sense when you want your own design and checkout, or a link to your billing and stock.',
  ],
  [
    'Can I manage the store myself?',
    'You should not have to call a developer to change a price or mark something out of stock.',
    'yes. We show you how to handle products, prices and orders before the store goes live.',
  ],
  [
    'Who will bring the customers?',
    'A new store has no visitors on day one. Anyone who promises orders just for building it is not being honest with you.',
    'mostly you, at first, through Instagram, WhatsApp and the customers you already have. We make the store fast and readable for Google, so search can help over time.',
  ],
]

const FAQS = [
  ['How much does an ecommerce website cost in Mumbai?', 'With us you can start on a monthly plan from ₹3,000 a month, or get a custom online store from ₹30,000. The design, number of product options and connections to courier or stock software change the price.'],
  ['How long does it take to build an online store?', 'The two stores we have delivered took 4 weeks (BloomTale) and 5 weeks (Zevika). It goes faster when your product photos, prices and policies are ready.'],
  ['Which payment methods can customers use?', 'UPI, cards and netbanking through Razorpay, and cash on delivery if you want it. Zevika uses both.'],
  ['What do I need before I can take online payments?', 'A bank account and business details for Razorpay, plus pages for terms, privacy, refunds, delivery and contact on your website. We tell you what each page must cover.'],
  ['Can customers log in with WhatsApp?', 'Yes. On Zevika’s store a customer enters a mobile number and gets a code on WhatsApp. There is no password to forget.'],
  ['Can the store connect to my billing and stock?', 'It can be planned that way, and it is quoted with the store. We have built both an online store and a billing system for the same client, so we know what each side needs.'],
  ['Do you build ecommerce websites for brands outside Mumbai?', 'Yes. Our office is in Agripada, Mumbai, and we work with brands across Maharashtra and the rest of India over calls and WhatsApp.'],
  ['Can you add a shop to my existing website?', 'Often yes. Send us the link. Sometimes adding a shop is easy, and sometimes a new store costs less than changing the old site. We will tell you which.'],
]

export default function EcommerceWebsiteDevelopmentMumbai() {
  return (
    <>
      <SEO
        title="Ecommerce Website Development Company in Mumbai | CH Digital"
        description="Ecommerce websites for Mumbai brands: from ₹3,000 a month, or a custom store from ₹30,000. See two real stores with UPI, COD and WhatsApp login, built in 4 – 5 weeks."
        keywords="ecommerce website development company in mumbai, ecommerce website development in mumbai, online store development mumbai"
        canonicalPath={PATH}
        schema={serviceSchema({
          path: PATH,
          name: 'Ecommerce Website Development Company in Mumbai',
          serviceType: 'Ecommerce Website Development',
          description: 'Online stores for Mumbai brands with UPI, card and cash on delivery payments. From ₹3,000 a month, or ₹30,000 for a custom store.',
          updated: UPDATED,
          faqs: FAQS,
        })}
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Ecommerce Development Mumbai', path: PATH }]}
      />
      <ServicePage>
        <ServiceHero title="Ecommerce website development company in Mumbai" message={MESSAGE} secondary={['See prices', '#prices']}>
          <p>
            CH Digital Solutions is an ecommerce website development company in Mumbai. We build online stores that are
            easy to buy from, with UPI and cash on delivery. The price is fixed, and the store is yours.
          </p>
        </ServiceHero>

        <div className="mt-12 md:mt-16">
          <WorkStage prompt="What do you sell?" items={WORK} />
        </div>

        <Section id="prices" title="What an ecommerce website costs" intro="Two ways to start. You can begin with the first and move to the second when orders grow.">
          <PriceRows items={PRICES} />
          <p className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-[var(--text-secondary)]">
            For what pushes the price up, read <TextLink to="/blog/cost-of-ecommerce-app-development-mumbai">what an e-commerce website or app costs in Mumbai</TextLink>.
          </p>
        </Section>

        <Section side title="What a customer needs before they buy" intro="Every item here is running in a store we built.">
          <DetailRows items={FEATURES} />
        </Section>

        <Section title="How we build your ecommerce website">
          <Steps items={STEPS} />
        </Section>

        <Section side title="Costs after launch" intro="The website is only one part of selling online. Plan for these too.">
          <DetailRows items={RUNNING} />
        </Section>

        <Section title="What the store owners say">
          <Quotes
            items={[
              { quote: 'The website turned out even better than expected. The design is clean, modern, and professional, with smooth navigation and a great user experience.', by: 'Founder, Zevika Fragrances', color: '#5C0F24', ink: '#FFF1F4' },
              { quote: 'The website they built perfectly captures our brand and our customers love the shopping experience.', by: 'BloomTale', color: '#E9C4CD', ink: '#3A1420' },
            ]}
          />
        </Section>

        <Section title="Three honest answers before you start">
          <BuyerQuestions items={QUESTIONS} />
        </Section>

        <Section side title="Common questions">
          <Faq items={FAQS} />
          <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Read more: <TextLink to="/how-to-build-ecommerce-website">how to build an e-commerce website</TextLink>,{' '}
            <TextLink to="/inventory-billing-software-development">billing and stock software</TextLink>,{' '}
            <TextLink to="/whatsapp-automation">WhatsApp order updates</TextLink> and{' '}
            <TextLink to="/website-development-company-mumbai">business websites</TextLink>. Page checked on{' '}
            <time dateTime={UPDATED}>1 January 2027</time>.
          </p>
        </Section>

        <ClosingCta
          title="Tell us what you sell"
          text="Send your Instagram page, WhatsApp catalogue or a few product photos. We will suggest the simplest store that fits and tell you the price."
          message={MESSAGE}
        />
      </ServicePage>
    </>
  )
}
