import SEO from '../components/SEO'
import WorkStage from '../components/service/WorkStage'
import {
  BuyerQuestions, ClosingCta, DetailRows, Faq, PriceRows, Section, ServiceHero, ServicePage, Steps, TextLink,
} from '../components/service/ServiceBlocks'
import { serviceSchema } from '../components/service/schema'

// The projects shown here are phone-first web systems, not store apps, and the
// page says so. Add a store app as proof only when its listing can be linked.
// Store fees checked on support.google.com and developer.apple.com, 28 Dec 2026.
const PATH = '/mobile-app-development-mumbai'
const UPDATED = '2026-12-28'
const MESSAGE = 'Hi, I need a mobile app. It is for: '

const WORK = [
  {
    tab: 'For my own work', client: 'Zevika', color: '#D6DEF7', time: '6 weeks', to: '/project/zevika',
    phone: 'zevika-stock', alt: 'Zevika stock screen on a phone, showing each perfume and how many bottles are left',
    text: 'The owner of a perfume business bills, checks stock and follows up udhaar from a phone. It opens in the browser, so there is nothing to install.',
  },
  {
    tab: 'For my staff', client: 'MindSeeds Tutorials', color: '#20264D', time: '8 weeks', to: '/project/mindseeds-tutorials',
    desktop: 'mindseeds', phone: 'mindseeds', alt: 'MindSeeds dashboard showing students by branch and the daily attendance summary',
    text: 'Staff mark attendance and note fees on a phone, and the owner sees every branch on a computer. Both use one web system.',
  },
]

const CHOICES = [
  ['A website', 'Best when people visit once in a while to see your services, prices or location. It costs the least and Google can show it.'],
  ['A web app', 'Best for staff and owners. It opens from a link on any phone or computer, changes reach everyone at once, and there is no store approval.'],
  ['An Android and iPhone app', 'Best when customers come back every week, or when you need notifications, the camera or work without internet.'],
]

const PRICES = [
  ['Web app for a phone', 'One job done well, such as billing, booking or attendance.', '₹40,000 – ₹60,000', 'About 6 weeks'],
  ['Android and iPhone app', 'Priced after we agree the screens, logins, payments and notifications.', 'Quoted for you', 'Agreed in the quote'],
]

const EXTRA = [
  ['Google Play account', 'US$25, paid once. The account should be in your name, not ours.'],
  ['Apple developer account', 'US$99 every year, for as long as the app is on the App Store.'],
  ['Testing before Google Play', 'A new personal account must run a test with at least 12 people for 14 days in a row. Add this to your launch date.'],
  ['Server and messages', 'The app needs a server for its data. OTP messages and maps can also have a charge for each use.'],
  ['Updates', 'Android and iPhone change every year, so an app needs regular upkeep. We quote it separately after the first 30 days.'],
]

const STEPS = [
  ['Pick the one main job', 'You tell us who will open the app and what they must finish in it. We remove what can wait.'],
  ['See the screens', 'You check the screens on your phone before any code is written, and get the price and date in writing.'],
  ['Build and try it', 'You use a working version while we build, so changes are found early.'],
  ['Put it in the stores', 'We prepare the listing, photos and privacy details with you. Google and Apple take the final decision.'],
]

const QUESTIONS = [
  [
    'Do I really need an app?',
    'People do not install an app they will use twice a year. An app nobody installs is the most expensive kind of website.',
    'if a website or web app will do the job, we will tell you, even though it is a smaller order for us.',
  ],
  [
    'Whose name is the app in?',
    'If the developer publishes it in their own account, moving to someone else later is slow and needs their help.',
    'yours. The store accounts are opened in your name, and the code belongs to you once the work is paid for.',
  ],
  [
    'Can I see your work first?',
    'Ask every company for something you can open and use, not only pictures.',
    'yes. The two systems on this page are web apps made for phones. Our online stores and websites are live, and you can open them from the projects page.',
  ],
]

const FAQS = [
  ['How much does mobile app development cost in Mumbai?', 'With us a web app that works on phones usually costs ₹40,000 – ₹60,000. An Android and iPhone app is quoted after a requirement call, because logins, payments, notifications and the number of screens change the price.'],
  ['How long does it take to build a mobile app?', 'Our phone-friendly business systems took 6 to 8 weeks. A store app also needs time for testing and approval by Google and Apple, so we give you a date after we agree the screens.'],
  ['Can one app work on both Android and iPhone?', 'Yes. With a tool like React Native, most of the code is shared between the two, so you do not pay for two separate apps. Some apps that lean heavily on the phone’s hardware are still better built separately.'],
  ['Will you put the app on the Play Store and App Store?', 'Yes, we prepare the listing and submit it with you. Approval is decided by Google and Apple, so no developer can promise it on the first try.'],
  ['Can you turn my website into an app?', 'Often the server and data can be reused, which saves work. Apple may reject an app that only shows a website, so the app should do something the site cannot.'],
  ['Do you look after the app after launch?', 'Bugs in our work are fixed free for 30 days. After that, updates and new features are quoted separately.'],
]

export default function MobileAppDevelopmentMumbai() {
  return (
    <>
      <SEO
        title="Mobile App Development Company in Mumbai | CH Digital"
        description="Do you need a store app or a web app? See what each costs, the Google and Apple fees, and phone-first systems we built for Mumbai businesses in 6 – 8 weeks."
        keywords="mobile app development company in mumbai, mobile app development mumbai, android app development mumbai, web app development mumbai"
        canonicalPath={PATH}
        schema={serviceSchema({
          path: PATH,
          name: 'Mobile App Development Company in Mumbai',
          serviceType: 'Mobile App Development',
          description: 'Android and iPhone apps, and web apps made for phones, for businesses in Mumbai.',
          updated: UPDATED,
          faqs: FAQS,
        })}
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Mobile App Development Mumbai', path: PATH }]}
      />
      <ServicePage>
        <ServiceHero title="Mobile app development company in Mumbai" message={MESSAGE} secondary={['See the cost', '#cost']}>
          <p>
            We build apps for your customers and your staff. First we help you decide if you need an app in the stores, or
            a web app that opens from a link and costs less.
          </p>
        </ServiceHero>

        <div className="mt-12 md:mt-16">
          <WorkStage prompt="Who will use it?" items={WORK} />
        </div>

        <Section side title="Website, web app or store app?" intro="Most of the cost is decided here, so choose this first.">
          <DetailRows items={CHOICES} />
        </Section>

        <Section id="cost" title="What it costs" intro="You get a fixed price and a date in writing before work starts, and you pay in stages.">
          <PriceRows items={PRICES} />
          <p className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-[var(--text-secondary)]">
            See <TextLink to="/website-development-cost-mumbai">all our prices</TextLink>, or read{' '}
            <TextLink to="/blog/cost-of-ecommerce-app-development-mumbai">what a shopping app costs</TextLink>.
          </p>
        </Section>

        <Section side title="Costs other than the app" intro="Most of these are not paid to us. Ask any developer about them before you sign.">
          <DetailRows items={EXTRA} />
        </Section>

        <Section title="How we build it">
          <Steps items={STEPS} />
        </Section>

        <Section title="Three things to ask before you pay">
          <BuyerQuestions items={QUESTIONS} />
        </Section>

        <Section side title="Common questions">
          <Faq items={FAQS} />
          <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Read more: <TextLink to="/custom-software-development-mumbai">custom software</TextLink>,{' '}
            <TextLink to="/ecommerce-website-development-mumbai">online stores</TextLink>,{' '}
            <TextLink to="/erp-software-development-mumbai">ERP software</TextLink>,{' '}
            <TextLink to="/blog/ultimate-guide-to-custom-software">how a software project runs</TextLink> and{' '}
            <TextLink to="/projects">our projects</TextLink>. Store fees and rules checked on{' '}
            <time dateTime={UPDATED}>28 December 2026</time>.
          </p>
        </Section>

        <ClosingCta
          title="Tell us what the app should do"
          text="One or two lines are enough. We will tell you if it should be a website, a web app or a store app, and what it will cost."
          message={MESSAGE}
        />
      </ServicePage>
    </>
  )
}
