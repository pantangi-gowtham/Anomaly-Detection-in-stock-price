import { motion } from 'framer-motion';

const Contact = () => (
  <main className="mx-auto max-w-6xl px-6 py-12">
    <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr]">
      <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-10 shadow-glow backdrop-blur">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Contact</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Get in touch with the StockVision AI team</h1>
        <p className="mt-4 text-slate-300">Have feedback or collaboration ideas? Send a message and we’ll follow up with strategy suggestions and demo access.</p>
        <form className="mt-10 space-y-6">
          <label className="block text-sm text-slate-300">
            Name
            <input type="text" placeholder="Your name" className="mt-2 w-full rounded-3xl bg-slate-950/80 px-4 py-3 text-slate-100 outline-none" />
          </label>
          <label className="block text-sm text-slate-300">
            Email
            <input type="email" placeholder="you@example.com" className="mt-2 w-full rounded-3xl bg-slate-950/80 px-4 py-3 text-slate-100 outline-none" />
          </label>
          <label className="block text-sm text-slate-300">
            Message
            <textarea rows="5" placeholder="Tell us about your use case" className="mt-2 w-full rounded-3xl bg-slate-950/80 px-4 py-3 text-slate-100 outline-none" />
          </label>
          <button type="submit" className="inline-flex items-center justify-center rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400">
            Send Message
          </button>
        </form>
      </div>
      <div className="space-y-6 rounded-3xl border border-slate-800/80 bg-slate-900/80 p-10 shadow-glow backdrop-blur">
        <div>
          <h2 className="text-2xl font-semibold text-white">Social Links</h2>
          <p className="mt-3 text-slate-400">Connect with the project and developer profiles.</p>
        </div>
        <div className="space-y-4 text-slate-300">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="block rounded-3xl bg-slate-950/80 px-5 py-4 transition hover:bg-slate-800">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="block rounded-3xl bg-slate-950/80 px-5 py-4 transition hover:bg-slate-800">LinkedIn</a>
          <a href="#" className="block rounded-3xl bg-slate-950/80 px-5 py-4 transition hover:bg-slate-800">Portfolio</a>
        </div>
      </div>
    </motion.section>
  </main>
);

export default Contact;
