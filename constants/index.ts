import {
  IconChartInfographic,
  IconMathSymbols,
  IconTimeDuration45,
  IconTimeline,
  IconHourglass,
  IconTarget,
  IconTrendingUp,
  IconStairsUp,
  IconCash,
  IconBuildingBank,
  IconPercentage,
} from '@tabler/icons-react';

export const navlinks = [
  {
    id: crypto.randomUUID(),
    label: 'Home',
    href: '/',
  },
  {
    id: crypto.randomUUID(),
    label: 'About Us',
    href: '/about-us',
  },
  {
    id: crypto.randomUUID(),
    label: 'Planning',
    href: '/#planning',
  },
  {
    id: crypto.randomUUID(),
    label: 'Services',
    href: '/#services',
  },
  {
    id: crypto.randomUUID(),
    label: 'Calculators',
    href: '/#calculators',
  },
  {
    id: crypto.randomUUID(),
    label: 'Blogs',
    href: '/blogs',
  },
  {
    id: crypto.randomUUID(),
    label: 'FAQs',
    href: '/#faqs',
  },
];

export const footerLinks = {
  products: [
    {
      id: crypto.randomUUID(),
      label: 'Mutual Funds',
      href: '#',
    },
    {
      id: crypto.randomUUID(),
      label: 'Life and Health Insurance',
      href: '#',
    },
    {
      id: crypto.randomUUID(),
      label: 'Corporate FDs, Bonds and NCDs',
      href: '#',
    },
    {
      id: crypto.randomUUID(),
      label: 'Estate Planning',
      href: '#',
    },
    {
      id: crypto.randomUUID(),
      label: 'GIFT City',
      href: '#',
    },
    {
      id: crypto.randomUUID(),
      label: 'Goal Based Financial Planning',
      href: '#',
    },
  ],
  contactUs: [
    {
      id: crypto.randomUUID(),
      label: '+91 7305953668',
      href: '+91 7305953668',
    },
    {
      id: crypto.randomUUID(),
      label: 'ascentwealth.invest@gmail.com',
      href: 'ascentwealth.invest@gmail.com',
    },
    {
      id: crypto.randomUUID(),
      label: 'Thoraipakkam, Chennai,Tamilnadu - 600097, India',
      href: '#',
    },
  ],
  followUs: [
    {
      id: crypto.randomUUID(),
      label: 'bi bi-facebook',
      href: 'https://www.facebook.com/ascentwealth.mf',
    },
    // {
    //   id: crypto.randomUUID(),
    //   label: 'bi bi-twitter-x"',
    //   href: '#',
    // },
    {
      id: crypto.randomUUID(),
      label: 'bi bi-instagram',
      href: 'https://www.instagram.com/ascent.wealth',
    },
    {
      id: crypto.randomUUID(),
      label: 'bi bi-youtube',
      href: 'https://www.youtube.com/channel/UC1KDPVsTcCbihC9xDcP-ZWQ/featured',
    },
    {
      id: crypto.randomUUID(),
      label: 'bi bi-whatsapp',
      href: 'https://api.whatsapp.com/send/?phone=919841013668&text&type=phone_number&app_absent=0',
    },
    {
      id: crypto.randomUUID(),
      label: 'bi bi-linkedin',
      href: 'https://www.linkedin.com/in/kannanrangaswamy-39761b8b/',
    },
  ],
  gallery: [
    {
      id: crypto.randomUUID(),
      label: '',
      href: '#',
    },
    {
      id: crypto.randomUUID(),
      label: '',
      href: '#',
    },
    {
      id: crypto.randomUUID(),
      label: '',
      href: '#',
    },
    {
      id: crypto.randomUUID(),
      label: '',
      href: '#',
    },
    {
      id: crypto.randomUUID(),
      label: '',
      href: '#',
    },
    {
      id: crypto.randomUUID(),
      label: '',
      href: '#',
    },
  ],
  useFullLinks: [
    {
      id: crypto.randomUUID(),
      label: 'Important Links',
      href: '/importantlinks',
    },
    {
      id: crypto.randomUUID(),
      label: 'Disclaimer',
      href: '/disclaimer',
    },
    {
      id: crypto.randomUUID(),
      label: 'Disclosure',
      href: '/disclosure',
    },
    {
      id: crypto.randomUUID(),
      label: 'Privacy Policy',
      href: '/privacy-policy',
    },
    {
      id: crypto.randomUUID(),
      label: 'SID/SAI/KIM',
      href: 'https://www.sebi.gov.in/filings/mutual-funds.html',
    },
    {
      id: crypto.randomUUID(),
      label: 'Code of Conduct',
      href: '/codeof_conduct.pdf',
    },
    {
      id: crypto.randomUUID(),
      label: 'SEBI Circulars',
      href: 'https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=1&ssid=7&smid=0',
    },
    {
      id: crypto.randomUUID(),
      label: 'AMFI Risk Factors',
      href: 'https://www.amfiindia.com/investor/knowledge-center-info?zoneName=riskInMutualFunds',
    },
  ],
};

export const stats = [
  {
    id: crypto.randomUUID(),
    label: 'Years Experience',
    value: 10,
    suffix: '+',
  },
  {
    id: crypto.randomUUID(),
    label: 'Families Advised',
    value: 100,
    suffix: '+',
  },
  {
    id: crypto.randomUUID(),
    label: 'Investment Solutions Offered',
    value: 15,
    suffix: '+',
  },
  {
    id: crypto.randomUUID(),
    label: 'Assets Under Management',
    value: 30,
    suffix: '+ Cr',
  },
  { id: crypto.randomUUID(), label: 'Countries Served', value: 8, suffix: '+' },
];

export const plannings = [
  {
    id: crypto.randomUUID(),
    category: 'Dream Planning',
    title: "It's Time To Begin Your Ascent!",
    details:
      "Ready to take control of your financial future? We help you transform dreams into actionable plans—whether it's buying a home, funding education, or retiring comfortably. Let's design a personalized strategy that works for your life.",
    tutorialLink: '/?contact=true',
    image: '/images/ascent2.jpeg',
    direction: 'left',
  },
  {
    id: crypto.randomUUID(),
    category: 'Smart Investing',
    title: 'Goal-Based Investments Planning',
    details:
      "Every rupee you invest should have a purpose. We guide you to set clear financial goals, understand your risk appetite, and choose investments that align with your timeline and needs. Because smart investing starts with knowing what you're working towards.",
    tutorialLink: '/?contact=true',
    image: '/images/goal-based.jpeg',
    direction: 'right',
    quote:
      "Every pound is a seedling. Invest your seedlings to create a tree. Re-invest your seedlings to grow a forest",
    quoteAuthor: "George Choy",
  },
  {
    id: crypto.randomUUID(),
    category: 'Peace of Mind',
    title: 'Client Risk Profile',
    quote: "Successful investing is about managing risk, not avoiding it",
    quoteAuthor: "Ben Graham",
    details:
      "Feeling uncertain about the right investment moves? Our personalized risk profiling takes the guesswork out of the equation. We help you find that sweet spot between your goals, your comfort level, and what's realistic for your situation. No jargon, just clarity.",
    tutorialLink: '/?contact=true',
    image: '/images/risk-profiling.jpeg',
    direction: 'left',
  },
];
export const services: {
  id: string;
  title: string;
  subtitle: string;
  description: string[];
  cover: string;
  quote: string;
  href?: string;
}[] = [
  {
    id: crypto.randomUUID(),
    title: 'Mutual and SIF',
    subtitle: 'Salutations from Ascent Wealth!',
    href: '/mutual-funds-sif',
    description: [
      `At Ascent Wealth, we are dedicated to providing you with individualized assistance and services support as you navigate the world of mutual funds and Specialised Investment Funds (SIF).`,
      `The smarter way to achieve higher returns and beat inflation will be investing in mutual funds through Systematic Investment Plan (SIP).`,
      `Equity Mutual Funds over a stretched period of years with flawless goal based financial plan gives us back inflation adjusted returns.`,
      `SIP is a way of investing through which Investors can be benefited by rupee cost averaging and power of compounding in the long term. There are benefits such as tax saving and other tax concessions available in investing through mutual funds.
      We provide regular updates on your investments and provide rapid and effective customer support throughout your investing journey with us. As your trusted Mutual Funds Distributor, Ascent Wealth can assist you with our long-term actionable solutions that will help you achieve targeted wealth and financial freedom.
      Mutual funds are the only investment option which provides you with the ability to invest across different asset classes with minimum to moderate to elevated risk depending upon your risk-taking ability.`,
    ],
    cover:
      '/images/services/mutual-funds-sif.jpg',
    quote: `"The big money is not in buying and selling, but in the waiting" - Charlie Munger`,
  },
  {
    id: crypto.randomUUID(),
    title: 'AIF',
    subtitle: 'Access to Advanced Investment Strategies!',
    href: '/aif',
    description: [
      `Alternative Investment Funds (AIFs) offer access to investment strategies and asset classes beyond traditional mutual funds, including private equity, private debt, venture capital, real assets, and structured opportunities.`,
      `An AIF is a privately pooled investment vehicle that collects funds from eligible investors and invests them according to a defined strategy under SEBI's AIF framework across Category I, Category II, and Category III.`,
      `For most AIF schemes, the general minimum investment is ₹1 crore per investor (with regulatory exceptions). Understand the categories, structures, tenure, liquidity, and risks before deciding whether an AIF belongs in your portfolio.`,
    ],
    cover:
      '/images/services/aif.jpg',
    quote: `"The big money is not in buying and selling, but in the waiting" - Charlie Munger`,
  },
  {
    id: crypto.randomUUID(),
    title: 'Portfolio Management Services',
    subtitle: 'Your portfolio. A defined investment mandate.',
    href: '/portfolio-management-services',
    description: [
      `Portfolio Management Services (PMS) are investment services offered by SEBI-registered portfolio managers. Unlike a mutual fund, where investors hold units in a pooled scheme, a PMS client holds a separately managed portfolio of securities in their own account, according to the agreed mandate.`,
      `Available across Discretionary, Non-discretionary, and Advisory models, PMS provides a personalised investment structure with portfolio-level reporting and disclosures.`,
      `SEBI's general minimum investment requirement for PMS is ₹50 lakh per client in funds or securities. Understand the approach, concentration, fees, and risks before deciding whether PMS fits your financial plan.`,
    ],
    cover:
      '/images/services/pms.jpg',
    quote: `"The big money is not in buying and selling, but in the waiting" - Charlie Munger`,
  },
  {
    id: crypto.randomUUID(),
    title: 'GIFT City: India’s Global Investment Gateway',
    subtitle: 'Connecting Resident Indians & NRIs to Worldwide Wealth Opportunities',
    href: '/gift-city',
    description: [
      `GIFT City (Gujarat International Finance Tec‑City) is India’s first and only International Financial Services Centre (IFSC) — a globally benchmarked financial zone that operates in foreign currency, enjoys a favorable tax regime, and is regulated by a single unified authority (IFSCA).  It effectively functions as an onshore–offshore bridge, enabling seamless outbound and inbound capital flows.`,
      `GIFT City in India serves as a modern, globally aligned financial zone enabling both outbound and inbound investment flows.`,
      `For resident Indians, it opens access to global markets through USD-denominated mutual funds, ETFs, and alternative investments — without the complexity of offshore accounts. For NRIs and foreign investors, it provides a tax-efficient, regulator-friendly gateway to invest in India’s equity, debt, infrastructure, and private markets using familiar international structures. With unified regulation, foreign currency operations, and a favorable tax regime, GIFT City is rapidly becoming India’s premier platform for cross-border wealth creation.`,
      `🚀 Outbound Investment Opportunities for Resident Indians`,
      `Outbound investing refers to Indian residents deploying capital into global markets through GIFT City structures`,
      `Why GIFT City is attractive for outbound flows`,
      `• Global access without offshore accounts — Residents can invest in US, European, and global equities without opening foreign brokerage accounts`,
      `• USD‑denominated funds — Investments and returns remain in USD, improving transparency and reducing INR volatility`,
      `• LRS-enabled — Residents can invest up to USD 250,000/year via the Liberalized Remittance Scheme`,
      `• Favorable tax treatment — Long-term capital gains taxed at 12.5% after 24 months for many products`,
      `🌏 Inbound Investment Opportunities for NRIs & Foreign Investors`,
      `Inbound investing refers to NRIs or foreign investors deploying capital into India through GIFT City vehicles.`,
      `Why GIFT City is attractive for inbound flows`,
      `• USD-based investing into India — NRIs can invest in India without converting to INR`,
      `• Simplified KYC — In many cases, NRIs do not need an Indian PAN`,
      `• Full repatriation — Investments and returns can be repatriated in foreign currency.`,
      `• Unified regulation — IFSCA consolidates RBI, SEBI, IRDAI, and PFRDA powers, reducing compliance complexity.`,
      `• 10-year tax holiday for eligible IFSC entities, plus exemptions from GST, STT, CTT, and stamp duty`,
      `The Value Proposition`,
      `GIFT City enables globally diversified investing for Indians and globally simplified India investing for NRIs — all within a modern, tax-efficient, internationally aligned financial ecosystem.`
    ],
    cover:
      '/images/services/gift-city.jpg',
    quote: `"The fundamental law of investing is the uncertainty of the future" - Peter L. Bernstein`,
  },
  {
    id: crypto.randomUUID(),
    title: 'Fixed Income',
    subtitle: 'An alternative to Traditional Investments!',
    description: [
      `We at Ascent Wealth recognize the value of steady and dependable investment options including Corporate FDs, Bonds, NCDs, and Loan Against Securities (LAS). To protect your money, we handpick reliable businesses with a proven track record.`,
      `We suggest clients Debt funds which are schemes with an investment objective that limits the fund house to investments in debt securities like Treasury Bills, Government securities, Bonds and Debentures etc.`,
      `It comprises of interest income and capital appreciation, due to changes in market dynamics.
      Debt funds are minimal risk profile funds that seek to generate fixed current income to investors.
      While we strive to reduce risks for our investors, we also strive to provide diversity, active credit risk management, and liquidity.`,
      `Loan Against Securities`,
      `• A Loan Against Securities (LAS) in India is a secured borrowing facility where you pledge your financial assets as collateral to a Bank or Non-Banking Financial Company (NBFC) in exchange for instant liquidity without selling your investments.`,
      `• Assets that can be pledged: You can leverage listed equity shares, equity or debt mutual funds, insurance policies, and corporate bonds`,
      `• Loan-to-Value (LTV) Caps: You can generally borrow up to 50% of the value for equity shares and up to 80%–90% for debt instruments or mutual funds`,
      `• Retained Ownership: You continue to own the assets, meaning you still receive all dividends, bonuses, and compounding growth while the assets are pledged.`,
    ],
    cover:
      '/images/services/fixed-income.jpg',
    quote: `"When it's obvious that the goals cannot be reached, don't adjust the goals, adjust the action steps" - Confucius`,
  },
  {
    id: crypto.randomUUID(),
    title: 'Insurance',
    subtitle: 'Secure the future of your loved ones!',
    href: '/insurance',
    description: [
      `At Ascent Wealth, we remain committed to serve families with Life and Health Insurance covers to protect them from hard times as these are a compulsory choice to insulate from unknown risks.`,
      `We are dedicated to delivering both life and health Insurance protection and serving customers in their hard times these become a perfect choice for your family's health and wellness coupled with strong social relevance by securing our customers' financial future.`,
      `Super Term Plan - A term plan is a life insurance product that covers your family's needs and gives you an increasing Sum Assured option to cope with the rising inflation.`,
      `Associated with leading Health Insurance companies and with our customer centric approach for the satisfaction and smiles of our clients we stretch ourselves and go beyond the ordinary whenever they face medical challenges.We assist clients with good health insurance cover that gives peace of mind and the freedom to protect from the ever increasing medical costs.
      Consider Ascent Wealth as your trusted insurance advisor for your Life and Health Insurance requirements for protection and financial security.`,
    ],
    cover:
      '/images/services/insurance.jpg',
    quote: `"The fundamental law of investing is the uncertainty of the future" - Peter L. Bernstein`,
  },
  {
    id: crypto.randomUUID(),
    title: 'Estate Planning Solutions',
    subtitle: 'Secure & Safeguard Your Next Generation!',
    description: [
      `Ascent Wealth assist our clients through Estate Planning to preserve their assets and wealth built over the years and help them in transfer of their wealth to next generation.`,
      `Everyone needs an estate plan – not just the wealthy. Your situation’s complexity will determine which documents your plan requires.`,
      `For many people, estate planning is simple – with professional help.`,
      `A Will is a legal document you draw up to declare your wishes for your loved ones as to how you want your assets to be distributed after you.`,
      `Estate Plan allows you to Protect and Provide for those you care about after you have passed away, or for yourself if you become incapacitated.`,
      `Significant life events may also compel you to make changes to your plan. It’s important to regularly review your plan to ensure it continues to meet your needs and objectives.`,
      `"Ultimately the decisions you make about your estate are yours alone".`,
    ],
    cover:
      '/images/services/estate-planning.jpg',
    quote: `"It's not how much money you make but how much money you can keep, how hard it works for you and how many generations you keep it for" - Robert Kiyosaki`,
  },
  {
    id: crypto.randomUUID(),
    title: 'Goal Based Financial Planning',
    subtitle: 'Your future is created by what you do today, not tomorrow',
    description: [
      `When planning finances around specific goals—short‑term or long‑term—it is vital to factor in evolving inflation, the time required to achieve each goal, the amount of savings available for investment, everyday liquidity needs, and your comfort with risk. Because these elements shape your financial stability, ensuring adequate insurance protection for life, health, property, and other exposures becomes a crucial pillar of comprehensive financial planning.`,
      `In Mutual Funds a goal oriented Systematic Investment Plan (SIP) is indeed a financial stress buster and wealth creation vehicle in the long term. When we mention about long term which means one being really patient for a stretched period of years and investing should be like watching plants grow.`,
      `While we discuss about discipline in investments, it is also equally or more important to steadily invest for a considerably long term to achieve the desired results or outcome. That’s why goal-based investments assume significance will deliver better results.`,
      `Ascent Wealth helps clients with varying risk profiles accomplish their medium to long-term wealth creation goals.`,
    ],
    cover:
      'https://res.cloudinary.com/dxgckfhti/image/upload/w_600/v1768580706/664goalf_y9effa.jpg',
    quote: `"Our goals can only be reached through a vehicle of a plan in which we must fervently believe and upon which we must vigorously act. There is no other route to success" - Pablo Picasso`,
  },
  {
    id: crypto.randomUUID(),
    title: "It's Time To Begin Your Ascent!",
    subtitle: 'Dream Planning',
    description: [
      `Life tosses many challenges at you when you try to realize long-term aspirations, which includes immediate monetary constraints and extensive list of investment options. Financial Planning is the process of designing, implementing and revisiting your personal financial strategy, that customized to guide you from where you are now, to where you want to be down the years.`,
      `Budgeting is another important aspect while doing the financial planning. A careful budgeting exercise without compromising minor details can provide good scope for saving enough for investments without perceptible influence on the lifestyle.`,
      `The efficiency and usefulness of financial planning is solely depending on the level of involvement and commitment in the course and progression.`,
      `Ready to take control of your financial future? We help you transform dreams into actionable plans to achieve financial independence.`,
    ],
    cover:
      'https://res.cloudinary.com/dxgckfhti/image/upload/w_600/v1768586853/9_a7t573.avif',
    quote: `"Planning is bringing the future into the present so that you can do something about it now" - Alan Lakein`,
  },
];

export const calculators = [
  {
    icon: IconChartInfographic,
    title: 'Lumpsum Calculator',
    description:
      'Calculate returns on your one-time mutual fund / wealth investment with year-by-year projections.',
  },
  {
    icon: IconTimeline,
    title: 'SIP Returns Calculator',
    description:
      'Plan disciplined monthly investments with compounding growth and annual step-up increments.',
  },
  {
    icon: IconTarget,
    title: 'Goal Setting Calculator',
    description:
      'Estimate the lumpsum needed to achieve your financial milestones with inflation adjustment.',
  },
  {
    icon: IconTimeDuration45,
    title: 'Retirement Fund Calculator',
    description:
      'Calculate your target retirement corpus, future living expenses, and required monthly accumulation.',
  },
  {
    icon: IconMathSymbols,
    title: 'Education Calculator',
    description:
      'Plan for higher education costs, account for college inflation, and fund your child’s future.',
  },
  {
    icon: IconBuildingBank,
    title: 'SWP Calculator',
    description:
      'Plan your systematic withdrawals, visualize corpus depletion, and ensure your money lasts.',
  },
  {
    icon: IconPercentage,
    title: 'Regular Income Calculator',
    description:
      'Determine how much monthly income you can generate or how long your corpus will last.',
  },
  {
    icon: IconPercentage,
    title: 'Compound Interest Calculator',
    description:
      'Visualize exponential wealth growth across annual, semi-annual, quarterly, and monthly compounding.',
  },
  {
    icon: IconTrendingUp,
    title: 'Inflation Calculator',
    description:
      'See how inflation erodes purchasing power and calculate the future cost of living expenses.',
  },
] as const;

export type Calculator = (typeof calculators)[number];


export const consultationTypes = [
  'retirement-planning',
  'children-higher-education',
  'children-wedding',
  'dream-car',
  'dream-vacation',
  'other',
] as const;

// extract the unions of the consultation types
export type ConsultationType = (typeof consultationTypes)[number];

export const seo = {
  title:
    'Best Mutual Funds & SIF Distributor in Chennai | Ascent Wealth',
  description:
    'Looking for the Best Mutual Funds & SIF Distributor in Chennai? Expert financial consultant services for investment planning, wealth management, and retirement planning.',
  keywords: [
    'Best Mutual Funds & SIF Distributor in Chennai',
    'Financial Advisor in Chennai',
    'Financial Consultant in Chennai ',
    'Retirement planning advisor',
    'Financial advisor',
    // 'Mutual Funds Advisor in Chennai',
    // 'Best Financial Advisor Chennai',
    // 'AMFI Registered Mutual Funds Distributor',
    // 'Chennai Mutual Fund Services',
    // 'Wealth Creation Advisor Chennai',
    // 'Best Mutual Funds Consultant Chennai',
    // 'Financial Planning Services Chennai',
    // 'PMS Services Chennai',
    // 'Fixed Income Investments Chennai',
    // 'Insurance Advisor Chennai',
    // 'NCD Investment Options Chennai',
    // 'Financial Goals Planning Chennai',
    // 'Top Mutual Funds Distributor Chennai',
    // 'Expert Mutual Fund Guidance Chennai',
    // 'Chennai Wealth Management Services',
    // 'Chennai Financial Advisor for Mutual Funds',
    // 'Investment Advisory Services Chennai',
    // 'Best PMS Provider Chennai',
    // 'Reliable Financial Planner Chennai',
    // 'Chennai Insurance Consultancy',
    // 'Wealth Management Consultant Chennai',
    // 'AMFI Registered Financial Advisor Chennai',
    // 'Chennai Investments and Insurance Advisor',
    // 'Comprehensive Wealth Creation Plan Chennai',
    // "Chennai's Top Financial Planning Company",
    // 'Progressive Investment Strategy Chennai',
    // 'Best NCD Investment Consultant Chennai',
  ],
};

export const homeFaqs = [
  {
    id: crypto.randomUUID(),
    question: 'What is Mutual Fund?',
    answer: `A mutual fund is a financial instrument that collects money from several investors like you, and invests it in various investment options like shares, bonds, etc. This fund is managed by experts.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Who can invest in Mutual Fund?',
    answer: `Anybody with an investible surplus of as little as a few hundred rupees can invest in mutual funds. The investors buy units of a fund that best suit their investment objectives and future needs.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What is Systematic Investment Plan - SIP?',
    answer: `A Systematic Investment Plan (SIP) is a convenient method of investing in mutual funds. Under this plan, an investor contributes a fixed amount towards the mutual fund scheme at regular intervals, and gets units at the prevailing NAV.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What is NAV(Net Asset Value)?',
    answer: `Net Asset Value (NAV) refers to the price of one unit of a mutual fund scheme.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'How is NAV calculated?',
    answer: `(Assets of the fund Liabilities of the fund) / Number of units outstanding for that fund. i.e., Net Assets / Outstanding Units`,
  },
  {
    id: crypto.randomUUID(),
    question:
      'If an investor has different schemes in a folio, will all units of all schemes be transferred to the nominee?',
    answer: `A nomination is at folio level and all units in the folio will be transferred to the nominee(s). If an investor makes a further investment in the same folio, the nomination is applicable to the new units also.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What is a Nomination?',
    answer: `An investor can nominate person(s) called nominee(s) to whom his/her Mutual Fund Units willbe transferred on his/ her demise. The units will get transferred to the nominee in case of Single holding or Joint holding in the following manner: -
    
    Single holding of units in the folio: The Mutual Funds units will get transferred in the name of the registered nominee on the demise of the Single (primary) holder.
    
    Joint Holding or more than one-unit holder in a folio: The Mutual Funds units will get transferred in the name of the registered nominee on the demise of both the joint holder(s)`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Can I nominate a minor as my nominee?',
    answer: `Yes. You are permitted to nominate a minor. However, if you nominate a minor, you must provide the name and address of the minor’s guardian in the nomination request.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Can I nominate more that 1 person in my mutual fund folios?',
    answer: `Yes, an investor has an option to register up to three nominees in a folio and specify the percentage of the amounts that will go to each nominee. However, If the percentage is not specified, equal shares will go to each of the nominee.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Can I nominate a Non-Resident Indian as my nominee?',
    answer: `Yes. A non-resident Indian can be a nominee subject to the exchange controls in force, from time to time.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Can I cancel / change a nomination made by me?',
    answer: `Yes. You can cancel / change your existing nomination at any time before you redeem your mutual fund units.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Who can make a nomination?',
    answer: `Investors in the Category of “Individuals” are permitted to make a nomination for their mutual fund units. Non-individuals including society, trust, body corporate, partnership firm, Karta of Hindu Undivided Family and a holder of Power of Attorney are not allowed to nominate.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What is the effect of nomination?',
    answer: `Nomination causes all rights and/or amount(s) payable in respect of your Mutual Fund Holdings to vest in and be transferred to your nominee upon your death. If your legal heir is different from your nominee, your legal heir cannot dispute this action as transfer by the respective AMC(s) in favor of a Nominee acts as valid discharge by the AMC(s) against the legal heir of the deceased holder.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What is Exit Load?',
    answer: `The non-refundable fee paid to the Asset Management Company at the time of redemption/ transfer of units between schemes of mutual funds is termed as exit load. It is deducted from the NAV(selling price) at the time of such redemption/ transfer.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What is Systematic Withdrawal Plan - SWP?',
    answer: `Under a Systematic Withdrawal Plan (SWP), an investor redeems a fixed number of mutual fund units at regular intervals.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What is Systematic Transfer Plan - STP?',
    answer: `An investor transfers a fixed amount regularly on a monthly/quarterly/annually basis from one scheme (preferably debt fund) and invest in another (which is predominantly an equity-oriented) scheme of a fund house. This helps in re-balancing the portfolio of investments.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What is Rupee-Cost-Averaging?',
    answer: `Rupee cost averaging is one method to save regularly and minimize the effect of market volatility on investments. By investing through methods like SIP, you invest a fixed amount in mutual funds at regular intervals. So, you get more units when the NAV is low and fewer units when it is high. Eventually, your average cost per unit is brought down.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What are ELSS Funds?',
    answer: `Equity Linked Saving Schemes (ELSS) are tax saving mutual fund schemes that enable you to get tax benefits under Section 80C of the Income Tax Act. Investment in these funds have a lock-in-period of three years.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What is Key Information Memorandum - KIM?',
    answer: `KIM or Key Information Memorandum provides detailed performance related information on the several schemes of a mutual fund company. So before you invest in any scheme you can have a look at the various scheme performances and take an informed decision. But always remember that a fund’s past performance is no guarantee of its future success.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What is an Offer Document?',
    answer: `An offer document provides details about a new mutual fund scheme entering the market. It provides information on the features of the scheme, risk factors, loads – entry or exit load, the track record of the mutual fund company among others.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'How risky is Mutual Funds investing?',
    answer: `Mutual funds invest in a variety of financial instruments such as equities, debt, government securities to name a few. Note that the value of these investments could fluctuate, thereby influencing your mutual fund NAV. But since the risk is spread among a large pool of individuals you individually take on low risk through diversification and rake in high returns.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What are the benefits of investing in Mutual Funds?',
    answer: `Some of the major benefits on investing in a mutual fund are: – Diversification – Professional management – Small investments - Convenience – Liquidity – Variety of schemes and types – Tax benefits – Regulations.`,
  },
  {
    id: crypto.randomUUID(),
    question:
      'What are the factors that influence the performance of Mutual Funds?',
    answer: `The performances of Mutual funds are influenced by the performance of the stock market as well as the economy. Equity Funds are influenced to a considerable extent by the stock market. The stock market in turn is influenced by the performance of the companies as well as the economy. The performance of the sector funds depends to a significant extent on the companies within that sector. Bond-funds are influenced by interest rates and credit quality. As interest rates rise, bond prices fall, and vice versa. Similarly, bond funds with higher credit ratings are less influenced by changes in the economy.`,
  },
];

export const aboutFaqs = [
  {
    id: crypto.randomUUID(),
    question: 'Who is the best Portfolio Management Services (PMS) consultant in Chennai?',
    answer: `For Portfolio Management Services Consultant Chennai, Ascent Wealth will help you in analyzing the appropriate wealth and investment management services that could suit your financial objectives, risk profiles, and investment horizons. This means that our wealth management company will give you personalized guidance and not a generic investment strategy.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Where can I find a mutual funds financial advisor near me?',
    answer: `For Mutual Funds Financial Advisor Chennai, Ascent Wealth will assist you in making the right decision about how to invest in mutual funds by guiding you through understanding what mutual funds are available, allocation of the portfolio, risk profile, and the objective of your long-term investments. We have the expertise to provide you with personalized assistance in investment decisions.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Which are the best Wealth Management Companies in Chennai?',
    answer: `The selection of the right wealth management company will depend on your financial goals, investment preference, risk profile, and personalized guidance that you require from the wealth management firm. Ascent Wealth has wealth management guidance in Chennai that can assist you in structuring your investments.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'How can I find the best Mutual Funds Distributor near me?',
    answer: `Selection of the right Mutual Funds Distributors will depend on several parameters including the expertise of the investor, products, transparency, and level of service among others. Ascent Wealth will help you in making an analysis of different mutual funds and select those that will suit your financial goals and risk profile.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What are alternative investment funds, and are they available in Chennai?',
    answer: `Alternative investment funds are financial instruments which could allow the investor to access certain asset classes or investment strategies other than traditional investments, such as traditional mutual funds. Should you be looking for alternative investment funds in Chennai, Ascent Wealth will help you explore different investment options, risks involved, suitability and more.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Does Ascent Wealth provide wealth management services in Chennai?',
    answer: `Yes. At Ascent Wealth, we offer customized solutions in the realm of wealth management and investments tailored as per each client’s financial goals. Our offerings could range from assistance in areas like mutual funds, portfolio management and alternative investments based on your needs and suitability.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'How can I choose the right investment option for my financial goals?',
    answer: `The choice of a proper investment option would depend on several factors like your financial objectives, investment time horizon, risk appetite, liquidity considerations and more. Ascent Wealth assists investors in analyzing all these factors prior to recommending any investment solution.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Can Ascent Wealth help me diversify my investment portfolio?',
    answer: `Yes. Ascent Wealth can assist investors to understand how portfolio diversification should be done within proper investment categories. The purpose is to come up with an investment portfolio that is suited to your investment goals and risk appetite than having to overly depend on one investment category.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Is professional financial advice useful for mutual fund investments?',
    answer: `Investors can be guided on various aspects of mutual funds such as categories, risks, asset allocation, objectives of investments, and suitability of portfolio through the assistance of professionals. Ascent Wealth offers personalized advice to assist investors to invest in mutual funds wisely.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'What should I consider before investing in alternative investments?',
    answer: `Alternative investments should only be considered after you have taken into account several factors including objectives of your investments, level of risk appetite, investment period, liquidity requirement, expected returns, fees, and the risks involved in the investment strategy. Ascent Wealth will help investors understand the above matters and assess the suitability of the investment to your total portfolio.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'How does Ascent Wealth help with portfolio management?',
    answer: `Ascent Wealth takes a goal-oriented approach to portfolio management by looking at your investment goals, risk profile, investment period, and current investments.`,
  },
  {
    id: crypto.randomUUID(),
    question: 'Can I get personalized investment guidance from Ascent Wealth?',
    answer: `Yes. Ascent Wealth will give advice on how to invest your money according to your financial situation and the goals you have set. It is important to evaluate the suitability of the advice before investing.`,
  },
];

export const faqs = homeFaqs;

export const companyLogos = [
  {
    id: '3d293f0f-1ed5-40dd-8049-b0e448530b6a',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652961/partner_36_edf0tw.jpg',
  },
  {
    id: '4814bb61-309a-4a42-b8dd-bf755c8650d8',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652960/partner_35_gapgth.jpg',
  },
  {
    id: '046dc608-6d6c-4fd7-ac2f-7444d5d09ce6',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652960/partner_29_mumaxz.jpg',
  },
  {
    id: '1dc3ed18-069f-47c7-be85-094839491f63',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652959/partner_34_mmg7bs.jpg',
  },
  {
    id: '9b9fccf1-6484-491b-9542-1566e751bc32',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652959/partner_33_qulux3.jpg',
  },
  {
    id: 'bd29c92e-9a3d-4490-8ee5-292e0dbcf4d0',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652959/partner_32_achjmp.jpg',
  },
  {
    id: '235562e8-3b9c-46f2-83e5-cc594a6429d0',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652958/partner_30_hxxivo.jpg',
  },
  {
    id: 'cf9f0b66-d7b2-4963-b735-c0f07bb49e47',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652958/partner_31_e2o39f.jpg',
  },
  {
    id: 'be36548f-70f8-4abc-9922-c9f914560eaa',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652957/partner_27_bcicux.jpg',
  },
  {
    id: 'a853ffde-b9a6-4407-8809-3ad7edabbc96',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652957/partner_28_vkrkzo.jpg',
  },
  {
    id: '8634083e-7f88-4849-bbca-979bf152ab0e',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652955/partner_26_yqefnl.jpg',
  },
  {
    id: '1bf984b0-8242-48cc-9534-d64f8f63abfb',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652955/partner_24_skq3fh.jpg',
  },
  {
    id: '6d661864-1e5f-485b-bbcc-813a9614d294',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652955/partner_25_zqrdnu.jpg',
  },
  {
    id: '3331449f-9183-49ae-bcc9-7d26f97ef605',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652955/partner_22_qwczef.jpg',
  },
  {
    id: 'a02f4ea5-d723-4fa6-885f-d9c3030f7299',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652955/partner_23_zh1eph.jpg',
  },
  {
    id: '4e36dafc-ddb2-4488-8ac1-3b87b664624b',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652955/partner_21_czxbq7.jpg',
  },
  {
    id: '1b6da9ec-65d6-4aff-8e26-ccda6ca5b4c5',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652955/partner_20_jiduow.png',
  },
  {
    id: '87498ad4-43e2-4019-bd80-7768ca841693',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652954/partner_19_ohw3fr.jpg',
  },
  {
    id: '119f1070-be2f-47ca-97b3-4e33ea9cf494',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652950/partner_12_paotuq.jpg',
  },
  {
    id: 'adecb7d9-db66-46a2-bebc-f389b516cb46',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652950/partner_17_yhq2iv.jpg',
  },
  {
    id: '6887f130-2066-4fd2-921d-353c4a6b6a7d',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652950/partner_15_l8efdy.jpg',
  },
  {
    id: 'd989ba63-a520-474a-b58e-9c98a930f897',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652950/partner_18_kbhanz.jpg',
  },
  {
    id: '1d82d83b-6b52-4897-a1ff-ed8697a3b63f',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652950/partner_16_zwgjg3.jpg',
  },
  {
    id: '31fb7a4d-0922-4e01-bbd5-eef0905e2590',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652950/partner_14_cgpqtd.jpg',
  },
  {
    id: '8f5b2444-772c-464b-87e0-c379bc1a851f',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652949/partner_7_em1x3d.jpg',
  },
  {
    id: '4b57fd2b-bb1c-45f6-a8b7-9c03ba79cbd3',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652949/partner_11_pppu9c.jpg',
  },
  {
    id: 'f6abaef4-f55a-4a72-a660-ddd60f5745e7',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652949/partner_13_ym2u3l.jpg',
  },
  {
    id: '2736aad8-6f38-4da6-8550-daf9c32a5128',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652949/partner_6_kyej5b.jpg',
  },
  {
    id: 'e9c50ce6-23a6-4373-9be9-ee18481a7d2d',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652949/partner_8_etpp8p.jpg',
  },
  {
    id: 'cab9cf66-4537-43d0-bd00-d8c5b9c2e86d',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652949/partner_5_fxgofd.jpg',
  },
  {
    id: 'b72aebfe-6fcd-4eb7-8f10-fe5c531c2651',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652949/partner_3_vhisti.jpg',
  },
  {
    id: 'ae3a37f0-07c1-4393-a1a7-12a1498ff5d6',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652949/partner_2_ixkgcg.png',
  },
  {
    id: '397cda9f-c443-4712-8fd1-fc09fe5bcd67',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652949/partner_4_ulpgia.jpg',
  },
  {
    id: '79fb56db-a8c8-4028-93e6-7005d9b12d91',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652949/partner_1_rexzr3.jpg',
  },
  {
    id: '2c07e630-ae16-4512-8363-db0052088d66',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652948/partner_9_q9zgfo.jpg',
  },
  {
    id: '6d541cb6-8dde-4c64-8146-96d0e71002f4',
    imgSrc:
      'https://res.cloudinary.com/dxgckfhti/image/upload/v1768652948/partner_10_d0mfle.jpg',
  },
];
// export const companyLogos = [
//   [
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_1.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_2.png',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_3.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_4.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_5.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_6.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_7.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_8.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_9.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_10.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_11.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_12.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_13.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_14.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_15.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_16.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_17.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_18.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_19.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_20.png',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_21.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_22.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_23.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_24.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_25.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_26.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_27.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_28.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_29.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_30.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_31.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_32.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_33.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_34.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_35.jpg',
//   },
//   {
//     id: crypto.randomUUID(),
//     imgSrc: '/images/partner-logos/partner_36.jpg',
//   },
// ];

export const testimonials = [
  {
    id: crypto.randomUUID(),
    message: `A truly professional mutual funds distributor is defined by knowledge and a genuine interest in achieving the best results for clients." Ascent Wealth's commitment to clients, and integrity sets them&nbsp;apart, and I would definitely suggest to anybody seeking improved financial results.`,
    name: 'Mr Vijay Kalyanasundaram',
    designation: 'Commercial head in an MNC.',
    // image: '/images/testimonials/testimonial_1.jpg',
    image:
      'https://res.cloudinary.com/dxgckfhti/image/upload/w_80/v1768654109/testimonial_1_dp72w3.jpg',
    rating: 4.5,
    // createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    message: `Building a strong mutual fund portfolio has been made possible in large part by Ascent Wealth. They developed investment choices and tailored recommendations after carefully considering my risk tolerance and investment objectives. I highly recommend their personal financial services as I have complete faith in Ascent Wealth's knowledge and desire for a lasting relationship.`,
    name: 'Mr N Hariprasad',
    designation: 'Managing Director - Synergy Maritime Pvt Ltd. Chennai.',
    // image: '/images/testimonials/testimonial_2.png',
    image:
      'https://res.cloudinary.com/dxgckfhti/image/upload/w_80/v1768654110/testimonial_2_f9apn2.png',
    rating: 4.5,
    // createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    message: `I've been a client of Mr. Kannan of Ascent Wealth for about 5+ years, and I'm quite pleased with his individualized services. I find that their guidance and attitude of always willing to assist is quite beneficial when making investment decisions. My family's investment requirements and our risk profile have all been considered while crafting the investing suggestions. Our best wishes to him and Ascent Wealth.`,
    name: 'Mr S S Krishnakumar',
    designation:
      'General Manager - Sales &amp; Service, TVS Motor Company Ltd, Hosur',
    // image: '/images/testimonials/testimonial_3.png',
    image:
      'https://res.cloudinary.com/dxgckfhti/image/upload/w_80/v1768654110/testimonial_3_cvknr0.png',
    rating: 4.5,
    // createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    message: `Mr. Kannan of Ascent Wealth is keenly focused on minimizing risks and generating returns that are much better than the conventional options. They regularly update us with appropriate investment options and stay current with emerging industry trends. He has handled our financial matters with unmatched professionalism and attention to detail. I would for sure recommend their services to my acquaintances.`,
    name: 'Mr Milton Stanley Balkar',
    designation: 'General Manager - Sales - Carrier Midea India Pvt. Ltd',
    // image: '/images/testimonials/testimonial_4.png',
    image:
      'https://res.cloudinary.com/dxgckfhti/image/upload/w_80/v1768654110/testimonial_4_a26ups.png',
    rating: 4.5,
    // createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    message: `We are more than satisfied with the personalized attention and direction we received from Mr Kannan of Ascent Wealth. We appreciate your professional skills because you always explain things thoroughly. We have complete confidence in recommending your services to anyone in need of professional assistance. I look forward to continuing to work with you.`,
    name: 'Dr Marudhupandian MD',
    designation: 'Int. Medicine - Ponmalligai Hospital, chennai',
    // image: '/images/testimonials/testimonial_5.jpg',
    image:
      'https://res.cloudinary.com/dxgckfhti/image/upload/w_80/v1768654110/testimonial_5_rdx8ko.jpg',
    rating: 4.5,
    // createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    message: `Financial goal identification and investment plan preparation are made easier with Ascent Wealth's guidance. Their individualized attention and always-ready attitude have been incredibly beneficial to me as I make financial decisions. He has extensive knowledge of the always changing markets, and I have found his advice to be very helpful most of the time. My best wishes to Mr Kannan and Ascent Wealth.`,
    name: 'K Ovi Siddharthan',
    designation: 'N/A, New Delhi',
    // image: '/images/testimonials/testimonial_6.jpg',
    image:
      'https://res.cloudinary.com/dxgckfhti/image/upload/w_80/v1768654111/testimonial_6_vfwruf.jpg',
    rating: 4.5,
    // createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    message: `For the work they have done for me over the past few years, I would like to convey my gratitude. I am ecstatic with the service you provided. Whenever feasible, I will gladly refer to their services. I rely on Mr. Kannan of Ascent Wealth for all of my financial requirements because of his dependability and quick service.`,
    name: 'A Srinivasan',
    designation: 'Retd. Sr. VP - Mercantile Credit Corporation',
    // image: '/images/testimonials/testimonial_7.jpg',
    image:
      'https://res.cloudinary.com/dxgckfhti/image/upload/w_80/v1768654110/testimonial_7_bpgn8t.jpg',
    rating: 4.5,
    // createdAt: new Date().toISOString(),
  },
];

export const googleReviews = [
  {
    id: '40f1cc5e-cbe9-4b6d-a92a-81dbe81bdf3d',
    message: '',
    name: 'Mani Arul',
    designation: '1 review • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocKDaWRH1g3HiPVBzejSQKG1CfjZj41RsZyLuJT_bIBGTIB_uQ=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '2 weeks ago',
  },
  {
    id: 'd0441f5c-0488-4513-87ac-34c3d70bf856',
    message: '',
    name: 'Meena',
    designation: '8 reviews • 2 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocIYlvhpBZ93VqWHFTY7vFalfS43U8_ddfi5SCsth3zHlcg35w=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '2 weeks ago',
  },
  {
    id: '2544dd49-b63f-4411-a2b2-02214101fdea',
    message:
      'I am not a Finance person to understand the nuances of\n                        Finance market but due to various past experiences where\n                        people always got you registered to various investments\n                        but when it failed provided truckload even more\n                        technical reasons for failures. But when I started\n                        working Mr. Kannan I could see the difference and over\n                        time I have seen the growth of 11% using Asset plus and\n                        his wisdom we were seeing growth continuously.This\n                        is a new experience for us compared to past and it’s\n                        been great so far.Looking forward to use asset\n                        plus and Mr. Kannan to further invest in good\n                        opportunities.',
    name: 'sujatha sankaranarayanan',
    designation: '6 reviews • 1 photo',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocL9D_apzvJ4giIu4Vt1MMSjOvjOAnDbE4zTOj0lm2EEU75PqQ=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '8 weeks ago',
  },
  {
    id: '940c4056-84f2-44c4-a09c-0d37f6414274',
    message: '',
    name: 'Vin pan',
    designation: '0 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjWxAgUkxHIEf08nDjN2GsDo2TofSp6VjhAe3HeuJPyXoII7a6U=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '9 weeks ago',
  },
  {
    id: '942a6616-4621-4a77-913a-881473ab6bfa',
    message:
      'Have been associate with Ascent wealth for more than\n                        3years.Now Investment decisions are no longer a\n                        problem. Mr. Kannan’s expertise, his client focused\n                        advisory services, highly personalised financial plan to\n                        align with both the short term and long term\n                        requirements is par excellence.',
    name: 'RAGHUNATHAN ARAVAMUDAN',
    designation: '2 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocIOsB3qcuKjHKNwac-ulnfKiS5Zl6CC1pb_yISt6WJyz8ccpw=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '9 weeks ago',
  },
  {
    id: '71d91967-1766-40f8-ba02-233293303c6c',
    message: '',
    name: 'Durga Prasad',
    designation: '1 review • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocJRNnb1vE8rqcDOdauj-XksbgI_AhwIW1mrutGnKTZiGvS-KA=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '9 weeks ago',
  },
  {
    id: '6bbb6106-06aa-4938-a727-592cc8c43640',
    message:
      'The team at Ascent Wealth provides exceptional guidance\n                        and services with clarity. Their professionalism, prompt\n                        services and long-term approach make investing simple\n                        and productive. Totally trust their approach! Surely\n                        recommend their services.',
    name: 'srinivasan alwar',
    designation: '1 review • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjVLEHYdfZswc7YHnP6KuSuZF5hTlyBnvCEARcaPmVQnUoBh7yvy=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '9 weeks ago',
  },
  {
    id: '584d8cab-62f7-4220-9ee4-70154bd53188',
    message:
      'Ascent wealth makes investing a very good learning\n                        experience in the area of investments. Really happy with\n                        their support services.Great Advice, Reliable and\n                        knowledgeable. Highly recommended!',
    name: 'Srivaramangai Srinivasan',
    designation: '1 review • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocLTeNuWDngeOHs5eB1LizTWKf1kwceglkUNCqtWRkBKX7xu-g=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '9 weeks ago',
  },
  {
    id: '071d3f91-5eb8-4f97-a794-04f8d2136b9f',
    message: '',
    name: 'Nirmala Ram',
    designation: '1 review • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocKiIKVbvP7ADEO8nfUeesf9RQ29AZzgr6UH6uRezit3DQ4gnA=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '9 weeks ago',
  },
  {
    id: 'b6c3f80d-6536-46aa-805a-61a4606880b7',
    message: '',
    name: 'raji lakshmi',
    designation: '1 review • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjWH9VtLYCamol1lJEd4QQubJl2-yvhWdhMnpim9YwfNVDr-MEr3=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '27 Dec 2024',
  },
  {
    id: '1f88a332-922a-41c7-ae13-d6e24df9d522',
    message: '',
    name: 'padmavathy selvam',
    designation: '7 reviews • 4 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjXh_qnnqd-Mq5b6T3j-t5PW-96AasYTOFFovO45m46Ys-_h5H_7=s45-c-rp-mo-br100',
    rating: 4,
    createdAt: '25 Dec 2024',
  },
  {
    id: '9bd1a5bc-c648-4316-91d9-7039a6629e23',
    message:
      'When I thought of investing in Mutual fund, I\n                        accidentally found Ascent wealth and contacted Kannan\n                        sir.. He gave clear explanation and addressed my queries\n                        patiently and plan my investments accordingly.. Even\n                        though I had started late now I am confident about my\n                        wealth creation..Thank you Ascent Wealth team.🙏',
    name: 'Kaleeswari Manikandan',
    designation: '5 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocJPuBZQvnIVrWb7AIiK6z0TT5XGKfX49ef2Ve9h3FxLWvB-6g=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '24 Dec 2024',
  },
  {
    id: 'f89a12cb-78f3-497d-9680-0afa4d6ea041',
    message: '',
    name: 'sethupathi raja',
    designation: '1 review • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocLTa8R0wRllpTrN3XZmZCsXYQ3HoIQHhtssz7Vj_OTfycJTHA=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '23 Dec 2024',
  },
  {
    id: '8c576a88-b1d0-4756-b705-a9ad71122354',
    message: '',
    name: 'Nagamani Birudolu',
    designation: '2 reviews • 1 photo',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocKV48VsjtEddoNmzw3aDgLGd1qPrBP6rmbE1eJD0sL_5-ovLw=s45-c-rp-mo-br100',
    rating: 4,
    createdAt: '26 Sept 2024',
  },
  {
    id: '43c65567-f09d-4e63-a39f-c74085c838aa',
    message:
      'Im travelling with Kannan for last 5 years and taken his\n                        advice/service of Mutual fund and Financial investment,\n                        Im happy with Mutal Funds returns and timely response on\n                        any questions/concerns. I recommend Kannan for any\n                        Mutual Fund investment/term insurance/ health insurance\n                        and financial planning..Im thankful to Kannan for giving\n                        me confidence to get into Financial journey .',
    name: 'vivek katakamsubramaniyam',
    designation: '4 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocLlcOHqgI23mxd0Fuv-YZFK7Kz2FLfycUFQfeEOVFGHBn_vcw=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '23 Sept 2024',
  },
  {
    id: '8afc0ecb-133e-4f0b-b078-6e4bea01611f',
    message: '',
    name: 'Ramanathan V',
    designation: '7 reviews • 1 photo',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjUVef-nJiH1TWwUCiOR7Vou2AJ7EhEr9JTZcmSlqgoBWaGl5pA2Vg=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '22 Sept 2024',
  },
  {
    id: 'ae96fdf2-5d82-4f6b-938c-9e110ff6f454',
    message:
      "It's a great pleasure of working with Mr. Kannan, and I\n                        am happy about choosing Ascent Wealth. He explained\n                        different investment options and helped me to understand\n                        what would work best for my financial situation. Now I\n                        feel much more confident about my financial goals.",
    name: 'suresh m',
    designation: 'Local Guide • 9 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjWQEhYrgAmbLDcwGVPIcS3TRvS7hrEEXNVyBVZnhMBtMD3AfMpurg=s45-c-rp-mo-ba2-br100',
    rating: 5,
    createdAt: '22 Sept 2024',
  },
  {
    id: '93fab31d-728d-49fc-9992-3f4cad99d7da',
    message:
      'Me and my husband are investing through Ascent wealth\n                        and are greatly impressed with their service. We receive\n                        the right advice on where to invest based on our\n                        requirements. The support from Ascent wealth during our\n                        investment journey has been great, we receive instant\n                        help and support whenever we need. Highly recommend\n                        Ascent wealth for mutual fund investments.',
    name: 'Sujana Kumar',
    designation: '5 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjVfhwtcdItujaAZmpyOEwlICrePMjt4qxRom3UIGv-lQ7uFzBRX=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '31 Aug 2024',
  },
  {
    id: 'd9a47d41-a6f6-4880-9498-d186d8975722',
    message:
      "I am associated with Ascent wealth for more than 5 years\n                        now and have built a very good mutual fund investment\n                        portfolio based on Kannan sir's advice. He has been very\n                        supportive throughout this journey instantly offering\n                        advice and support. Would greatly recommend him and\n                        Ascent wealth for investment services.",
    name: 'natrayan mahalingam',
    designation: '9 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocKtubpUdL6ItHbFg0_6t046i9LbM5jb9od7LJOsOo8cXwmH1XHi=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '31 Aug 2024',
  },
  {
    id: 'f2141513-ebce-43cd-94a6-3c2dc8e8b913',
    message: '',
    name: 'Jithin Prasanth',
    designation: 'Local Guide • 32 reviews • 16 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjURbmtWlNAmMKkMNDN1pLQk9uY4pdOwTFkwR1YZTa4-1A3iUNIh_A=s45-c-rp-mo-ba3-br100',
    rating: 5,
    createdAt: '30 Aug 2024',
  },
  {
    id: 'a4c9feaa-e442-40b0-8eb3-f9514f97b60b',
    message:
      'A great thanks to Ascent Wealth team for their great\n                        support and service. The advisors provided valuable\n                        inputs based on my risk appetite helping me to take\n                        proper decision on mutual fund investment .Once\n                        again I would like to thank them for their dedication,\n                        commitment and invaluable contribution towards helping\n                        my investment. Lastly wishing all the great success.',
    name: 'deepak sadanandan',
    designation: '11 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjXnBrXG0b65KNJNb8q3x_mTepQ1fJw_t_vAyZU9XY_X8WHsDeFt=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '29 Aug 2024',
  },
  {
    id: '2fde4f5c-cdb7-4deb-9a11-3695461cbcdb',
    message: '',
    name: 'pradeep Sripathi',
    designation: '8 reviews • 7 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocLBiGZE6jIUrXEtcPzf6PhuDwTFiw6dQw07Re1ZCrMKnH4fFQ=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '28 Aug 2024',
  },
  {
    id: '07286e5c-a961-408e-b370-a63539259389',
    message:
      "As a lawyer working at a tier 1 firm, I was getting a\n                        decent income but was very clueless about my financial\n                        management. Very glad to have found this app and have my\n                        SIPs managed with such effective guidance from Ascent\n                        Wealth! It's been almost a year and I'm very happy with\n                        the savings I've made!",
    name: 'Shruti Mishra',
    designation: '5 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjUxRfXoRsHhumF7hh8Lfc8BvMj25rSQkHxCPC_g8BX4aQzfIiIPrw=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '27 Aug 2024',
  },
  {
    id: '0323b161-5d28-4965-8923-0939a93bb940',
    message:
      'I had the pleasure of working with Mr. Kannan, and I\n                        couldn’t be more happy about choosing Ascent Wealth as\n                        my financial advisor. He took the time to thoroughly\n                        explain various investment options and helped me\n                        understand what would work best for my financial\n                        situation. Mr. Kannan provided a well-structured plan\n                        tailored to my needs, and I feel much more confident\n                        about my financial future.What stood out the\n                        most was the excellent customer service I received\n                        throughout the entire process. Mr. Kannan was always\n                        available to answer my questions, and his\n                        professionalism and dedication made a significant\n                        difference. I highly recommend his services to anyone\n                        looking for sound financial advice.',
    name: 'Pavithra Sundar',
    designation: '1 review • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjW-MkA9XAAfVfZjoinfrZFaDwwqiVakKL2I6YTmjk4I-ER4LjMy=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '23 Aug 2024',
  },
  {
    id: '2c6e1582-d379-4d80-b182-6e8e2cb624f0',
    message: '',
    name: 'Louis Stanley',
    designation: '2 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocI5Ico4bBGqOSgokzuzV5kPqLLa_gRfBIncDqQPVlLlkcpbgA=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '22 Aug 2024',
  },
  {
    id: '0073257f-9cf4-4bfa-a9b8-a620260dc860',
    message: '',
    name: 'Srinivasan Ramachandran',
    designation: '3 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocJJuPvsODusbxW_yGxKTOCebduRJLq_5HJH4buIRsh94roUIg=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '13 Aug 2024',
  },
  {
    id: 'd1e3450c-bfd2-4c4d-9712-54ef9ee1e89e',
    message: '',
    name: 'Krishna Kumar',
    designation: 'Local Guide • 46 reviews • 2 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjVRx8RyPwY5r9zUuatmBxaaPODiGyUlT2u23E-JBaHm_OaBO3ugKw=s45-c-rp-mo-ba3-br100',
    rating: 5,
    createdAt: '3 Aug 2024',
  },
  {
    id: '68b75594-c144-4da1-bcd7-e9d23968437c',
    message:
      "I have been investing with Ascent Wealth for the past\n                        few years, and their service is exceptional. Mr. Kannan\n                        provides expert advice, tailored solutions, and is\n                        always available to address my concerns.His\n                        commitment to transparency and a client-first approach\n                        sets him apart. Mr. Kannan thoroughly explains mutual\n                        funds and investment strategies, ensuring I am\n                        well-informed. His recommendations have led to\n                        substantial growth in my portfolio.I highly\n                        recommend Ascent Wealth for their reliability and\n                        dedication to clients' success.",
    name: 'Shwetha Kannan',
    designation: '1 review • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocJNvZk2QsS92_HprnwtJXMftipebtzTU6itpxkFw-jaZVZylg=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '23 Jul 2024',
  },
  {
    id: '9aeab328-3fa2-4b80-872b-f578c0a4cbaa',
    message: '',
    name: 'Preethi Vaidya',
    designation: '10 reviews • 1 photo',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjWcY19_5mCscxBE0x6jwuYYe6MiC_WloSgjT-DuZnLvLbKV7vaAnQ=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '22 Jul 2024',
  },
  {
    id: '26787697-f236-4293-943b-28c661a1acf0',
    message: '',
    name: 'anusiyaa khannan',
    designation: '2 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocJouCVUbNLCYU7HEsj40YalrwdkkX4yfizO4zXVFvVj_353XDk=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '17 Jul 2024',
  },
  {
    id: '99aa2aef-87bd-43a7-bfd7-9438496ad679',
    message: '',
    name: 'VINAYAGA MOORTHY',
    designation: '3 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjVvrh2r3ELN5OPo6LUiu7x5PJJ3_cgR6bmbLU5tztOMzmkNipY=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '13 Jul 2024',
  },
  {
    id: '3e5bec31-1ee0-4ffa-9e71-08accfb523f2',
    message:
      'It was a delightful experience starting from\n                        registration till order placement. Since I am totally\n                        new to this mutual funds field, Mr. Kannan assisted me\n                        with some insightful background and necessities of\n                        investment. Kudos to Ascent group. Way to go.. Best\n                        wishes.',
    name: 'ezhil arasan',
    designation: '3 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocL6sdCYNwTvTdlJ0L0MLWzGXj8YqxiPoLES9HpDxPHiSIKZ1g=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '12 Jul 2024',
  },
  {
    id: 'd589eadf-8846-479d-831b-584da75c4e8d',
    message: '',
    name: 'daniel john',
    designation: '1 review • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocIEKipPa6NXNIydsRQGqRhxkBIjAzNeNuKHPtNB8qXILuzsbqM=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '12 Jul 2024',
  },
  {
    id: '3b52be70-259a-4af3-b261-621dc43e8147',
    message: '',
    name: 'Chandrababu Naidu',
    designation: '2 reviews • 1 photo',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocJYF8Ze6hB7VMsaD_pWqD-H0vce1NOU9IDVXSA8JZKpSs7yoQ=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '12 Jul 2024',
  },
  {
    id: 'e6863a15-e0f9-459f-96c4-7df0e9009cb1',
    message: '',
    name: 'Sashi Naidu',
    designation: '0 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocLpgDF0UBSb6T7WMJfKmZZtOwZFmlGC4FjXwEr2inAcuzSZnw=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '11 Jul 2024',
  },
  {
    id: '50260fc5-80e7-4c39-9229-576e7b413100',
    message:
      'Mr. Kannan perfectly understood my needs for investment\n                        as an NRI and gave precise advice. The custom investment\n                        strategy was perfectly tailored, and he kept me updated\n                        on market trends and adjustments. I will continue to use\n                        his insight and advise for all my future investments.\n                        His prompt responses and proactive updates made\n                        everything easy. Highly recommend his services.',
    name: 'Siddharth Shenvi',
    designation: '2 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocKLgh2955XZmH2OXSNv7Y4n6A76ar_8xvDOWHPkpZCjUA_-AKk=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '11 Jul 2024',
  },
  {
    id: '6dab072f-7469-4b5f-bd73-0eaa10db9794',
    message:
      "I can't recommend Ascent Wealth enough! Mr. Kannan was\n                        instrumental in helping me build my portfolio from the\n                        ground up. He took the time to understand my financial\n                        goals and risk tolerance, then selected a variety of\n                        funds and instruments that perfectly fit my needs.He\n                        provided valuable guidance on the tax implications of my\n                        investment strategy, which helped me maximize my\n                        returns.Anyone looking for a financial\n                        advisor who is knowledgeable, patient, and committed to\n                        their client's success should definitely contact him!",
    name: 'Tanmayee Tata',
    designation: '4 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocJJOkbcWR0jCogzTVVPRuV9UgH8TV8ZhrcQzEiSX6dmHg7Mus8U=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '9 Jul 2024',
  },
  {
    id: '6462545d-cbbe-4125-96a0-9374983ffe59',
    message:
      "We have being closely associated with Ascent wealth for\n                        about 6 years now. Any clarification and questions, Mr\n                        Kannan is always available to clarify. He's become more\n                        of a family member now whom we can reach out for any\n                        financial advices.",
    name: 'Sunnisa Ismail',
    designation: '4 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocIFtyiYP8DhZTTPaI1-1lsDFMKtoV3u4kDdMh4lrsCkhLgFAA=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '8 Jul 2024',
  },
  {
    id: 'c3384e7a-a071-4c5e-8a0b-10e408fed908',
    message:
      'Some years back, before Corona, While I was looking for\n                        a investment advisor, I contacted Mr Kannan through one\n                        of my LinkedIn contacts. I have been investing with his\n                        guidance and it has been highly rewarding and I can\n                        recommend him to anybody, both beginners and experienced\n                        that you can trust him, his suggesions are genuine and\n                        investor oriented.',
    name: 'Ravindran Arunachalam',
    designation: 'Local Guide • 7 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjUgTAr6yhLp4cVvwEShaKbPUE19JmIYesSYF1rTw6kXLU-n99Z3=s45-c-rp-mo-ba2-br100',
    rating: 5,
    createdAt: '7 Jul 2024',
  },
  {
    id: 'fd6111e3-a396-469a-8786-08b35030e9f5',
    message: '',
    name: 'stephen pius',
    designation: '0 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocJypc3eTCaCwQilin32jSnk7M2x9T04N6I_q3S9UZXjK32u2g=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '1 Jul 2024',
  },
  {
    id: '3ca9d7df-8a73-48b7-b8d6-4c71901842c6',
    message:
      'The platform is user-friendly and provides comprehensive\n                        information on the various fund options, making it easy\n                        for me to research and compare different investments.\n                        The onboarding process was seamless, and the ongoing\n                        support I receive is exceptional. Whenever I have a\n                        question or need to make a change to my account, the\n                        customer service representatives are responsive and\n                        helpful.',
    name: 'Bharathwaj R',
    designation: '3 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjXJm2pcsAgPAvmGUXOpEwdY7euGUmDHytIS9m37zxL0DqUl04cL-g=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '29 Jun 2024',
  },
  {
    id: '6fa15a93-33c1-4643-97c5-faf6a7744d5c',
    message: '',
    name: 'chala pathi',
    designation: 'Local Guide • 35 reviews • 7 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjXmN9A61BessvKK-tkDT7N5Cg_su9Vu1Tuyf7kJMEJHCOXRaJg=s45-c-rp-mo-ba3-br100',
    rating: 4,
    createdAt: '29 Jun 2024',
  },
  {
    id: 'cd5421d2-9474-4bff-aad0-f16181fbc65e',
    message: '',
    name: 'Nimal Manickam',
    designation: 'Local Guide • 14 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjULmymGs3tWtk1PZ36clnMPhZ4VjoBZ9HvgOWLpSEGf-BD3eZDv=s45-c-rp-mo-ba2-br100',
    rating: 5,
    createdAt: '29 Jun 2024',
  },
  {
    id: '20cb14e2-0789-4657-858c-a88039a1db37',
    message: '',
    name: 'Dinesh Kalyanasundaram',
    designation: '6 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjXhPvkv9xROBvng0DIyf9RfRvtEUjKfTkptXrSp2aS9ST13A_12=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '29 Jun 2024',
  },
  {
    id: 'edd623c1-6b72-4a84-a997-8ad6728518de',
    message: '',
    name: 'ALPHONSE JEROLDIN ANTONY',
    designation: 'Local Guide • 11 reviews • 5 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjXjmUIkKALpfYEwMMAuDd1qQS5ECtVRL3m4HvOslkgODskHjeW5eA=s45-c-rp-mo-ba2-br100',
    rating: 5,
    createdAt: '29 Jun 2024',
  },
  {
    id: 'a1344a71-f197-49a4-9992-4b1d5b0c12c7',
    message:
      'Mr. Kannan has a wealth of knowledge in fanancial wealth\n                        management and has helped me immensely in planning\n                        towards my financial freedom. I highly recommend Ascent\n                        wealth to everyone who wants to begin or strengthen\n                        their journey towards financial independence.',
    name: 'Bharath Krishna',
    designation: 'Local Guide • 8 reviews • 2 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjXMWgPBO0FwM9YAsAdi8SXGQdusz0j-JmKJw3gVoE4Xl-CXGlfv=s45-c-rp-mo-ba3-br100',
    rating: 5,
    createdAt: '29 Jun 2024',
  },
  {
    id: '58f428ac-9b22-43b8-86a9-38e258fd0ca3',
    message:
      'Kannan appears highly responsive and agile in the\n                        finance world. When I started with zero knowledge in\n                        mutual funds, he educated me on every aspect of\n                        financial planning. If I am ever in a dilemma about a\n                        personal finance decision, I certainly ask him, and he\n                        always provides 100% useful clarification.',
    name: 'Murali Krishnan R',
    designation: 'Local Guide • 11 reviews • 17 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocKbhSy71P2Il1kH_XO05HCPnhWaotpLx6ZlmO42b01bPSGi-ZpB=s45-c-rp-mo-ba3-br100',
    rating: 5,
    createdAt: '28 Jun 2024',
  },
  {
    id: '0c8db31c-090f-499c-bfdc-5ba21eb741fc',
    message:
      "As a young professional, I wasn't sure where to begin\n                        with financial planning. Ascent Wealth took the time to\n                        educate me on different investment options and helped me\n                        develop a long-term strategy for building wealth.\n                        They're incredibly responsive and always go the extra\n                        mile for their clients.",
    name: 'Divya P',
    designation: '2 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocLNULytS045CLVTD_lIFWrTFJWbqqjOE3LMuHcnlqbQicis_A=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '25 Jun 2024',
  },
  {
    id: 'fd1f5337-980b-4211-b0de-fd5b252782f9',
    message: '',
    name: 'Theyagarajan R',
    designation: '0 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjXGIjgd6WYqgPgbu50KzlTP3wqX_kTAfApqhLN0Xd5YKhPxa--B=s45-c-rp-mo-br100',
    rating: 4,
    createdAt: '24 Jun 2024',
  },
  {
    id: 'efe4462b-307a-4c25-a79f-1d2681587780',
    message: '',
    name: 'M Ravi',
    designation: '2 reviews • 1 photo',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjU14mRgf_2ZhHgxnjA-sxzWiHo2RvJ28WqdLWiKssOKXccJ700p=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '22 Jun 2024',
  },
  {
    id: '51f37fee-0f30-490c-856e-fa9a0fc53252',
    message: '',
    name: 'Barath A',
    designation: '6 reviews • 4 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocKvnAENx5-uHW2e2gIFAN32-ypKo4Ub0hKyui3lmQrly9Y-zg=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '21 Jun 2024',
  },
  {
    id: '877a2ffb-2494-4931-8b73-e5efdc24c3e0',
    message: '',
    name: 'Jaya kumar',
    designation: '6 reviews • 1 photo',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjVUjS1q7tj4rrn1rvpsuMzHFMGvnm8GYdjuMQf8zII9B_RPFJw6Rg=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '21 Jun 2024',
  },
  {
    id: '29489d2a-2050-4280-9c16-20b8fd9b48e4',
    message: '',
    name: 'usha marudu',
    designation: '5 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocKYy6RCpHrwJWUm1CehnyM9T_Mj3kX3rY3BPez9ogyYOu_UEw=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '21 Jun 2024',
  },
  {
    id: 'fecfda97-3149-440a-a919-724cf41c99cc',
    message: '',
    name: 'Vijayaragavan Ramanujam',
    designation: 'Local Guide • 137 reviews • 47 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjXZ3Ot0vy-fWckSYia0QhOJ7KVpl4JOTMRDQAn1M4hh1OccSxiX=s45-c-rp-mo-ba4-br100',
    rating: 5,
    createdAt: '21 Jun 2024',
  },
  {
    id: '28c6d23b-eaed-43e6-b4be-54094b808ffd',
    message:
      'Choosing Ascent Wealth was a decision that truly paid\n                        off. Their knowledgeable team guided me through the\n                        complexities of mutual fund investments with clarity and\n                        patience. I appreciated their commitment to personalized\n                        service, as they took the time to understand my\n                        financial goals and tailor their recommendations\n                        accordingly. Thanks to their expert advice, my\n                        investments have shown steady growth, exceeding my\n                        expectations. I highly recommend Ascent Wealth to anyone\n                        seeking a reliable partner in wealth management.',
    name: 'Sarathy',
    designation: '6 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocI6h4aWO92__gsqlyvFTc29gEckDBrUE_GsLyrVtptseA5mEQ=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '20 Jun 2024',
  },
  {
    id: 'ac969d52-a94c-48db-9115-3508aecfad83',
    message: '',
    name: 'stanley balkar',
    designation: '3 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocKC1EiMh-7jvMaoU9pQ3PeaUadefZKdx3z1PwQ5agFcC0qY5Q=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '20 Jun 2024',
  },
  {
    id: 'eee7bdf4-d266-4cd2-aa0c-b79e3eafec82',
    message: '',
    name: 'Subiramanian N',
    designation: 'Local Guide • 1 review • 4 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjXTpSsYV2h9OmqFVJg5HXF2M74LwGoEHb8P44KNVZVRblsCmb1p=s45-c-rp-mo-ba3-br100',
    rating: 5,
    createdAt: '19 Jun 2024',
  },
  {
    id: '288297d4-733f-4039-a708-7830f09a0802',
    message: '',
    name: 'Sriinivasan R',
    designation: '2 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a/ACg8ocJWV2Uo6vJ4xWXJ06hJBVxSrSOu3WGzwqaNNOxDn3NbFSKrQw=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '19 Jun 2024',
  },
  {
    id: 'ae470c31-620c-41e3-a7b9-66ad09e16e24',
    message:
      'Ascent Wealth was my first wealth advisor who have been\n                        advising me for the past 10 years on the ways I can\n                        multiply my wealth - A one stop shop for all financial\n                        related goals. He gives the right advice at the right\n                        time which is quite important for investors and I look\n                        forward to the association longer, that means I am\n                        becoming wealthy too :). I definitely recommend Ascent\n                        Wealth to everyone and more particularly for new\n                        starters as that’s where my journey began and haven’t\n                        looked back since.',
    name: 'Mukundan Srinivasan',
    designation: '7 reviews • 0 photos',
    image:
      'https://lh3.googleusercontent.com/a-/ALV-UjWICuSdcUPWsOA0Rva7Ta9Tfo9EDHHYYBr0TmryoL3G4Iyudd6Fsg=s45-c-rp-mo-br100',
    rating: 5,
    createdAt: '18 Jun 2024',
  },
];

// forms
export const ageGroups = ['20-30', '31-40', '41-50', '51+'] as const;

export const employmentStatuses = [
  'Self-Employed',
  'Employee',
  'Retired',
  'Student',
  'Home Maker',
  'Others',
] as const;

export const householdIncomes = [
  'Less than Rs.10 Lacs',
  'Rs.10 Lacs - Rs.20 Lacs',
  'Rs.20Lacs - Rs.50 Lacs',
  'More than Rs.50 Lacs',
] as const;

export const incomeStatues = [
  'Unstable',
  'Somewhat stable',
  'Reasonably stable',
] as const;

export const liquidNetWorths = [
  'Your liquid net worth is defined as the sum of (a) your investment assets (including balances with bank and investments but exclude your home and businesses that you own) minus - (b) your total of any loans that you have',
  'Upto Rs. 5 Lacs',
  'Rs. 5 Lacs - Rs. 25 Lacs',
  'Rs. 25 Lacs - Rs. 1 Crore',
  'Rs. 1 Crore and above',
] as const;

export const loanStatuses = [
  'I am comfortable with my loan / EMI',
  'I am little uncomfortable with my loan / EMI',
  'I have no loans outstanding',
] as const;

export const knowledegsAboutInvestments = [
  'Disagree',
  'Somewhat agree',
  'Strongly agree',
] as const;

export const investmentObjectives = [
  'Maximise long-term investment returns',
  'Balance risk and return',
  'Protect the value of my investment',
] as const;

export const investmentDurations = [
  'Less than 3 to 5 years',
  'More than 5 years',
  'No definable time horizon',
] as const;

export const investedInstruments = [
  'Bank Fixed Deposits/ Bonds / NCDs',
  'Life / Health / General Insurance',
  'Mutual Funds',
  'Equity / PMS / MLDs',
] as const;

export const investmentPlansRanges = [
  '12.00%, 25.00%, -18.00%',
  '10.00%, 15.00%, -7.00%',
  '8.00%, 12.00%, -4.00%',
  '6.00%, 8.00%, -1.00%',
] as const;

export const investmentRisks = [
  'Conservative: I do not want to risk any capital or have any negative return, even if it is temporary.',
  'Moderate: Over short-term investment horizon, I can only risk upto 10% of my capital.',
  "Situational: I don't want risk on my short term investments. However, I am willing to take higher risk for my long term investments.",
  'Aggressive: I can risk more than 25% of my capital for potentially higher returns.',
] as const;

export const marketMovements = [
  'I will sell the investments immediately.',
  'I will remain invested till the markets turn favourable.',
  'I will invest more during such period.',
] as const;

export const riskProfiles = [
  'Should be treated the same as me.',
  'If any different, I will discus with you at the time of investment.',
  'Will be different for every member.',
] as const;
