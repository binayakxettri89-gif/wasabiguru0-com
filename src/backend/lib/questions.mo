import Types "../types/questions";
import List "mo:core/List";

module {
  public type Question = Types.Question;
  public type QuestionId = Types.QuestionId;

  public func init() : List.List<Question> {
    let qs = List.empty<Question>();

    // ── MACROECONOMICS ──────────────────────────────────────────────────────

    // National Income
    qs.add({
      id = 1;
      chapter = "National Income";
      questionType = #MCQ;
      text = "Which of the following is included in Gross Domestic Product (GDP)?";
      options = ?[
        "Services of a housewife",
        "Sale of second-hand goods",
        "Salaries paid to government employees",
        "Transfer payments by the government",
      ];
      correctAnswer = "Salaries paid to government employees";
      explanation = "GDP includes factor payments such as wages and salaries paid to government employees for productive services. Transfer payments (pensions, unemployment allowance) are excluded as they involve no production. Services of housewives and second-hand sales are also excluded.";
      marks = 1;
    });

    qs.add({
      id = 2;
      chapter = "National Income";
      questionType = #MCQ;
      text = "If GNP at market price is ₹500 crore and Net Factor Income from Abroad (NFIA) is ₹(−20) crore, what is GDP at market price?";
      options = ?["₹480 crore", "₹520 crore", "₹500 crore", "₹460 crore"];
      correctAnswer = "₹520 crore";
      explanation = "GDP at MP = GNP at MP − NFIA. Therefore GDP = 500 − (−20) = ₹520 crore. NFIA being negative means factor payments going abroad exceed receipts from abroad.";
      marks = 1;
    });

    qs.add({
      id = 3;
      chapter = "National Income";
      questionType = #MCQ;
      text = "Value Added by a firm is equal to:";
      options = ?[
        "Value of output minus value of intermediate consumption",
        "Value of output plus depreciation",
        "Value of output minus wages",
        "Value of output plus net exports",
      ];
      correctAnswer = "Value of output minus value of intermediate consumption";
      explanation = "Value Added = Value of Output − Intermediate Consumption. It measures the contribution of each production unit to the nation's output, avoiding double counting of inputs purchased from other firms.";
      marks = 1;
    });

    qs.add({
      id = 4;
      chapter = "National Income";
      questionType = #ShortAnswer;
      text = "Distinguish between Gross National Product (GNP) and Net National Product (NNP). How is NNP at factor cost calculated?";
      options = null;
      correctAnswer = "NNP at FC = GNP at MP − Depreciation − Net Indirect Taxes";
      explanation = "GNP at MP includes depreciation (consumption of fixed capital), while NNP at MP excludes it. NNP at factor cost is further obtained by subtracting net indirect taxes (indirect taxes minus subsidies) from NNP at market price, giving the income accruing to factors of production.";
      marks = 3;
    });

    qs.add({
      id = 5;
      chapter = "National Income";
      questionType = #ShortAnswer;
      text = "Explain the value-added method of measuring national income. What precautions should be taken?";
      options = null;
      correctAnswer = "Sum of value added by all production units in all sectors";
      explanation = "The value-added method sums the net value added (output value minus intermediate consumption) by all producing units in primary, secondary, and tertiary sectors. Precautions: (1) Avoid double counting by using only value added, not gross value of output. (2) Include only domestically produced goods and services within the reference year. (3) Imputed values (like owner-occupied housing rent) must be included.";
      marks = 4;
    });

    qs.add({
      id = 6;
      chapter = "National Income";
      questionType = #LongAnswer;
      text = "Explain the income method of measuring National Income. What items are included and what precautions are taken?";
      options = null;
      correctAnswer = "NI = Compensation of employees + Operating surplus + Mixed income + NFIA";
      explanation = "The income method sums factor incomes earned during a year: (1) Compensation of employees (wages, salaries, allowances, employers' PF contribution). (2) Operating surplus = rent + interest + profits. (3) Mixed income of self-employed. NFIA is added to convert domestic income to national income. Precautions: Transfer payments (pensions, gifts, scholarships) are excluded as they are not payments for productive services. Income from illegal activities is excluded. Windfall gains (lottery) are excluded. Only factor incomes are included, not transfer incomes.";
      marks = 6;
    });

    // Money and Banking
    qs.add({
      id = 7;
      chapter = "Money and Banking";
      questionType = #MCQ;
      text = "Which of the following is NOT a function of the Reserve Bank of India?";
      options = ?[
        "Acts as lender of last resort",
        "Issues currency notes",
        "Accepts deposits from the general public",
        "Controls credit in the economy",
      ];
      correctAnswer = "Accepts deposits from the general public";
      explanation = "The RBI does not accept deposits from the general public — that is a function of commercial banks. The RBI's primary roles include currency issuance, acting as banker to the government, lender of last resort, and controlling credit through monetary policy instruments.";
      marks = 1;
    });

    qs.add({
      id = 8;
      chapter = "Money and Banking";
      questionType = #MCQ;
      text = "If the Legal Reserve Ratio (LRR) is 20%, what is the money multiplier?";
      options = ?["2", "4", "5", "20"];
      correctAnswer = "5";
      explanation = "Money Multiplier = 1 / LRR = 1 / 0.20 = 5. This means every ₹1 of initial deposit can lead to ₹5 of total money supply through the process of credit creation by commercial banks.";
      marks = 1;
    });

    qs.add({
      id = 9;
      chapter = "Money and Banking";
      questionType = #ShortAnswer;
      text = "Explain the process of credit creation by commercial banks with a suitable example.";
      options = null;
      correctAnswer = "Banks create credit through successive rounds of lending; Credit = Initial Deposit × (1/LRR)";
      explanation = "When a bank receives an initial deposit, it keeps a fraction (LRR) as reserve and lends the rest. The borrower deposits this in another bank, which again keeps LRR and lends the rest. This process continues. Example: Initial deposit ₹1,000, LRR = 20%. Total credit created = ₹1,000 × (1/0.20) = ₹5,000. Thus banks create credit that is a multiple of the initial deposit.";
      marks = 4;
    });

    qs.add({
      id = 10;
      chapter = "Money and Banking";
      questionType = #LongAnswer;
      text = "Describe the instruments of monetary policy used by the Reserve Bank of India to control credit. Explain quantitative and qualitative measures.";
      options = null;
      correctAnswer = "Quantitative: Bank Rate, CRR, SLR, Open Market Operations, Repo Rate; Qualitative: Margin requirements, moral suasion, selective credit controls";
      explanation = "Quantitative instruments affect the overall volume of credit: (1) Bank Rate — the rate at which RBI lends to commercial banks; raising it makes credit costlier. (2) Cash Reserve Ratio (CRR) — minimum cash % banks must maintain with RBI; increasing CRR reduces credit capacity. (3) Statutory Liquidity Ratio (SLR) — proportion of deposits held in liquid assets. (4) Open Market Operations — RBI buys/sells government securities to inject/absorb liquidity. (5) Repo Rate — rate for short-term borrowing from RBI. Qualitative instruments affect the direction of credit: (1) Margin requirements — RBI fixes margins on loans against securities. (2) Moral suasion — RBI persuades banks to follow its directives. (3) Selective credit controls — directing credit to or away from specific sectors to check inflation or promote priority sector lending.";
      marks = 6;
    });

    // Fiscal Policy / Government Budget
    qs.add({
      id = 11;
      chapter = "Government Budget";
      questionType = #MCQ;
      text = "Revenue Deficit in a government budget refers to:";
      options = ?[
        "Revenue receipts less capital receipts",
        "Revenue expenditure less revenue receipts",
        "Total expenditure less total receipts",
        "Capital expenditure less capital receipts",
      ];
      correctAnswer = "Revenue expenditure less revenue receipts";
      explanation = "Revenue Deficit = Revenue Expenditure − Revenue Receipts. It indicates the extent to which the government is borrowing to meet its day-to-day (non-capital) expenses and signifies dissaving by the government.";
      marks = 1;
    });

    qs.add({
      id = 12;
      chapter = "Government Budget";
      questionType = #MCQ;
      text = "Which of the following is a capital receipt in the government budget?";
      options = ?[
        "Corporation tax",
        "Dividends from public sector undertakings",
        "Borrowings from the public",
        "Grants-in-aid from foreign governments",
      ];
      correctAnswer = "Borrowings from the public";
      explanation = "Capital receipts are those that either create a liability or reduce an asset: borrowings increase government liabilities. Corporation tax and dividends are revenue receipts. Grants are categorised as revenue receipts in India's budget classification.";
      marks = 1;
    });

    qs.add({
      id = 13;
      chapter = "Government Budget";
      questionType = #ShortAnswer;
      text = "Differentiate between revenue expenditure and capital expenditure in the government budget, giving two examples of each.";
      options = null;
      correctAnswer = "Revenue: recurring, does not create assets; Capital: creates assets or reduces liabilities";
      explanation = "Revenue expenditure is recurring in nature and does not create assets or reduce liabilities — e.g., payment of salaries, interest on past debt. Capital expenditure is non-recurring, creates assets or reduces liabilities — e.g., construction of highways, repayment of loans. The distinction is important because capital expenditure contributes to the country's productive capacity.";
      marks = 3;
    });

    qs.add({
      id = 14;
      chapter = "Government Budget";
      questionType = #LongAnswer;
      text = "What are the objectives of a government budget? Explain the measures a government can adopt to correct a deflationary gap.";
      options = null;
      correctAnswer = "Objectives: resource allocation, redistribution, economic stability, infrastructure; Deflationary gap corrected by expansionary fiscal policy";
      explanation = "Objectives of a government budget: (1) Allocation of resources — directing resources to socially desirable sectors. (2) Redistribution of income — through progressive taxation and welfare expenditure. (3) Economic stabilisation — combating inflation and deflation. (4) Managing public enterprises and infrastructure. To correct a deflationary gap (excess supply / inadequate demand), the government adopts expansionary fiscal policy: (a) Increase government expenditure on public works, creating employment and boosting demand. (b) Reduce taxes — especially direct taxes — to raise disposable income and consumption. (c) Increase transfer payments (unemployment benefit, subsidies) to increase purchasing power of poor. These measures shift the AD curve rightward, closing the deflationary gap and raising equilibrium output towards full employment.";
      marks = 6;
    });

    // Balance of Payments
    qs.add({
      id = 15;
      chapter = "Balance of Payments";
      questionType = #MCQ;
      text = "Which of the following is recorded on the credit side of the Current Account of the Balance of Payments?";
      options = ?[
        "Imports of goods",
        "Remittances sent abroad",
        "Exports of services",
        "Purchase of foreign assets",
      ];
      correctAnswer = "Exports of services";
      explanation = "Credits in the Current Account represent foreign exchange receipts: exports of goods and services, investment income received, and unilateral transfers received. Imports of goods/services, remittances sent abroad, and purchase of foreign assets are debits (foreign exchange payments).";
      marks = 1;
    });

    qs.add({
      id = 16;
      chapter = "Balance of Payments";
      questionType = #ShortAnswer;
      text = "Distinguish between Balance of Trade and Balance of Payments. Why is the Balance of Payments always in balance?";
      options = null;
      correctAnswer = "BoT covers only visible trade; BoP covers all economic transactions and always balances through official reserves";
      explanation = "Balance of Trade (BoT) records only visible (merchandise) exports and imports. Balance of Payments (BoP) is a comprehensive record of all economic transactions — current account (goods, services, income, transfers) and capital/financial account. BoP always balances because any deficit in the current and capital accounts is financed by a corresponding change in official foreign exchange reserves (accommodating transactions), ensuring the overall BoP = 0.";
      marks = 3;
    });

    // Employment
    qs.add({
      id = 17;
      chapter = "Employment";
      questionType = #MCQ;
      text = "Disguised unemployment is mainly found in:";
      options = ?[
        "Industrial sector",
        "Service sector",
        "Agricultural sector",
        "Mining sector",
      ];
      correctAnswer = "Agricultural sector";
      explanation = "Disguised unemployment exists when more workers are employed than actually required, so marginal productivity of labour is zero. It is prevalent in the agricultural sector in India where family members work on small landholdings and removing some would not reduce output.";
      marks = 1;
    });

    qs.add({
      id = 18;
      chapter = "Employment";
      questionType = #ShortAnswer;
      text = "Define structural unemployment and cyclical unemployment. How does an economy address structural unemployment?";
      options = null;
      correctAnswer = "Structural: mismatch of skills; Cyclical: lack of aggregate demand";
      explanation = "Structural unemployment arises due to a mismatch between the skills workers possess and the skills demanded by employers, often caused by technological change or industrial shifts. Cyclical unemployment arises due to a downturn in economic activity (low aggregate demand). Structural unemployment is addressed through retraining programmes, vocational education, and policies encouraging labour mobility between sectors and regions.";
      marks = 3;
    });

    // Inflation
    qs.add({
      id = 19;
      chapter = "Inflation";
      questionType = #MCQ;
      text = "Which of the following best describes 'demand-pull inflation'?";
      options = ?[
        "Rise in prices due to increase in cost of production",
        "Rise in prices due to excess aggregate demand over aggregate supply",
        "Rise in prices due to increase in import prices",
        "Rise in prices due to rise in wages",
      ];
      correctAnswer = "Rise in prices due to excess aggregate demand over aggregate supply";
      explanation = "Demand-pull inflation occurs when aggregate demand in the economy exceeds aggregate supply at full-employment level, pulling prices upward. Cost-push inflation, on the other hand, is caused by rising costs of production (wages, raw materials) that push prices up from the supply side.";
      marks = 1;
    });

    qs.add({
      id = 20;
      chapter = "Inflation";
      questionType = #ShortAnswer;
      text = "Explain the effects of inflation on debtors and creditors. Who gains and who loses?";
      options = null;
      correctAnswer = "Debtors gain, creditors lose during inflation";
      explanation = "During inflation, the real value of money falls. Debtors gain because they repay loans in money of lower purchasing power than when they borrowed. Creditors (lenders) lose because the money they receive back has less real value. Fixed-income earners (like pensioners, salaried employees) also lose because their nominal income remains constant while prices rise, reducing real income.";
      marks = 3;
    });

    // ── INDIAN ECONOMIC DEVELOPMENT ─────────────────────────────────────────

    // Economic Planning
    qs.add({
      id = 21;
      chapter = "Economic Planning";
      questionType = #MCQ;
      text = "Which body was responsible for formulating Five-Year Plans in India before it was dissolved in 2014?";
      options = ?[
        "Finance Commission",
        "Planning Commission",
        "National Development Council",
        "NITI Aayog",
      ];
      correctAnswer = "Planning Commission";
      explanation = "The Planning Commission of India, established in 1950, was responsible for formulating Five-Year Plans. It was dissolved in January 2015 and replaced by NITI Aayog (National Institution for Transforming India), which acts as a policy think-tank rather than a planning body.";
      marks = 1;
    });

    qs.add({
      id = 22;
      chapter = "Economic Planning";
      questionType = #ShortAnswer;
      text = "What were the main objectives of India's Five-Year Plans? How did priorities shift over the plan periods?";
      options = null;
      correctAnswer = "Growth, modernisation, self-reliance, equity";
      explanation = "The four broad objectives were: (1) Growth — increase in national income and per capita income. (2) Modernisation — adoption of new technology and diversification. (3) Self-reliance — reducing dependence on foreign aid and imports. (4) Equity — reducing inequality in income and wealth distribution. Early plans (1st–3rd) prioritised agriculture and heavy industry; later plans shifted focus to poverty alleviation, employment generation, and human development.";
      marks = 4;
    });

    // Agriculture
    qs.add({
      id = 23;
      chapter = "Agriculture";
      questionType = #MCQ;
      text = "The Green Revolution in India was primarily associated with which crop?";
      options = ?["Cotton", "Wheat and Rice", "Sugarcane", "Pulses"];
      correctAnswer = "Wheat and Rice";
      explanation = "The Green Revolution (mid-1960s) introduced High Yielding Variety (HYV) seeds, primarily for wheat (especially in Punjab, Haryana, and western UP) and later rice. It significantly increased food grain production, helping India achieve near self-sufficiency in food grains.";
      marks = 1;
    });

    qs.add({
      id = 24;
      chapter = "Agriculture";
      questionType = #ShortAnswer;
      text = "What is the importance of land reforms in India? Mention any two major land reform measures undertaken after Independence.";
      options = null;
      correctAnswer = "Land reforms: abolish intermediaries, fix ceiling, consolidate holdings";
      explanation = "Land reforms were essential to remove the exploitative zamindari and jagirdari systems, reduce inequality in land ownership, and increase agricultural productivity. Major measures: (1) Abolition of intermediaries (zamindars) — land ownership was transferred to actual tillers. (2) Land ceiling legislation — maximum limit on land holding to redistribute surplus land to landless poor and small farmers, promoting equity.";
      marks = 3;
    });

    // Poverty and Human Development
    qs.add({
      id = 25;
      chapter = "Poverty";
      questionType = #ShortAnswer;
      text = "Distinguish between absolute poverty and relative poverty. Which measure does India officially use?";
      options = null;
      correctAnswer = "Absolute: below minimum subsistence; Relative: lower than average standard; India uses absolute poverty line";
      explanation = "Absolute poverty measures the inability to meet a defined minimum level of consumption (food, clothing, shelter) — those below this poverty line are considered poor. Relative poverty measures inequality in income distribution, comparing the poor to the median or average income. India officially uses the absolute poverty line, defined in terms of per capita monthly expenditure required to meet a minimum caloric intake (2,400 kcal/day in rural areas; 2,100 kcal/day in urban areas), as recommended by the Tendulkar and Rangarajan committees.";
      marks = 3;
    });

    qs.add({
      id = 26;
      chapter = "Human Capital";
      questionType = #LongAnswer;
      text = "Explain the concept of human capital formation. How does investment in education and health contribute to economic development in India?";
      options = null;
      correctAnswer = "Human capital = knowledge, skills, health; investment raises productivity and growth";
      explanation = "Human capital formation refers to the process of acquiring and increasing the skills, knowledge, and health of the population that enhances productive capacity. Unlike physical capital, human capital is embodied in individuals. Investment in education: (1) Increases literacy and technical skills, improving labour productivity. (2) Promotes innovation, entrepreneurship, and adoption of technology. (3) Reduces poverty by improving earning capacity. Investment in health: (1) Reduces mortality and morbidity, raising the workforce participation rate. (2) Increases life expectancy, allowing individuals to contribute productively for longer. (3) Reduces absenteeism and improves worker efficiency. Together, education and health create a virtuous cycle: a healthy, educated population generates higher income, enabling more public and private investment, which further drives economic development. India's poor performance in human development indices (HDI) reflects underinvestment in these areas, but recent schemes like RTE, Ayushman Bharat are positive steps.";
      marks = 6;
    });

    // Infrastructure
    qs.add({
      id = 27;
      chapter = "Infrastructure";
      questionType = #MCQ;
      text = "Which of the following is an example of social infrastructure?";
      options = ?["Roads", "Power plants", "Schools and hospitals", "Ports"];
      correctAnswer = "Schools and hospitals";
      explanation = "Infrastructure is classified into economic infrastructure (power, transport, communication) and social infrastructure (education, health, housing). Schools and hospitals belong to social infrastructure as they support human capital development. Roads, power plants, and ports are economic infrastructure that directly support productive activities.";
      marks = 1;
    });

    // Environment
    qs.add({
      id = 28;
      chapter = "Environment and Sustainable Development";
      questionType = #ShortAnswer;
      text = "What is sustainable development? State any three strategies to achieve it in the Indian context.";
      options = null;
      correctAnswer = "Development that meets present needs without compromising future generations' ability to meet their needs";
      explanation = "Sustainable development, as defined by the Brundtland Commission (1987), meets present needs without compromising future generations' needs. Strategies for India: (1) Promote renewable energy sources (solar, wind) to reduce dependence on fossil fuels and cut carbon emissions. (2) Implement stricter pollution control norms for industries and vehicles to protect air and water quality. (3) Adopt sustainable agricultural practices — organic farming, water conservation, and soil management — to prevent land degradation and ensure food security in the long run.";
      marks = 3;
    });

    // Globalisation
    qs.add({
      id = 29;
      chapter = "Globalisation";
      questionType = #LongAnswer;
      text = "What is globalisation? Discuss the impact of globalisation on the Indian economy with reference to industry, agriculture, and employment.";
      options = null;
      correctAnswer = "Globalisation: integration of domestic economy with world economy; mixed impact on industry, agriculture, employment";
      explanation = "Globalisation refers to the process of integrating the domestic economy with the world economy through free trade, investment flows, technology transfer, and migration. Impact on Industry: Positive — access to foreign technology, FDI inflows, expansion of IT and services sector. Negative — domestic industries (textiles, small-scale) face competition from cheap imports, leading to closure and job losses. Impact on Agriculture: Negative — farmers forced to compete with heavily subsidised foreign agricultural products; shift to cash crops increases market risk and debt; traditional food crops neglected. Positive — access to global markets for export-oriented products. Impact on Employment: Positive — growth of IT, BPO, export-oriented manufacturing creates high-quality jobs. Negative — liberalisation led to retrenchment in public sector and traditional manufacturing; informal sector jobs remain low-paid and insecure. Overall, globalisation has created a dual economy — benefiting skilled workers and modern sectors while marginalising unskilled labour and small farmers.";
      marks = 6;
    });

    qs;
  };

  public func getAll(questions : List.List<Question>) : [Question] {
    questions.toArray();
  };

  public func getByChapter(questions : List.List<Question>, chapter : Text) : [Question] {
    questions.filter(func(q) { q.chapter == chapter }).toArray();
  };
};
