import { Separator } from "@/components/ui/separator";

const YEAR = new Date().getFullYear();

function Section({
  emoji,
  title,
  children,
}: { emoji: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mb-7">
      <h2
        className="flex items-center gap-2 text-xl font-bold mb-3"
        style={{ color: "oklch(0.40 0.15 259)" }}
      >
        <span>{emoji}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-[700px] mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1
            className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3"
            style={{ color: "oklch(0.38 0.14 27)" }}
          >
            OM TUITION CENTRE
          </h1>
          <div
            className="inline-block px-5 py-2 rounded-full text-lg font-bold mb-4"
            style={{
              background: "oklch(0.38 0.14 27)",
              color: "oklch(0.985 0 0)",
            }}
          >
            📚 Admission Open — Class 1st to 5th
          </div>
          <p
            className="text-base sm:text-lg text-center italic font-medium"
            style={{ color: "oklch(0.35 0.08 50)" }}
          >
            "Yahan bachchon ko basic se strong padhai karai jati hai.
            <br className="hidden sm:block" /> Har bachche par dhyaan diya jata
            hai."
          </p>
        </header>

        <Separator
          className="mb-7"
          style={{ background: "oklch(0.85 0.03 85)" }}
        />

        {/* About Us */}
        <Section emoji="👨‍🏫" title="About Us">
          <p
            className="text-base leading-relaxed"
            style={{ color: "oklch(0.22 0.01 50)" }}
          >
            OM Tuition Centre me chhote bachchon (Class 1–5) ko achhi aur simple
            tarike se padhaya jata hai. Hamari koshish hai ki har bachcha
            reading, writing aur maths me strong bane. Yahan discipline aur
            daily practice par focus kiya jata hai.
          </p>
        </Section>

        {/* Courses */}
        <Section emoji="📘" title="Courses / Classes">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              "Nursery",
              "LKG / UKG",
              "Class 1st",
              "Class 2nd",
              "Class 3rd",
              "Class 4th",
              "Class 5th",
            ].map((cls, i) => (
              <div
                key={cls}
                data-ocid={`courses.item.${i + 1}`}
                className="px-4 py-2 rounded-md text-sm font-semibold text-center"
                style={{
                  background: "oklch(0.40 0.15 259 / 0.1)",
                  color: "oklch(0.40 0.15 259)",
                  border: "1px solid oklch(0.40 0.15 259 / 0.25)",
                }}
              >
                {cls}
              </div>
            ))}
          </div>
        </Section>

        {/* Subjects */}
        <Section emoji="📚" title="Subjects">
          <div className="flex flex-wrap gap-3">
            {["Hindi", "English", "Maths", "Basic Study"].map((sub, i) => (
              <span
                key={sub}
                data-ocid={`subjects.item.${i + 1}`}
                className="px-4 py-1.5 rounded-full text-sm font-bold"
                style={{
                  background: "oklch(0.38 0.14 27)",
                  color: "oklch(0.985 0 0)",
                }}
              >
                {sub}
              </span>
            ))}
          </div>
        </Section>

        {/* Fees */}
        <Section emoji="💰" title="Fees Structure">
          <div
            className="rounded-xl overflow-hidden border"
            style={{ borderColor: "oklch(0.85 0.03 85)" }}
          >
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["Class 1–2", "₹300 / month"],
                  ["Class 3–5", "₹400 / month"],
                  ["Admission Fees", "₹200 (one time)"],
                ].map(([label, amount], i) => (
                  <tr
                    key={label}
                    data-ocid={`fees.item.${i + 1}`}
                    style={{
                      background:
                        i % 2 === 0
                          ? "oklch(0.96 0.025 85)"
                          : "oklch(0.92 0.04 85)",
                    }}
                  >
                    <td
                      className="px-5 py-3 font-semibold"
                      style={{ color: "oklch(0.22 0.01 50)" }}
                    >
                      {label}
                    </td>
                    <td
                      className="px-5 py-3 font-bold text-right"
                      style={{ color: "oklch(0.38 0.14 27)" }}
                    >
                      {amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Timing */}
        <Section emoji="⏰" title="Timing">
          <div className="flex flex-col sm:flex-row gap-3">
            {[
              { label: "Morning Batch", time: "7:00 AM – 9:00 AM" },
              { label: "Evening Batch", time: "4:00 PM – 6:00 PM" },
            ].map((batch, i) => (
              <div
                key={batch.label}
                data-ocid={`timing.item.${i + 1}`}
                className="flex-1 flex items-center gap-3 px-5 py-4 rounded-xl"
                style={{
                  background: "oklch(0.50 0.14 145 / 0.1)",
                  border: "1px solid oklch(0.50 0.14 145 / 0.3)",
                }}
              >
                <span className="text-2xl">🕐</span>
                <div>
                  <div
                    className="font-bold text-sm"
                    style={{ color: "oklch(0.50 0.14 145)" }}
                  >
                    {batch.label}
                  </div>
                  <div
                    className="text-base font-semibold"
                    style={{ color: "oklch(0.22 0.01 50)" }}
                  >
                    {batch.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Features */}
        <Section emoji="⭐" title="Features">
          <ul className="space-y-2">
            {[
              "Daily Reading & Writing Practice",
              "Weekly Test",
              "Small Batch (Personal Attention)",
              "Safe & Clean Environment",
            ].map((feat, i) => (
              <li
                key={feat}
                data-ocid={`features.item.${i + 1}`}
                className="flex items-center gap-3 text-base font-medium"
                style={{ color: "oklch(0.22 0.01 50)" }}
              >
                <span
                  className="text-lg font-bold"
                  style={{ color: "oklch(0.50 0.14 145)" }}
                >
                  ✔
                </span>
                {feat}
              </li>
            ))}
          </ul>
        </Section>

        {/* Address & Contact */}
        <Section emoji="📍" title="Address & Contact">
          <div
            className="space-y-2 text-base"
            style={{ color: "oklch(0.22 0.01 50)" }}
          >
            <div className="flex items-center gap-2">
              <span>📍</span>
              <span className="font-semibold">Bigopur Shiv Mandir ke paas</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📱</span>
              <a
                href="tel:9992685650"
                className="font-bold hover:underline"
                style={{ color: "oklch(0.38 0.14 27)" }}
                data-ocid="contact.link"
              >
                9992685650
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span>📱</span>
              <a
                href="tel:9416904029"
                className="font-bold hover:underline"
                style={{ color: "oklch(0.38 0.14 27)" }}
                data-ocid="contact.link"
              >
                9416904029
              </a>
            </div>
          </div>
        </Section>

        <Separator
          className="mb-7"
          style={{ background: "oklch(0.85 0.03 85)" }}
        />

        {/* CTA */}
        <div
          data-ocid="cta.section"
          className="text-center py-5 px-6 rounded-2xl mb-8"
          style={{
            background: "oklch(0.50 0.14 145 / 0.12)",
            border: "2px solid oklch(0.50 0.14 145 / 0.35)",
          }}
        >
          <p
            className="text-xl sm:text-2xl font-extrabold"
            style={{ color: "oklch(0.50 0.14 145)" }}
          >
            🔔 Limited Seats Available — Jaldi Admission Le!
          </p>
        </div>

        {/* Footer */}
        <footer
          className="text-center text-xs pb-4"
          style={{ color: "oklch(0.55 0.02 85)" }}
        >
          © {YEAR}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:opacity-80"
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
