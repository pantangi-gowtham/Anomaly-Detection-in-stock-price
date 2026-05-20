import { motion } from 'framer-motion';

const objectives = [
  'Detect abnormal stock market behavior',
  'Improve stock data visualization',
  'Apply machine learning for financial analysis',
  'Build a responsive web application'
];

const About = () => (
  <main className="mx-auto max-w-6xl px-6 py-12">
    <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-10 shadow-glow backdrop-blur">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300">About Project</p>
        <h1 className="text-4xl font-semibold text-white">Build intelligent stock anomaly detection with actionable insights.</h1>
        <p className="max-w-3xl text-lg text-slate-300">
          This project uses Machine Learning techniques to analyze stock market data and identify unusual stock price movements. The system helps users visualize trends and gain insights through interactive dashboards.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-8">
          <h2 className="text-xl font-semibold text-white">Objectives</h2>
          <ul className="mt-6 space-y-3 text-slate-300">
            {objectives.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  </main>
);

export default About;
