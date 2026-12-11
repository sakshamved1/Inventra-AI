import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BrandMark from '../components/BrandMark';

const metrics = [
  { value: '10,000+', label: 'SKUs monitored' },
  { value: '< 2s', label: 'Typical query time' },
  { value: '99.8%', label: 'Forecast precision' },
  { value: '40%', label: 'Less excess stock' },
];

const features = [
  {
    icon: 'space_dashboard',
    eyebrow: '01 / OPERATIONS',
    title: 'See the whole picture.',
    description:
      'Bring stock levels, product movement, and operational signals into one clear workspace.',
    to: '/dashboard',
  },
  {
    icon: 'query_stats',
    eyebrow: '02 / FORECASTING',
    title: 'Stay ahead of demand.',
    description:
      'Spot changing stock patterns early and make replenishment decisions with more context.',
    to: '/inventory',
  },
  {
    icon: 'forum',
    eyebrow: '03 / INTELLIGENCE',
    title: 'Ask better questions.',
    description:
      'Explore your inventory in plain language and get useful answers without digging through reports.',
    to: '/ai-assistant',
  },
];

const chartBars = [34, 48, 40, 58, 46, 68, 54, 74, 61, 83, 67, 91];

const Landing = () => {
  const [consoleQuery, setConsoleQuery] = useState(
    'Which items should I reorder this week?'
  );
  const [consoleOutput, setConsoleOutput] = useState(
    'Two products are nearing their reorder points. Review current demand and supplier lead times before placing your next order.'
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleConsoleSubmit = (event) => {
    event.preventDefault();
    if (!consoleQuery.trim() || isAnalyzing) return;

    setIsAnalyzing(true);
    setTimeout(() => {
      setConsoleOutput(
        `Your question: "${consoleQuery.trim()}". Explore stock levels and recent movement in your workspace for the full picture.`
      );
      setIsAnalyzing(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#F6F4EF] font-body text-[#252824] antialiased selection:bg-[#B79A62]/25 selection:text-[#252824]">
      <header className="sticky top-0 z-50 border-b border-[#252824]/[0.06] bg-[#F6F4EF]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link className="flex items-center gap-3" to="/" aria-label="Inventra AI home">
            <BrandMark className="h-10 w-10 rounded-xl" />
            <span className="font-headline text-lg font-semibold tracking-tight text-[#252824]">
              Inventra <span className="text-[#8D7446]">AI</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            <a className="text-sm text-[#686D64] transition-colors hover:text-[#252824]" href="#platform">
              Platform
            </a>
            <a className="text-sm text-[#686D64] transition-colors hover:text-[#252824]" href="#features">
              Capabilities
            </a>
            <Link className="text-sm text-[#686D64] transition-colors hover:text-[#252824]" to="/inventory">
              Inventory
            </Link>
            <Link className="text-sm text-[#686D64] transition-colors hover:text-[#252824]" to="/ai-assistant">
              AI assistant
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link className="hidden px-2 py-2 text-sm font-medium text-[#555B53] transition-colors hover:text-[#252824] sm:inline-flex" to="/login">
              Sign in
            </Link>
            <Link
              className="inline-flex items-center gap-2 rounded-lg bg-[#202622] px-4 py-2.5 text-sm font-medium text-[#F6F4EF] shadow-[0_4px_12px_rgba(32,38,34,0.1)] transition-all motion-safe:hover:-translate-y-0.5 hover:bg-[#343D36] hover:shadow-[0_9px_22px_rgba(32,38,34,0.16)] motion-safe:active:scale-[0.98] sm:px-5"
              to="/register"
            >
              Get started
              <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section id="platform" className="relative overflow-hidden border-b border-[#252824]/[0.06]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 82% 18%, rgba(183,154,98,0.12), transparent 34%), linear-gradient(180deg, #F6F4EF 0%, #EFEEE7 100%)',
            }}
          />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:px-12 lg:pb-24 lg:pt-20">
            <div className="relative z-10">
              <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#D8D3C7] bg-[#FBFAF7]/80 px-3.5 py-2 text-[11px] font-medium tracking-[0.13em] text-[#686D64]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#71816F]" />
                INVENTORY, IN BETTER FOCUS
              </div>
              <h1 className="max-w-xl font-headline text-5xl font-semibold leading-[1.03] tracking-[-0.045em] text-[#252824] sm:text-6xl lg:text-[4.35rem]">
                Make room for
                <span className="mt-1 block font-editorial font-normal italic tracking-[-0.025em] text-[#8D7446]">
                  better decisions.
                </span>
              </h1>
              <p className="mt-7 max-w-lg text-base leading-7 text-[#686D64] sm:text-lg sm:leading-8">
                Know what you have, what is moving, and what needs attention.
                Inventra brings your inventory signals into one thoughtful workspace.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#202622] px-6 py-3.5 text-sm font-medium text-[#F6F4EF] shadow-[0_8px_24px_rgba(32,38,34,0.16)] transition-all motion-safe:hover:-translate-y-0.5 hover:bg-[#343D36] motion-safe:active:scale-[0.98]"
                  to="/register"
                >
                  Explore Inventra
                  <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                </Link>
                <Link
                  className="inline-flex items-center gap-2 rounded-lg px-5 py-3.5 text-sm font-medium text-[#555B53] transition-colors hover:bg-white/60 hover:text-[#252824]"
                  to="/login"
                >
                  Sign in
                  <span className="material-symbols-outlined text-[17px]">east</span>
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#73786F]">
                <span className="inline-flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-[#8D7446]">check_circle</span>
                  A clear view of your stock
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-[#8D7446]">check_circle</span>
                  Useful answers, without the digging
                </span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="relative mx-auto w-full max-w-[680px] lg:max-w-none"
            >
              <div className="relative min-h-[360px] overflow-hidden rounded-[26px] border border-[#D8D4C9] bg-[#D9D8CE] p-4 shadow-[0_30px_90px_rgba(40,43,37,0.16)] sm:min-h-[470px] sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(160deg, rgba(246,244,239,0.84) 0%, rgba(214,216,203,0.45) 42%, rgba(129,144,122,0.62) 100%)',
                  }}
                />
                <div aria-hidden="true" className="absolute -bottom-16 -left-16 h-48 w-[130%] rounded-[50%] bg-[#A6AD98]/70 blur-[1px]" />
                <div aria-hidden="true" className="absolute -bottom-24 -right-20 h-56 w-[90%] rounded-[50%] bg-[#7E8C77]/75 blur-[1px]" />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#4E5B4D]/20 to-transparent" />

                <div className="relative overflow-hidden rounded-xl border border-[#D7D8D3] bg-[#FCFCFA] shadow-[0_20px_55px_rgba(33,38,32,0.2)]">
                  <div className="flex h-10 items-center justify-between border-b border-[#ECECE8] px-3 sm:px-4">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[#C9C6BD]" />
                      <span className="h-2 w-2 rounded-full bg-[#D4D1C8]" />
                      <span className="h-2 w-2 rounded-full bg-[#DBD9D1]" />
                    </div>
                    <span className="text-[9px] font-medium tracking-[0.12em] text-[#8C9088] sm:text-[10px]">
                      INVENTRA / OVERVIEW
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8E8E1] text-[9px] font-semibold text-[#565D54]">
                      SK
                    </span>
                  </div>

                  <div className="grid min-h-[300px] grid-cols-[76px_1fr] sm:min-h-[365px] sm:grid-cols-[124px_1fr]">
                    <aside className="border-r border-[#ECECE8] bg-[#F8F8F5] px-2 py-4 sm:px-3">
                      <div className="mb-5 flex items-center gap-1.5 px-1.5 sm:gap-2">
                        <span className="material-symbols-outlined text-[15px] text-[#8D7446] sm:text-[17px]">inventory_2</span>
                        <span className="hidden text-[10px] font-semibold tracking-tight text-[#3A3F39] sm:block">Inventra</span>
                      </div>
                      <p className="mb-2 hidden px-1.5 text-[8px] font-semibold tracking-[0.12em] text-[#9A9D96] sm:block">WORKSPACE</p>
                      {[
                        ['space_dashboard', 'Overview', true],
                        ['inventory_2', 'Products', false],
                        ['swap_horiz', 'Movement', false],
                      ].map(([icon, label, active]) => (
                        <div
                          key={label}
                          className={`mb-1 flex items-center gap-1.5 rounded-md px-1.5 py-2 sm:gap-2 sm:px-2 ${active ? 'bg-[#E8E7DF] text-[#333A33]' : 'text-[#858A81]'}`}
                        >
                          <span className="material-symbols-outlined text-[14px]">{icon}</span>
                          <span className="hidden text-[9px] font-medium sm:block">{label}</span>
                        </div>
                      ))}
                      <div className="my-3 border-t border-[#E9E9E4]" />
                      <p className="mb-2 hidden px-1.5 text-[8px] font-semibold tracking-[0.12em] text-[#9A9D96] sm:block">INTELLIGENCE</p>
                      <div className="flex items-center gap-1.5 rounded-md px-1.5 py-2 text-[#858A81] sm:gap-2 sm:px-2">
                        <span className="material-symbols-outlined text-[14px]">forum</span>
                        <span className="hidden text-[9px] font-medium sm:block">AI assistant</span>
                      </div>
                    </aside>

                    <div className="min-w-0 p-3 sm:p-5">
                      <div className="mb-3 flex items-start justify-between gap-2 sm:mb-5">
                        <div>
                          <p className="text-[8px] text-[#8A8E86] sm:text-[9px]">Workspace / Overview</p>
                          <h2 className="mt-1 text-[13px] font-semibold tracking-tight text-[#303630] sm:text-lg">Good morning, Saksham</h2>
                          <p className="mt-0.5 hidden text-[9px] text-[#92968E] sm:block">Here is your inventory at a glance.</p>
                        </div>
                        <button className="rounded-md bg-[#252B26] px-2 py-1.5 text-[8px] font-medium text-white sm:px-3 sm:text-[9px]" type="button">
                          + Add product
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
                        {[
                          ['Total products', '1,248', '+ 6.2%'],
                          ['In stock', '8,420', 'On hand'],
                          ['Low stock', '12', 'Needs review'],
                          ['Stock value', '$84.2k', 'Current'],
                        ].map(([label, value, note], index) => (
                          <div key={label} className="rounded-lg border border-[#E9EAE5] bg-white p-2 sm:p-3">
                            <p className="truncate text-[7px] text-[#8C9188] sm:text-[8px]">{label}</p>
                            <p className="mt-1 text-[12px] font-semibold tracking-tight text-[#333A34] sm:text-base">{value}</p>
                            <p className={`mt-1 truncate text-[7px] sm:text-[8px] ${index === 2 ? 'text-[#9B7445]' : 'text-[#788276]'}`}>{note}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-2.5 grid gap-2 sm:mt-3 sm:grid-cols-[1.4fr_0.9fr] sm:gap-3">
                        <div className="rounded-lg border border-[#E9EAE5] bg-white p-2.5 sm:p-3.5">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-[8px] font-semibold text-[#414740] sm:text-[9px]">Stock movement</p>
                              <p className="mt-0.5 text-[7px] text-[#93978F] sm:text-[8px]">Last 30 days</p>
                            </div>
                            <span className="rounded border border-[#E9EAE5] px-1.5 py-1 text-[7px] text-[#777D73]">30 days⌄</span>
                          </div>
                          <div className="mt-3 flex h-[72px] items-end gap-1 border-b border-[#EEEFEA] sm:h-[102px] sm:gap-1.5">
                            {chartBars.map((height, index) => (
                              <motion.span
                                key={`${height}-${index}`}
                                className={`flex-1 rounded-t-[2px] ${index === 9 ? 'bg-[#8D7446]' : 'bg-[#C8CDC0]'}`}
                                initial={{ scaleY: 0 }}
                                animate={{ scaleY: 1 }}
                                transition={{ duration: 0.55, delay: index * 0.035, ease: 'easeOut' }}
                                style={{ height: `${height}%`, transformOrigin: 'bottom' }}
                              />
                            ))}
                          </div>
                          <div className="mt-1.5 flex justify-between text-[7px] text-[#A0A39D]">
                            <span>May 01</span><span>May 15</span><span>May 30</span>
                          </div>
                        </div>

                        <div className="hidden rounded-lg border border-[#E9EAE5] bg-white p-3 sm:block">
                          <div className="flex items-center justify-between">
                            <p className="text-[9px] font-semibold text-[#414740]">Needs attention</p>
                            <span className="rounded-full bg-[#F3EDE1] px-1.5 py-0.5 text-[7px] font-medium text-[#8D7446]">3 items</span>
                          </div>
                          {[
                            ['Olive oil · 500ml', '8 left'],
                            ['Cotton tote · Natural', '12 left'],
                            ['Storage jar · Small', '15 left'],
                          ].map(([product, stock]) => (
                            <div key={product} className="mt-3 flex items-center justify-between gap-1 border-b border-[#F0F0EC] pb-2 last:border-0">
                              <span className="truncate text-[7px] text-[#62685F]">{product}</span>
                              <span className="whitespace-nowrap text-[7px] font-medium text-[#9B7445]">{stock}</span>
                            </div>
                          ))}
                          <Link className="mt-2 inline-flex items-center gap-1 text-[7px] font-semibold text-[#676F63]" to="/inventory">
                            View inventory <span className="material-symbols-outlined text-[11px]">arrow_forward</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-3 right-2 flex items-center gap-2 rounded-xl border border-white/70 bg-[#FBFAF7] px-3 py-2.5 shadow-[0_12px_30px_rgba(34,40,34,0.16)] sm:bottom-5 sm:-right-3 sm:px-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAE7DC] text-[#8D7446]">
                    <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                  </span>
                  <span>
                    <span className="block text-[9px] font-semibold text-[#3F443D] sm:text-[10px]">A clearer next step</span>
                    <span className="block text-[8px] text-[#858A81] sm:text-[9px]">3 items may need attention</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-b border-[#252824]/[0.06] bg-[#FBFAF7]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-7 px-5 py-9 sm:px-8 md:grid-cols-4 md:gap-0 lg:px-12">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
                className={`text-center md:text-left md:px-8 ${index > 0 ? 'md:border-l md:border-[#E6E3DB]' : 'md:pl-0'}`}
              >
                <p className="font-headline text-2xl font-semibold tracking-tight text-[#252824] sm:text-3xl">{metric.value}</p>
                <p className="mt-1 text-xs text-[#73786F] sm:text-sm">{metric.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="features" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-[#8D7446]">A CALMER WAY TO RUN INVENTORY</p>
                <h2 className="font-headline text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#252824] sm:text-4xl">
                  Clarity from the first count
                  <span className="font-editorial font-normal italic text-[#8D7446]"> to the next order.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#73786F]">
                Fewer disconnected signals. More confidence in the everyday decisions that keep your operation moving.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.eyebrow}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
                >
                  <Link
                    to={feature.to}
                    className="group flex min-h-[245px] flex-col rounded-2xl border border-[#E7E4DC] bg-[#FBFAF7] p-6 transition-all motion-safe:hover:-translate-y-1 hover:border-[#CFC5AD] hover:shadow-[0_18px_40px_rgba(37,40,36,0.07)] motion-safe:active:scale-[0.99] sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFEEE8] text-[#8D7446] transition-colors group-hover:bg-[#E9E3D6] motion-safe:transition-transform motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-105">
                        <span className="material-symbols-outlined text-[22px]">{feature.icon}</span>
                      </span>
                      <span className="text-[10px] font-medium tracking-[0.12em] text-[#9A9D96]">{feature.eyebrow}</span>
                    </div>
                    <h3 className="mt-7 font-headline text-xl font-semibold tracking-tight text-[#30352F]">{feature.title}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-[#73786F]">{feature.description}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold text-[#6D725F]">
                      Explore <span className="material-symbols-outlined text-[15px] transition-transform motion-safe:group-hover:translate-x-1">arrow_forward</span>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="preview" className="scroll-mt-24 bg-[#EFEEE8] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-[#8D7446]">A CONVERSATION WITH YOUR STOCK</p>
              <h2 className="font-headline text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#252824] sm:text-4xl">
                Ask the question.
                <span className="mt-1 block font-editorial font-normal italic text-[#8D7446]">Get to the point.</span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-[#73786F]">
                Explore your inventory in natural language. Start with a question and see how Inventra can help surface the details that matter.
              </p>
              <Link className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#353B34] transition-colors hover:text-[#8D7446]" to="/ai-assistant">
                Visit the AI assistant
                <span className="material-symbols-outlined text-[17px]">arrow_outward</span>
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="overflow-hidden rounded-2xl border border-[#E0DDD4] bg-[#FBFAF7] shadow-[0_20px_55px_rgba(37,40,36,0.08)]"
            >
              <div className="flex items-center justify-between border-b border-[#EAE8E1] px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#202622] text-[#D0B477]">
                    <span className="material-symbols-outlined text-[17px]">auto_awesome</span>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#353A34]">Inventra assistant</p>
                    <p className="text-[10px] text-[#858A81]">Inventory workspace</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] text-[#73786F]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#71816F] motion-safe:animate-pulse" />
                  Ready to explore
                </span>
              </div>
              <form onSubmit={handleConsoleSubmit} className="flex items-center gap-2 p-3 sm:gap-3 sm:p-5">
                <label className="sr-only" htmlFor="inventory-question">Ask about your inventory</label>
                <input
                  id="inventory-question"
                  type="text"
                  value={consoleQuery}
                  onChange={(event) => setConsoleQuery(event.target.value)}
                  placeholder="Ask a question about your inventory..."
                  className="min-w-0 flex-1 rounded-lg border border-[#E3E1D9] bg-white px-3 py-3 text-xs text-[#353A34] outline-none transition focus:border-[#A99364] focus:ring-2 focus:ring-[#A99364]/15 sm:px-4 sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={isAnalyzing || !consoleQuery.trim()}
                  aria-label="Run inventory question"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#202622] text-[#F6F4EF] transition-colors hover:bg-[#343D36] disabled:cursor-wait disabled:opacity-60"
                >
                  <span className={`material-symbols-outlined text-[19px] ${isAnalyzing ? 'animate-spin' : ''}`}>
                    {isAnalyzing ? 'progress_activity' : 'arrow_upward'}
                  </span>
                </button>
              </form>
              <div aria-live="polite" className="mx-3 mb-3 rounded-xl bg-[#F1F0EA] p-4 sm:mx-5 sm:mb-5 sm:p-5">
                <div className="mb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-[#8D7446]">auto_awesome</span>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6C7067]">
                    {isAnalyzing ? 'Looking into it' : 'A considered response'}
                  </p>
                </div>
                <p className="text-xs leading-6 text-[#62675F] sm:text-sm">{consoleOutput}</p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl bg-[#202622] px-7 py-10 sm:px-11 sm:py-12 md:flex-row md:items-center"
          >
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-[#C0A66F]/15" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-20 h-60 w-60 rounded-full border border-[#C0A66F]/15" />
            <div className="relative max-w-2xl">
              <p className="mb-3 text-[10px] font-semibold tracking-[0.17em] text-[#C9AD73]">A BETTER VIEW STARTS HERE</p>
              <h2 className="font-headline text-2xl font-semibold leading-tight tracking-tight text-[#F6F4EF] sm:text-3xl">
                Bring your inventory into focus.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#B9BEB7]">
                Take a closer look at your products, stock movement, and the decisions ahead.
              </p>
            </div>
            <Link
              className="relative inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#C5A96C] px-5 py-3 text-sm font-semibold text-[#24271F] transition-colors hover:bg-[#D3B97F]"
              to="/register"
            >
              Get started
              <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
            </Link>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-[#252824]/[0.08] bg-[#F1F0EA]">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <Link className="flex items-center gap-2.5" to="/" aria-label="Inventra AI home">
            <BrandMark className="h-8 w-8 rounded-lg" />
            <span className="font-headline text-sm font-semibold tracking-tight text-[#30352F]">
              Inventra <span className="text-[#8D7446]">AI</span>
            </span>
          </Link>
          <p className="text-xs text-[#7A7F76]">A thoughtful workspace for inventory decisions.</p>
          <div className="flex items-center gap-5">
            <Link className="text-xs text-[#73786F] transition-colors hover:text-[#252824]" to="/login">Sign in</Link>
            <Link className="text-xs text-[#73786F] transition-colors hover:text-[#252824]" to="/register">Create account</Link>
            <span className="text-xs text-[#959990]">© 2026 Inventra AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
