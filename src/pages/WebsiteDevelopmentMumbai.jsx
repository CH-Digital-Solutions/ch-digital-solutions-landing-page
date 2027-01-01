import SEO from '../components/SEO'
import WorkStage from '../components/service/WorkStage'
import {
  BuyerQuestions, ClosingCta, DetailRows, Faq, PriceRows, Quotes, Section, ServiceHero, ServicePage, Steps, TextLink,
} from '../components/service/ServiceBlocks'
import { serviceSchema } from '../components/service/schema'
import { GOOGLE_REVIEWS_URL } from '../components/service/contact'

// Every claim here must be backed by a delivered project, the Terms page or the
// pricing page (/website-development-cost-mumbai is the single price source).
const PATH = '/website-development-company-mumbai'
const UPDATED = '2027-01-01'
const MESSAGE = 'Hi, I need a website for my business. My business is: '

const WORK = [
  {
    tab: 'Preschool', client: 'Chhota School', color: '#F3CF6B', time: '4 weeks', to: '/project/chhota-school',
    desktop: 'chhota-school', phone: 'chhota-school', alt: 'Chhota School preschool website home page with a Book a School Visit button',
    text: 'Parents had to call or visit just to ask basic questions. Now they read about each class, look at campus photos and book a school visit from the website.',
  },
  {
    tab: 'Coaching classes', client: 'Muntazar Classes', color: '#0B4A3C', time: '4 weeks', to: '/project/muntazar-classes',
    desktop: 'muntazar', phone: 'muntazar', alt: 'Muntazar Classes coaching institute website home page with a Book Free Demo button',
    text: 'This Govandi institute has taught since 2008 but had nowhere online to show its results. The website puts toppers, courses and a free demo form in front of parents.',
  },
  {
    tab: 'Beauty services', client: 'Glamique by ST', color: '#CDB9A6', time: '4 weeks', to: '/project/glamique-by-st',
    desktop: 'glamique', phone: 'glamique', alt: 'Glamique by ST at-home beauty website home page with a Book a Service button',
    text: 'Clients choose a treatment, pick a date and time and request a home visit, without ten messages back and forth.',
  },
  {
    tab: 'Online store', client: 'Zevika E-Commerce', color: '#5C0F24', time: '5 weeks', to: '/project/zevika-ecommerce',
    desktop: 'zevika', phone: 'zevika', alt: 'Zevika Fragrances online store home page showing its perfume range',
    text: 'Orders used to come in by message. Now customers browse the perfumes, log in with a WhatsApp code and pay online through Razorpay.',
  },
]

const PRICES = [
  ['Business website', 'Your services, photos, location and an enquiry button. For shops, clinics, classes, schools and service businesses.', '₹10,000 – ₹15,000', 'About 4 weeks'],
  ['Online store on a monthly plan', 'Start selling online without a big payment on day one.', 'From ₹3,000 a month', 'Agreed in the quote'],
  ['Custom online store', 'Your own design, catalogue, online payments and order management.', 'From ₹30,000', '4 – 5 weeks'],
  ['Web application', 'Logins, dashboards or bookings, where people sign in and see their own data.', '₹40,000 – ₹60,000', '6 – 8 weeks'],
]

const INCLUDED = [
  ['Made for the phone first', 'Many of your customers will open the site on a phone, so we design that screen first and the laptop screen after it.'],
  ['One clear next step', 'Call, WhatsApp, book or buy. Every page leads to the one action that brings you business.'],
  ['Ready for Google', 'Proper page titles and headings, business details Google can read, and pages light enough to open fast on mobile data.'],
  ['Design and development together', 'The people who design your site also build it. What you approve is what goes live.'],
  ['30 days of free fixes', 'If something we built breaks in the first 30 days after launch, we fix it free. It is written in our terms.'],
  ['It belongs to you', 'After the final payment the website and its code are yours. You can host it anywhere and give it to any developer.'],
]

const STEPS = [
  ['Talk', 'Tell us what you sell, who buys it and what you want visitors to do. A phone call is enough, or visit our office.'],
  ['Fixed quote', 'You get the pages, price and delivery date in writing. Work starts only after you say yes.'],
  ['Design and build', 'You see the real site every week and tell us what to change while changing it is still easy.'],
  ['Launch', 'We put the site live, show you how it works and stay on call for fixes.'],
]

const QUESTIONS = [
  [
    'Can I open a website you made, on my own phone?',
    'Screenshots hide slow pages and broken buttons. Open two or three of their live sites on mobile data, not office Wi-Fi, and try to send an enquiry.',
    <>yes. Start with <a className="font-medium underline underline-offset-4" href="https://glamiquebyst.com/" target="_blank" rel="noopener">glamiquebyst.com</a> and <a className="font-medium underline underline-offset-4" href="https://zevika.in/" target="_blank" rel="noopener">zevika.in</a>.</>,
  ],
  [
    'If I leave you next year, what do I take with me?',
    'If the domain, hosting or code sits in the company’s name, moving away can mean starting again from zero. Ask before you pay, not after.',
    'the website and its code are yours after the final payment.',
  ],
  [
    'What will I pay after the website is live?',
    'A low first price can hide yearly charges. Every website has a domain, hosting and some upkeep, so ask for each amount.',
    'maintenance is quoted separately, so you only pay for the support you use. Ask us to list the domain and hosting in the same quote.',
  ],
  [
    'Is the price fixed before work starts?',
    '“We will see as we go” usually ends in a bigger bill. You should know the pages, the price and the date before the first payment.',
    'yes, all three are in the written quote.',
  ],
  [
    'Can you make me number one on Google?',
    'This is a trick question. Nobody controls Google, so anyone who promises first place is guessing with your money.',
    'no. We build the site so Google can read it and people enjoy using it. Climbing the results after that takes reviews, useful content and time.',
  ],
]

const INSTEAD = [
  ['You retype the same data in Excel every day', <>You need software, not a website. See <TextLink to="/custom-software-development-mumbai">custom software development</TextLink>.</>],
  ['Stock, bills and udhaar are in different registers', <>One system can hold all three. See <TextLink to="/erp-software-development-mumbai">ERP software</TextLink>.</>],
  ['You answer the same WhatsApp questions all day', <>Automatic replies can do that part. See <TextLink to="/whatsapp-automation">WhatsApp automation</TextLink>.</>],
  ['Customers will use it every day on their phone', <>An app may suit you better. See <TextLink to="/mobile-app-development-mumbai">mobile app development</TextLink>.</>],
]

const FAQS = [
  ['How much does a website cost in Mumbai?', 'With us, a business website costs ₹10,000 – ₹15,000. An online store starts at ₹3,000 a month, or ₹30,000 for a custom store. Web applications usually cost ₹40,000 – ₹60,000. The number of pages, custom design, logins and payment connections change the price.'],
  ['Do you make affordable websites for small businesses?', 'Yes. Most small shops, clinics and classes need our ₹10,000 – ₹15,000 business website, not a big custom project. To keep the bill low, start with the pages your customers ask for, bring your own photos and text, and add more later.'],
  ['How long does it take to build a website?', 'About 4 weeks for a business website. Our online stores took 4 to 5 weeks, and web applications take 6 to 8 weeks. It goes faster when your photos, text and feedback reach us on time.'],
  ['Do you do web design as well as web development?', 'Yes. We are a web design and web development company in Mumbai. We plan the pages, design the screens and write the code ourselves, so you do not need a separate web designer and developer.'],
  ['Can you redesign my old website?', 'Yes. Send us the link on WhatsApp. We will tell you what is worth keeping, what should change and what it will cost.'],
  ['What do you need from me to start?', 'Your logo, photos of your work or shop, a list of your services with prices if you show them, and your contact details. If some of it is missing, tell us and we will plan around it.'],
  ['Do you work outside South Mumbai?', 'Yes. Our office is in Agripada, near Mumbai Central and Byculla, and we work with businesses across Mumbai, the rest of Maharashtra and India over calls and WhatsApp. For example, we built the website of Chhota School, a preschool in Surat.'],
  ['What happens if something breaks after launch?', 'For 30 days after launch we fix bugs in our work free. After that you can take a maintenance plan, which is quoted separately, or call us when you need a change.'],
]

export default function WebsiteDevelopmentMumbai() {
  return (
    <>
      <SEO
        title="Website Development Company in Mumbai | Design & Build"
        description="Website design and development for Mumbai schools, classes, salons and shops. Fixed quote, live in about 4 weeks, and you own it. See real client sites."
        keywords="website development company in mumbai, web development company in mumbai, website design company in mumbai"
        canonicalPath={PATH}
        schema={serviceSchema({
          path: PATH,
          name: 'Website Development Company in Mumbai',
          serviceType: 'Website Development',
          description: 'Website design and development for Mumbai businesses. Business websites cost ₹10,000 – ₹15,000 and take about 4 weeks.',
          updated: UPDATED,
          faqs: FAQS,
        })}
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Website Development Mumbai', path: PATH }]}
      />
      <ServicePage>
        <ServiceHero title="Website development company in Mumbai" message={MESSAGE} secondary={['See prices', '#prices']}>
          <p>
            CH Digital Solutions is a website design and development company in Mumbai. We build websites that turn
            visitors into calls, bookings and orders, for a fixed price.
          </p>
        </ServiceHero>

        <div className="mt-12 md:mt-16">
          <WorkStage prompt="What do you run?" items={WORK} />
        </div>

        <Section id="prices" title="What a website costs with us" intro="These are the prices our projects land in. Your exact quote comes in writing before work starts.">
          <PriceRows items={PRICES} />
          <p className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-[var(--text-secondary)]">
            More pages, a fully custom design, logins and payment connections raise the price. The{' '}
            <TextLink to="/website-development-cost-mumbai">website cost guide</TextLink> explains each one.
          </p>
        </Section>

        <Section side title="What our website design and development includes" intro="The same six things, whether you order five pages or a full online store.">
          <DetailRows items={INCLUDED} />
        </Section>

        <Section title="How we work">
          <Steps items={STEPS} />
        </Section>

        <Section title="What clients said about their websites">
          <Quotes
            items={[
              { quote: 'The website turned out even better than expected. The design is clean, modern, and professional, with smooth navigation and a great user experience. The team understood my requirements perfectly and paid attention to every little detail.', by: 'Founder, Zevika Fragrances', color: '#5C0F24', ink: '#FFF4EE' },
              { quote: 'Our new website perfectly represents the legacy and standards of Muntazar Classes. Parents and students from across Govandi can now easily learn about our faculty, view topper achievements, and connect with us online.', by: 'Prof. Farman Raza Syed, Founder and Director, Muntazar Classes', color: '#0B4A3C', ink: '#F1FBF7' },
            ]}
          />
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            Read our reviews on Google
          </a>
        </Section>

        <Section
          title="Five questions to ask any website company in Mumbai"
          intro="Mumbai has hundreds of web design and web development companies, and most of their websites say the same thing. These questions show you the difference. Ask us too."
        >
          <BuyerQuestions items={QUESTIONS} />
        </Section>

        <Section side title="When a website is not what you need" intro="Sometimes the honest answer is something else. If one of these sounds like you, start there.">
          <DetailRows items={INSTEAD} />
        </Section>

        <Section side title="Common questions">
          <Faq items={FAQS} />
          <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Read more about websites for <TextLink to="/website-for-coaching-classes">coaching classes</TextLink>,{' '}
            <TextLink to="/school-website-development">schools</TextLink>,{' '}
            <TextLink to="/salon-booking-website-development">salons</TextLink> and{' '}
            <TextLink to="/ecommerce-website-development-mumbai">ecommerce websites</TextLink>, or our guides on{' '}
            <TextLink to="/blog/clinic-website-guide">what a clinic website needs</TextLink> and{' '}
            <TextLink to="/react-vs-wordpress-for-startups">choosing React or WordPress</TextLink>. You can also read{' '}
            <TextLink to="/about">about our company</TextLink>. Prices checked on{' '}
            <time dateTime={UPDATED}>1 January 2027</time>.
          </p>
        </Section>

        <ClosingCta
          title="Tell us what your business does"
          text="Send one message with your business name and what you want the website to do. We will reply with questions, then a price and a date."
          message={MESSAGE}
        />
      </ServicePage>
    </>
  )
}
