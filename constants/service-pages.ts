export interface ServiceHighlightItem {
  title: string;
  description: string;
}

export interface ServiceComparisonRow {
  feature: string;
  col1: string;
  col2: string;
}

export interface ServiceStepItem {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceImage {
  src: string;
  alt: string;
}

export interface ServicePageSection {
  eyebrow: string;
  heading: string;
  subheading?: string;
  image?: ServiceImage;
  paragraphs?: string[];
  bullets?: ServiceHighlightItem[];
  cards?: ServiceHighlightItem[];
  steps?: ServiceStepItem[];
  comparison?: {
    headers: [string, string, string];
    rows: ServiceComparisonRow[];
    footnote?: string;
  };
  calloutQuote?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface ServicePageData {
  slug: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle?: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
    highlights?: string[];
    image?: ServiceImage;
  };
  sections: ServicePageSection[];
  faqs: {
    eyebrow: string;
    heading: string;
    items: ServiceFaqItem[];
  };
  finalCta: {
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  footerNote?: string;
}

export const servicePagesData: Record<string, ServicePageData> = {
  'mutual-funds-sif': {
    slug: 'mutual-funds-sif',
    seo: {
      title: 'Mutual Funds & SIF Investments in Chennai | Ascent Wealth',
      description:
        'Explore mutual funds and Specialised Investment Funds (SIF) with Ascent Wealth. Get personalised investment guidance and mutual fund services in Chennai.',
      keywords: [
        'Mutual Fund Distributor in Chennai',
        'Mutual Fund Agent in Chennai',
        'Mutual Funds in India',
        'Specialised Investment Funds in India',
        'Retirement Planning Advisor in Chennai',
        'Mutual Fund Investment in Chennai',
      ],
    },
    hero: {
      eyebrow: 'Mutual Funds & Specialised Investment Funds',
      title: 'Invest with purpose. Build with perspective.',
      description:
        'A well-considered investment journey begins with understanding what you are investing in, why it belongs in your portfolio and how it supports the life you want to build.',
      primaryCta: { label: 'Explore Your Investment Options', href: '#overview' },
      secondaryCta: { label: 'Speak to an Investment Expert', href: '?contact=true' },
    },
    sections: [
      {
        eyebrow: '02 / Introduction',
        heading: 'Every investment should have a reason.',
        paragraphs: [
          "Investing isn't simply about choosing a fund or following market trends. It's about making informed decisions that connect your money to your financial priorities.",
          "Whether you're beginning your investment journey, building a diversified portfolio, planning for retirement or exploring specialised investment strategies, the right approach starts with understanding your objectives.",
          'At Ascent Wealth, we help investors navigate mutual funds and specialised investment opportunities through personalised guidance, product understanding and goal-oriented investment planning.',
        ],
        cards: [
          {
            title: 'Your Goals',
            description: 'Align every investment decision with clear short-term and long-term financial priorities.',
          },
          {
            title: 'Your Investment Horizon',
            description: 'Match scheme selection and asset allocation to the timeframe you have in mind.',
          },
          {
            title: 'Your Risk Comfort',
            description: 'Build a portfolio designed around your ability and willingness to handle market fluctuations.',
          },
        ],
      },
      {
        eyebrow: '03 / Mutual Fund Categories',
        heading: 'Find an investment approach that fits your goals.',
        subheading:
          'There is no single mutual fund category that suits every investor. Each follows a different investment approach, asset allocation and risk profile.',
        image: {
          src: '/images/services/pages/mf-categories.jpeg',
          alt: 'Diverse Investment Choices: Equity, Debt, Hybrid, Life Cycle, and Passive Mutual Funds',
        },
        cards: [
          {
            title: 'Equity Funds',
            description:
              'Primarily invest in shares and equity-related instruments. Generally suited to investors seeking long-term capital appreciation who can accommodate market volatility.',
          },
          {
            title: 'Debt Funds',
            description:
              'Primarily invest in fixed-income instruments such as government securities, corporate bonds and money-market instruments.',
          },
          {
            title: 'Hybrid Funds',
            description:
              "Invest across a combination of asset classes, typically equity and debt, according to the scheme's mandate.",
          },
          {
            title: 'Life Cycle Funds',
            description:
              "Designed around an investment horizon or target date, with asset allocation changing over the fund's lifecycle.",
          },
          {
            title: 'Passive Schemes & ETFs',
            description:
              'Index funds and ETFs generally seek to track an underlying index or investment basket.',
          },
        ],
      },
      {
        eyebrow: '04 / SIF Explained',
        heading: 'A more specialised approach to investing.',
        image: {
          src: '/images/services/pages/mf-sif.jpeg',
          alt: 'Specialised Investment Fund (SIF) strategy illustration',
        },
        paragraphs: [
          "The investment landscape continues to evolve. For investors seeking strategies beyond conventional mutual fund offerings, Specialised Investment Funds (SIFs) introduce a distinct category within India's regulated mutual fund ecosystem.",
          'SIFs allow eligible asset management companies to offer specialised investment strategies, including certain long-short approaches, subject to applicable conditions. They are designed for investors who understand the complexities of specialised strategies and are comfortable evaluating their associated risks.',
        ],
        cards: [
          {
            title: 'Equity Long-Short',
            description:
              'Combines long positions in selected securities with permitted short positions to pursue its investment objective.',
          },
          {
            title: 'Debt Long-Short',
            description:
              "Uses permitted long and short positions in debt and related instruments, subject to the strategy's mandate.",
          },
          {
            title: 'Hybrid Long-Short',
            description:
              'Combines equity and debt exposures with permitted long-short strategies.',
          },
        ],
      },
      {
        eyebrow: '05 / Comparison',
        heading: 'Mutual Funds vs SIF: two investment avenues, different levels of complexity.',
        image: {
          src: '/images/services/pages/mf-comparison.jpeg',
          alt: 'Traditional Funds vs Specialised Funds comparison',
        },
        comparison: {
          headers: ['Feature', 'Mutual Funds', 'SIF'],
          rows: [
            {
              feature: 'Framework',
              col1: 'SEBI mutual fund framework',
              col2: 'Dedicated SEBI SIF framework',
            },
            {
              feature: 'Investment approach',
              col1: 'Conventional scheme strategies',
              col2: 'More specialised strategies, including permitted long-short strategies',
            },
            {
              feature: 'Minimum investment',
              col1: 'Scheme-dependent',
              col2: 'Generally ₹10 lakh across SIF strategies per PAN; exceptions apply',
            },
            {
              feature: 'Complexity',
              col1: 'Varies by scheme',
              col2: 'Can involve additional strategy and liquidity complexity',
            },
            {
              feature: 'Suitability',
              col1: 'Depends on goals, horizon and risk profile',
              col2: 'Depends on eligibility, financial capacity and understanding of strategy risks',
            },
          ],
          footnote:
            'The choice should depend on your objectives, financial capacity, risk tolerance, investment horizon and understanding of the underlying strategy. Neither category is inherently better for every investor.',
        },
      },
      {
        eyebrow: '06 / Retirement Planning',
        heading: "Invest for the life you're building.",
        subheading:
          'Retirement planning is about ensuring that the wealth you accumulate today can support the life you want to lead tomorrow. It involves estimating future needs, accounting for inflation and considering how investments may support future cash flows.',
        steps: [
          {
            step: '01',
            title: 'Accumulation',
            description:
              'Build a retirement corpus through disciplined investing during your working years.',
          },
          {
            step: '02',
            title: 'Transition',
            description:
              'Review your asset allocation as you move from earning an income to drawing on accumulated wealth.',
          },
          {
            step: '03',
            title: 'Distribution',
            description:
              'Plan withdrawals and cash flows to support your retirement lifestyle.',
          },
        ],
        paragraphs: [
          'As a Retirement Planning Advisor in Chennai, Ascent Wealth helps investors explore investment strategies around long-term financial goals and retirement-related needs.',
        ],
      },
      {
        eyebrow: '07 / Why Ascent Wealth',
        heading: 'Investment guidance that starts with understanding you.',
        paragraphs: [
          'Choosing an investment is only one part of the process. Understanding why it belongs in your portfolio is equally important.',
          'At Ascent Wealth, our approach begins with understanding your financial goals, investment horizon and comfort with risk. We help investors explore relevant investment options, understand scheme characteristics and navigate their investment journey with ongoing service support.',
          'For investors looking for a Mutual Fund Agent in Chennai or a Mutual Fund Distributor in Chennai, Ascent Wealth offers investment distribution services and guidance.',
        ],
        cards: [
          {
            title: 'Understand your priorities',
            description: 'Start with your goals, cash flows, and risk comfort before selecting products.',
          },
          {
            title: 'Explore relevant options',
            description: 'Evaluate suitable mutual fund categories and SIF strategies with clarity.',
          },
          {
            title: 'Review as circumstances evolve',
            description: 'Keep your portfolio aligned as your life stages and objectives change.',
          },
        ],
      },
    ],
    faqs: {
      eyebrow: '08 / Frequently Asked Questions',
      heading: 'A few things worth knowing.',
      items: [
        {
          id: 'mf-1',
          question: 'What is a mutual fund and how does it work?',
          answer:
            "A mutual fund pools money from multiple investors and invests it in securities according to a defined objective. Investors hold units in the scheme, and the value of those units changes with the scheme's NAV.",
        },
        {
          id: 'mf-2',
          question: 'What is the difference between SIP and lump sum investing?',
          answer:
            'A SIP invests a predetermined amount at regular intervals. A lump sum investment places an amount in one transaction. The appropriate approach depends on cash flow, goals and market considerations.',
        },
        {
          id: 'mf-3',
          question: 'Are mutual funds safe?',
          answer:
            'Mutual funds are market-linked and carry risk. The type and extent of risk depend on the underlying assets, strategy and scheme characteristics. Returns are not guaranteed.',
        },
        {
          id: 'mf-4',
          question: 'How do I choose a mutual fund?',
          answer:
            "Consider your financial goals, investment horizon, risk tolerance, asset allocation, costs and the scheme's investment mandate before making a decision.",
        },
        {
          id: 'mf-5',
          question: 'What is a Specialised Investment Fund (SIF)?',
          answer:
            "SIF is a distinct category under SEBI's mutual fund framework that permits eligible asset management companies to offer specialised investment strategies.",
        },
        {
          id: 'mf-6',
          question: 'What is the minimum investment for SIF?',
          answer:
            'The general threshold is ₹10 lakh across SIF strategies per PAN, subject to applicable rules and exceptions, including for accredited investors.',
        },
        {
          id: 'mf-7',
          question: 'How are SIFs different from mutual funds?',
          answer:
            'SIFs operate under a specialised framework and can offer more complex strategies, including permitted long-short approaches. Conventional mutual funds offer a wider range of traditional scheme strategies.',
        },
        {
          id: 'mf-8',
          question: 'Are SIF investments suitable for everyone?',
          answer:
            'No. SIF strategies may involve additional complexity and risks. Investors should assess eligibility, strategy, liquidity and potential losses before investing.',
        },
      ],
    },
    finalCta: {
      heading: 'A clearer approach to investing begins with a conversation.',
      description:
        "Whether you're exploring mutual funds, understanding SIF strategies or planning for long-term financial goals, let's make your next investment decision an informed one.",
      ctaLabel: 'Speak to Ascent Wealth',
      ctaHref: '?contact=true',
    },
  },

  aif: {
    slug: 'aif',
    seo: {
      title: 'Alternative Investment Funds (AIF) in Chennai | Ascent Wealth',
      description:
        'Explore Alternative Investment Funds (AIFs), their categories, investment strategies, minimum investment and risks with Ascent Wealth in Chennai.',
      keywords: [
        'Alternative Investment Funds in Chennai',
        'AIF investment',
        'AIF categories',
        'Category I AIF',
        'Category II AIF',
        'Category III AIF',
        'AIF minimum investment',
      ],
    },
    hero: {
      eyebrow: 'Alternative Investment Funds · AIF',
      title: 'Explore beyond the conventional.',
      description:
        'Alternative Investment Funds offer access to investment strategies and asset classes beyond traditional mutual funds. Understand the categories, structures and risks before deciding whether an AIF belongs in your portfolio.',
      primaryCta: { label: 'Understand AIFs', href: '#overview' },
      secondaryCta: { label: 'Speak to Ascent Wealth', href: '?contact=true' },
      highlights: [
        'Specialised investment strategies',
        'Defined fund structures',
        'Higher risk considerations',
      ],
    },
    sections: [
      {
        eyebrow: '02 / What is an AIF?',
        heading: 'A different structure for a different investment opportunity.',
        image: {
          src: '/images/services/pages/aif-what.jpeg',
          alt: 'Private Capital at Work: Private Companies, Real Assets, and Infrastructure',
        },
        paragraphs: [
          'An Alternative Investment Fund (AIF) is a privately pooled investment vehicle that collects funds from eligible investors and invests them according to a defined strategy. AIFs may invest in areas such as private companies, start-ups, real assets, structured opportunities or market-linked strategies, depending on the fund category and mandate.',
          'AIFs are not a single product. Each fund has its own strategy, tenure, liquidity terms, fees and risk profile.',
        ],
        bullets: [
          {
            title: 'Capital is pooled',
            description: 'Investors participate in a privately pooled fund or scheme.',
          },
          {
            title: 'Defined investment mandate',
            description: 'Each scheme follows a stated investment objective and approach.',
          },
          {
            title: 'Professionally managed',
            description: 'The fund manager makes decisions within the fund documents and regulations.',
          },
          {
            title: 'Fund-specific conditions',
            description: 'Tenure, liquidity, fees and exit provisions vary by scheme.',
          },
        ],
      },
      {
        eyebrow: '03 / The Three AIF Categories',
        heading: 'SEBI AIF Categories',
        image: {
          src: '/images/services/pages/aif-categories.jpeg',
          alt: 'AIF Categories: Category I, Category II, and Category III',
        },
        cards: [
          {
            title: 'Category I AIF',
            description:
              'Funds investing in areas considered socially or economically desirable, such as start-ups, early-stage ventures, SMEs, infrastructure and social ventures. Includes venture capital and related fund types.',
          },
          {
            title: 'Category II AIF',
            description:
              'Funds that do not fall under Category I or III and generally do not employ leverage other than for permitted operational requirements. Includes private equity and debt funds.',
          },
          {
            title: 'Category III AIF',
            description:
              'Funds that employ diverse or complex trading strategies and may use leverage, including through investment in listed or unlisted derivatives, subject to regulations.',
          },
        ],
      },
      {
        eyebrow: '04 / Investment Threshold',
        heading: 'Built for investors who can take a longer view.',
        paragraphs: [
          'For most AIF schemes, the general minimum investment is ₹1 crore per investor. Regulatory exceptions apply, including for accredited investors and certain eligible employees or directors. The exact eligibility and minimum can differ by fund type and scheme.',
          'Most AIF schemes must have a minimum corpus of ₹20 crore, with a separate threshold for social impact fund schemes. Always confirm the current terms in the fund’s placement memorandum.',
        ],
      },
      {
        eyebrow: '05 / What to Understand Before You Commit',
        heading: 'Key considerations when evaluating an AIF',
        image: {
          src: '/images/services/pages/aif-journey.jpeg',
          alt: 'The AIF Journey: Commitment, Fund Tenure, and Liquidity',
        },
        bullets: [
          {
            title: 'Investment focus',
            description: 'Understand the asset class, sectors, instruments and investment strategy.',
          },
          {
            title: 'Fund tenure',
            description: 'Review the fund term, extension provisions and expected exit timeline.',
          },
          {
            title: 'Liquidity & fees',
            description: 'Understand lock-ins, transfer restrictions, management fees and performance fees.',
          },
          {
            title: 'Risk & reporting',
            description: 'Review concentration, valuation approach, downside scenarios and investor reporting.',
          },
        ],
      },
      {
        eyebrow: '06 / AIF in Chennai',
        heading: 'Make the fund fit the financial plan.',
        paragraphs: [
          'AIFs can involve higher complexity, limited liquidity and the possibility of substantial loss. Before exploring a fund, consider your existing portfolio, investment horizon, cash-flow needs and ability to bear risk.',
          'Ascent Wealth can help you understand the broad AIF landscape and the questions to ask when evaluating available opportunities. Fund selection and investment decisions should be based on the scheme documents and your suitability.',
        ],
        ctaLabel: 'Start a conversation',
        ctaHref: '?contact=true',
      },
    ],
    faqs: {
      eyebrow: '07 / Frequently Asked Questions',
      heading: 'Common questions about AIFs',
      items: [
        {
          id: 'aif-1',
          question: 'What is an Alternative Investment Fund (AIF)?',
          answer:
            'An AIF is a privately pooled investment vehicle that collects funds from eligible investors and invests according to a defined strategy under SEBI’s AIF framework.',
        },
        {
          id: 'aif-2',
          question: 'What are the three categories of AIFs?',
          answer:
            'Category I generally covers areas such as start-ups, early-stage ventures, SMEs, infrastructure and social ventures. Category II includes funds such as private equity and debt funds that do not fall under Category I or III. Category III uses diverse or complex trading strategies and may employ leverage.',
        },
        {
          id: 'aif-3',
          question: 'What is the minimum investment in an AIF?',
          answer:
            'For most AIF schemes, the general minimum is ₹1 crore per investor. Exceptions apply, including for accredited investors and certain eligible employees or directors. Special rules apply to certain social impact fund schemes. Confirm the applicable threshold for the specific fund.',
        },
        {
          id: 'aif-4',
          question: 'Are AIFs suitable for every investor?',
          answer:
            'No. AIFs can involve complex strategies, higher risk, limited liquidity and longer investment horizons. Suitability depends on an investor’s financial position, objectives, experience and ability to bear losses.',
        },
        {
          id: 'aif-5',
          question: 'Can AIF investments be withdrawn anytime?',
          answer:
            'Not necessarily. Many AIFs have a defined tenure, lock-in or limited redemption and transfer options. Liquidity and exit terms are fund-specific and should be reviewed before investing.',
        },
        {
          id: 'aif-6',
          question: 'Do AIFs guarantee returns?',
          answer:
            'No. AIF investments are subject to investment and market risks. Returns are not guaranteed, and investors may lose part or all of their capital.',
        },
      ],
    },
    finalCta: {
      heading: 'Understand the opportunity. Respect the risk.',
      description:
        'Explore whether an Alternative Investment Fund has a place in your wider financial plan.',
      ctaLabel: 'Speak to Ascent Wealth',
      ctaHref: '?contact=true',
    },
  },

  'portfolio-management-services': {
    slug: 'portfolio-management-services',
    seo: {
      title: 'Portfolio Management Services in Chennai | Ascent Wealth',
      description:
        'Understand Portfolio Management Services (PMS), how they work, key approaches, minimum investment and risks. Explore PMS options with Ascent Wealth in Chennai.',
      keywords: [
        'Portfolio Management Services in Chennai',
        'PMS in Chennai',
        'PMS investment',
        'PMS vs mutual funds',
        'portfolio management services',
        'wealth management in Chennai',
      ],
    },
    hero: {
      eyebrow: 'Portfolio Management Services · PMS',
      title: 'A more considered approach to portfolio management.',
      description:
        'For investors exploring a more personalised investment structure, Portfolio Management Services offer a distinct way to access professionally managed portfolios. Understand the approach, the risks and whether it fits your investment objectives.',
      primaryCta: { label: 'Understand PMS', href: '#overview' },
      secondaryCta: { label: 'Speak to Ascent Wealth', href: '?contact=true' },
      highlights: [
        'Individual portfolio structure',
        'Professional portfolio management',
        'Risk-led decision making',
      ],
      image: {
        src: '/images/services/pages/pms-hero.jpeg',
        alt: 'Portfolio Management Services (PMS)',
      },
    },
    sections: [
      {
        eyebrow: '02 / What is PMS?',
        heading: 'Your portfolio. A defined investment mandate.',
        image: {
          src: '/images/services/pages/pms-what.jpeg',
          alt: 'Separately managed portfolio allocation',
        },
        paragraphs: [
          'Portfolio Management Services (PMS) are investment services offered by SEBI-registered portfolio managers. Unlike a mutual fund, where investors hold units in a pooled scheme, a PMS client holds a separately managed portfolio of securities in their own account, according to the agreed mandate.',
          'The portfolio’s holdings, investment approach, fees and risks depend on the portfolio manager and the specific strategy selected.',
        ],
        bullets: [
          {
            title: 'Separate portfolio',
            description: 'Your holdings are maintained in your own account, subject to the PMS arrangement.',
          },
          {
            title: 'Defined objectives',
            description: 'The strategy follows an agreed investment objective, approach and set of constraints.',
          },
          {
            title: 'Professional execution',
            description: 'Portfolio decisions are made according to the service model and mandate.',
          },
          {
            title: 'Portfolio-level reporting',
            description: 'Investors receive reporting and disclosures from the portfolio manager.',
          },
        ],
      },
      {
        eyebrow: '03 / PMS Approaches',
        heading: 'Types of PMS Service Models',
        cards: [
          {
            title: 'Discretionary PMS',
            description:
              'The portfolio manager makes investment decisions independently within the agreed mandate.',
          },
          {
            title: 'Non-discretionary PMS',
            description:
              'The portfolio manager executes investment decisions in line with the client’s directions, as agreed.',
          },
          {
            title: 'Advisory PMS',
            description:
              'The portfolio manager provides investment advice; the client makes the final investment decisions and executes them.',
          },
        ],
      },
      {
        eyebrow: '04 / Minimum Investment',
        heading: 'Designed for a higher investment threshold.',
        paragraphs: [
          'SEBI’s general minimum investment requirement for PMS is ₹50 lakh per client, in funds or securities. Specific exceptions may apply under the regulations, including for eligible accredited investors. Confirm the current terms with the portfolio manager before proceeding.',
          'Meeting the minimum does not automatically make PMS suitable. Your overall financial position, liquidity needs, investment horizon and ability to absorb losses matter.',
        ],
      },
      {
        eyebrow: '05 / PMS vs Mutual Funds',
        heading: 'Comparing Portfolio Structures',
        comparison: {
          headers: ['Consideration', 'Mutual Funds', 'PMS'],
          rows: [
            {
              feature: 'Structure',
              col1: 'Investors hold units in a pooled investment scheme.',
              col2: 'Client holds a separately managed portfolio of securities.',
            },
            {
              feature: 'Portfolio',
              col1: 'Scheme portfolio is common to all unit holders in that scheme.',
              col2: 'Holdings are maintained for each client, according to the mandate.',
            },
            {
              feature: 'Minimum investment',
              col1: 'Varies by scheme and transaction type.',
              col2: 'Generally ₹50 lakh per client, subject to applicable exceptions.',
            },
            {
              feature: 'Costs & taxes',
              col1: 'Scheme expenses and applicable investor-level taxes.',
              col2: 'Fee structure and tax treatment can differ; review disclosures and seek tax advice.',
            },
            {
              feature: 'Suitability',
              col1: 'Depends on scheme, goals, risk profile and horizon.',
              col2: 'Requires careful assessment of concentration, liquidity, costs and portfolio risks.',
            },
          ],
          footnote:
            'Product structure, fees, taxation, liquidity and risks vary. Refer to the portfolio manager’s disclosure document and client agreement.',
        },
      },
      {
        eyebrow: '06 / Before You Invest',
        heading: 'What to evaluate before choosing a PMS',
        image: {
          src: '/images/services/pages/pms-before-invest.jpeg',
          alt: 'Evaluating PMS investment philosophy, risks, fees, and reporting',
        },
        bullets: [
          {
            title: 'Investment philosophy',
            description: 'Understand the strategy, process, portfolio construction and investment horizon.',
          },
          {
            title: 'Risk & concentration',
            description: 'Review sector exposure, stock concentration, volatility and potential drawdowns.',
          },
          {
            title: 'Fees & liquidity',
            description: 'Understand all charges, exit terms, cash requirements and tax implications.',
          },
          {
            title: 'Reporting & fit',
            description: 'Review disclosures and reporting; assess fit with your wider financial plan.',
          },
        ],
      },
      {
        eyebrow: '07 / PMS in Chennai',
        heading: 'Start with the portfolio you already have.',
        paragraphs: [
          'Before considering a PMS, it helps to understand your existing investments, financial goals, liquidity needs and tolerance for market fluctuations. Ascent Wealth can help you begin that conversation and explore the PMS options available through portfolio managers.',
          'Our focus is on helping you understand the structure and the questions worth asking before making an investment decision.',
        ],
        ctaLabel: 'Start a conversation',
        ctaHref: '?contact=true',
      },
    ],
    faqs: {
      eyebrow: '08 / Frequently Asked Questions',
      heading: 'Common questions about PMS',
      items: [
        {
          id: 'pms-1',
          question: 'What is Portfolio Management Services (PMS)?',
          answer:
            'PMS is an investment service offered by a SEBI-registered portfolio manager. The manager invests and manages a client’s portfolio according to an agreed mandate. In a typical PMS structure, the client holds securities in a separate account rather than units in a pooled mutual fund.',
        },
        {
          id: 'pms-2',
          question: 'What is the minimum investment for PMS in India?',
          answer:
            'The general minimum is ₹50 lakh per client in funds or securities. Regulatory exceptions may apply, including for eligible accredited investors. Confirm the current requirement and eligibility with the portfolio manager.',
        },
        {
          id: 'pms-3',
          question: 'How is PMS different from a mutual fund?',
          answer:
            'A mutual fund pools investors’ money into a scheme and investors hold units. PMS generally maintains a separate portfolio of securities for each client, managed according to the agreed mandate.',
        },
        {
          id: 'pms-4',
          question: 'What are the types of PMS?',
          answer:
            'The common service models are discretionary, non-discretionary and advisory. They differ in who makes the investment decisions and who executes them.',
        },
        {
          id: 'pms-5',
          question: 'Does PMS guarantee returns?',
          answer:
            'No. PMS portfolios are market-linked and can lose value. Past performance does not assure future results, and no return should be treated as guaranteed.',
        },
        {
          id: 'pms-6',
          question: 'What should I check before choosing a PMS?',
          answer:
            'Review the portfolio manager’s registration, investment philosophy, portfolio construction, risk controls, performance disclosures, all fees, liquidity and exit terms. Read the disclosure document and client agreement carefully.',
        },
      ],
    },
    finalCta: {
      heading: 'Make the structure as important as the strategy.',
      description: 'Understand the options before deciding whether PMS belongs in your portfolio.',
      ctaLabel: 'Speak to Ascent Wealth',
      ctaHref: '?contact=true',
    },
  },

  'gift-city': {
    slug: 'gift-city',
    seo: {
      title: 'GIFT City Investment Solutions in Chennai | Ascent Wealth',
      description:
        'Explore investment opportunities through GIFT City IFSC, including global market access and foreign-currency investment options. Understand eligibility, LRS rules and risks with Ascent Wealth.',
      keywords: [
        'GIFT City investment solutions',
        'GIFT City IFSC',
        'invest in GIFT City',
        'global investment options',
        'IFSC investments',
        'LRS investment route',
      ],
    },
    hero: {
      eyebrow: 'GIFT City · International Financial Services Centre',
      title: 'Think beyond borders. Invest with perspective.',
      description:
        'GIFT City’s International Financial Services Centre (IFSC) creates a gateway to a range of international financial products and services from within India. Explore the framework, available routes and considerations before investing.',
      primaryCta: { label: 'Explore GIFT City', href: '#overview' },
      secondaryCta: { label: 'Speak to Ascent Wealth', href: '?contact=true' },
      highlights: [
        'International financial ecosystem',
        'Foreign-currency investment options',
        'Eligibility-led access',
      ],
      image: {
        src: '/images/services/pages/gift-hero.jpeg',
        alt: 'GIFT City IFSC connecting India and Global Markets',
      },
    },
    sections: [
      {
        eyebrow: '02 / What is GIFT City?',
        heading: 'Global financial access, within an Indian IFSC.',
        image: {
          src: '/images/services/pages/gift-ecosystem.jpeg',
          alt: 'Global Financial Ecosystem at GIFT City IFSC',
        },
        paragraphs: [
          'GIFT City, in Gujarat, is home to India’s first operational International Financial Services Centre (IFSC). The IFSC is a special financial jurisdiction where eligible financial institutions can offer permitted cross-border financial products and services under the IFSCA framework.',
          'It brings banking, capital markets, fund management and insurance activity into one international financial ecosystem. The products available to an investor depend on residency, eligibility, provider and product terms.',
        ],
        bullets: [
          {
            title: "India's IFSC",
            description: 'An international financial centre located in GIFT City, Gujarat.',
          },
          {
            title: 'Unified regulator',
            description: 'IFSCA regulates financial products, services and institutions in the IFSC.',
          },
          {
            title: 'Multiple segments',
            description: 'Banking, funds, capital markets, insurance and other financial services.',
          },
          {
            title: 'Eligibility matters',
            description: 'Access depends on investor residency, product rules and applicable regulations.',
          },
        ],
      },
      {
        eyebrow: '03 / What Can Investors Explore?',
        heading: 'International Investment Avenues',
        cards: [
          {
            title: 'Global investment funds',
            description:
              'Explore eligible fund structures and strategies offering exposure to international markets and assets.',
          },
          {
            title: 'Foreign securities & markets',
            description:
              'Access permitted foreign-currency securities and market routes through authorised IFSC providers.',
          },
          {
            title: 'Banking & wealth solutions',
            description:
              'Explore eligible foreign-currency accounts and financial services offered by IFSC Banking Units.',
          },
        ],
        paragraphs: [
          'Availability and eligibility vary by provider, investor category and product documentation.',
        ],
      },
      {
        eyebrow: '04 / For Resident Indian Individuals',
        heading: 'Understand the LRS route before you invest.',
        paragraphs: [
          'Resident Indian individuals may remit funds to an IFSC under the Reserve Bank of India’s Liberalised Remittance Scheme (LRS) for permitted financial products and services. The general LRS limit is USD 250,000 per individual per financial year, subject to applicable rules and conditions.',
          "RBI's July 2024 circular expanded the permitted purposes for remittances to IFSCs. The actual product, account and transaction must still be permitted under the applicable FEMA, RBI and IFSCA framework.",
        ],
      },
      {
        eyebrow: '05 / How to Approach It',
        heading: 'A structured path to cross-border investing',
        bullets: [
          {
            title: 'Establish eligibility',
            description: 'Confirm residency status, investor category and whether the product accepts your profile.',
          },
          {
            title: 'Understand the route',
            description: 'Check LRS, authorised dealer bank requirements, currency and remittance process.',
          },
          {
            title: 'Review the product',
            description: 'Understand underlying assets, fees, liquidity, currency exposure and risk disclosures.',
          },
          {
            title: 'Plan tax & reporting',
            description: 'Check Indian tax treatment, reporting and documentation with qualified professionals.',
          },
        ],
      },
      {
        eyebrow: '06 / GIFT City Investment Guidance',
        heading: 'Make global access part of a considered plan.',
        paragraphs: [
          'International investing introduces additional considerations, including currency movements, overseas market risk, product structure, liquidity, tax treatment and regulatory eligibility.',
          'Ascent Wealth can help you understand the broad GIFT City landscape and explore relevant options. Availability is subject to the product provider’s terms and applicable regulations; not every product is available to every investor.',
        ],
        ctaLabel: 'Start a conversation',
        ctaHref: '?contact=true',
      },
    ],
    faqs: {
      eyebrow: '07 / Frequently Asked Questions',
      heading: 'Common questions about GIFT City',
      items: [
        {
          id: 'gift-1',
          question: 'What is GIFT City IFSC?',
          answer:
            'GIFT City in Gujarat is home to India’s first operational International Financial Services Centre (IFSC). It is a special financial jurisdiction where eligible financial institutions offer permitted international financial products and services under the IFSCA framework.',
        },
        {
          id: 'gift-2',
          question: 'Can resident Indians invest through GIFT City?',
          answer:
            'Resident individuals may access permitted IFSC financial products and services through the RBI’s LRS framework, subject to FEMA, RBI, IFSCA, authorised dealer bank and product-specific conditions. Not every product is available to every investor.',
        },
        {
          id: 'gift-3',
          question: 'What is the LRS limit for resident Indians?',
          answer:
            'The general LRS limit is USD 250,000 per resident individual per financial year (April to March), subject to applicable rules and conditions. Check the current RBI directions and your authorised dealer bank’s process before remitting.',
        },
        {
          id: 'gift-4',
          question: 'What can I invest in through GIFT City?',
          answer:
            'Depending on eligibility and provider, available routes may include IFSC funds, permitted foreign securities and financial services through IFSC Banking Units or other authorised entities. Product availability and terms vary.',
        },
        {
          id: 'gift-5',
          question: 'Are GIFT City investments tax-free for Indian residents?',
          answer:
            'No blanket tax exemption should be assumed. Indian residents are generally subject to Indian tax rules on their income, including eligible foreign investment income. Tax treatment depends on the product and investor circumstances; obtain current tax advice.',
        },
        {
          id: 'gift-6',
          question: 'Is investing through GIFT City risk-free?',
          answer:
            'No. Investments can carry market, currency, liquidity, issuer and product-structure risks. Review the product documents and understand the risks before investing.',
        },
      ],
    },
    finalCta: {
      heading: 'Explore global opportunities with clarity.',
      description: 'Understand the route, the product and the risks before taking the next step.',
      ctaLabel: 'Speak to Ascent Wealth',
      ctaHref: '?contact=true',
    },
  },

  insurance: {
    slug: 'insurance',
    seo: {
      title: 'Life & Health Insurance in Chennai | Ascent Wealth',
      description:
        'Explore life and health insurance solutions with Ascent Wealth. Understand protection needs, compare policy features and make informed decisions.',
      keywords: [
        'Life Insurance in Chennai',
        'Health Insurance in Chennai',
        'Term Insurance',
        'Insurance Advisor in Chennai',
        'Family Health Cover',
      ],
    },
    hero: {
      eyebrow: 'Life & Health Insurance',
      title: 'Protection for the life you’re building.',
      description:
        'Thoughtful insurance choices can help protect your family, your health and the financial plans you’re working towards. Start with the cover you need—not the product you’re being sold.',
      primaryCta: { label: 'Explore Your Protection Needs', href: '#overview' },
      secondaryCta: { label: 'Speak with Ascent Wealth', href: '?contact=true' },
      image: {
        src: '/images/services/pages/insurance-hero.jpeg',
        alt: 'Protect What Matters with Life & Health Insurance',
      },
    },
    sections: [
      {
        eyebrow: '02 / Introduction',
        heading: 'A stronger financial plan makes room for the unexpected.',
        paragraphs: [
          'Insurance is there to help absorb financial shocks. The right cover depends on your responsibilities, existing protection, health needs and budget.',
          'We help you approach the decision with clarity—understanding what needs protecting, what a policy actually covers and which conditions deserve a closer look.',
        ],
        calloutQuote:
          'Good protection is not about buying more. It is about knowing what matters—and covering it well.',
      },
      {
        eyebrow: '03 / The Foundations',
        heading: 'Two essential layers of protection.',
        cards: [
          {
            title: 'Life Insurance',
            description:
              'Life cover can provide financial support to the people who depend on you if you are no longer there. Term insurance is designed primarily to provide a life cover for a defined period, in return for premiums.',
          },
          {
            title: 'Health Insurance',
            description:
              'Health cover can help meet eligible medical and hospitalisation expenses, subject to the policy’s limits, exclusions, waiting periods and claim conditions.',
          },
        ],
      },
      {
        eyebrow: '04 / Look Beyond the Premium',
        heading: 'The details that make a difference.',
        image: {
          src: '/images/services/pages/insurance-details.jpeg',
          alt: 'Health insurance coverage checklist: Hospitalisation, Treatment Costs, Day Care Procedures, Cashless Access',
        },
        bullets: [
          {
            title: 'What is covered?',
            description:
              'Review benefits, sum insured, policy term, add-ons and the situations in which a claim may be paid.',
          },
          {
            title: 'What is not covered?',
            description:
              'Understand exclusions, waiting periods, pre-existing disease terms, room limits, co-payments and deductibles.',
          },
          {
            title: 'How does it work?',
            description:
              'Check the claims process, cashless hospital network where relevant, renewal conditions and service support.',
          },
        ],
      },
      {
        eyebrow: '05 / A Clearer Way to Choose',
        heading: 'Start with your needs. Then compare.',
        steps: [
          {
            step: '01',
            title: 'Map your responsibilities',
            description: 'Consider dependants, income, loans, future commitments and existing policies.',
          },
          {
            step: '02',
            title: 'Identify the gaps',
            description: 'Understand where current life or health cover may fall short.',
          },
          {
            step: '03',
            title: 'Compare the wording',
            description: 'Look at benefits, exclusions, waiting periods, limits, premiums and insurer service.',
          },
          {
            step: '04',
            title: 'Review over time',
            description: 'Revisit your protection when your family, finances or health needs change.',
          },
        ],
      },
    ],
    faqs: {
      eyebrow: '06 / Frequently Asked Questions',
      heading: 'Before you decide.',
      items: [
        {
          id: 'ins-1',
          question: 'How much life insurance do I need?',
          answer:
            'There is no single amount that suits everyone. Consider the income your family may need to replace, outstanding liabilities, future goals, existing assets and any life cover already in place.',
        },
        {
          id: 'ins-2',
          question: 'Is employer-provided health insurance enough?',
          answer:
            'Employer cover can be useful, but it may change when you change jobs or leave employment. Review its sum insured, who is covered, benefits and continuity before deciding whether separate personal cover is appropriate.',
        },
        {
          id: 'ins-3',
          question: 'What is a pre-existing disease waiting period?',
          answer:
            'It is the period specified in a health policy during which claims related to disclosed pre-existing diseases may not be covered. Under the applicable 2024 health insurance rules, this waiting period can be up to 36 months of continuous coverage. Check the specific policy wording.',
        },
        {
          id: 'ins-4',
          question: 'What should I disclose when applying?',
          answer:
            'Provide complete and accurate information about medical history, existing policies, lifestyle and other details requested in the proposal. Do not leave out information that may affect underwriting or a future claim.',
        },
        {
          id: 'ins-5',
          question: 'Can I review a policy after buying it?',
          answer:
            'Eligible life and new individual health policies with a term of at least one year have a 30-day free-look period from receipt of the policy document. Applicable deductions and conditions may apply if you cancel.',
        },
        {
          id: 'ins-6',
          question: 'Is life insurance the same as an investment?',
          answer:
            'No. The primary purpose of term insurance is protection. Other life insurance products may combine insurance and savings or investment features, but their costs, benefits, risks and terms should be evaluated separately.',
        },
      ],
    },
    finalCta: {
      heading: 'Let’s review what matters to you.',
      description:
        'Start a conversation about your family’s protection needs and the insurance options worth understanding.',
      ctaLabel: 'Speak with Ascent Wealth',
      ctaHref: '?contact=true',
    },
    footerNote:
      'Insurance products are subject to the terms, conditions, exclusions and underwriting of the respective insurer. Information on this page is for general awareness and is not a substitute for the policy document. Product availability and distribution arrangements are subject to applicable authorisations.',
  },
};
