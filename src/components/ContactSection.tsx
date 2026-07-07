import { siteConfig } from "@/data/siteConfig";
import { SectionHeading } from "@/components/SectionHeader";

export function ContactSection() {
  return (
    <section id="contact" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          description="Send a message and we’ll get back to you as soon as possible."
        />

        <form
          name={siteConfig.form.netlifyFormName}
          method="POST"
          data-netlify="true"
          className="mx-auto grid max-w-2xl gap-4"
        >
          <input
            type="hidden"
            name="form-name"
            value={siteConfig.form.netlifyFormName}
          />

          <div>
            <label
              htmlFor="name"
              className="mb-2 block font-medium text-slate-800"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-medium text-slate-800"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block font-medium text-slate-800"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
              placeholder="How can we help?"
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-slate-950 px-6 py-3 font-semibold text-white hover:bg-slate-800"
          >
            Send Message
          </button>
        </form>

        <div className="mt-8 text-center text-slate-600">
          <p>{siteConfig.phone}</p>
          <p>{siteConfig.email}</p>
        </div>
      </div>
    </section>
  );
}
