import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { Heading, Subheading } from '@/components/text'
import { company, operator } from '@/lib/company'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/about',
  },
  title: 'About Us',
  description: `GatherHub is a product of ${operator}.`,
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold text-gray-950 dark:text-white">{title}</h2>
      <div className="mt-4 space-y-4 text-base/7 text-gray-600 dark:text-gray-400">{children}</div>
    </section>
  )
}

export default function About() {
  return (
    <main className="overflow-hidden bg-white dark:bg-gray-950">
      <div className="bg-white dark:bg-gray-950">
        <Container>
          <Navbar />
          <div className="border-b border-gray-200 pt-8 pb-8 dark:border-gray-700">
            <Subheading>About</Subheading>
            <Heading as="h1" className="mt-2">
              About GatherHub
            </Heading>
            <p className="mt-4 max-w-2xl text-base text-gray-600 dark:text-gray-400">
              GatherHub is a product of {operator}.
            </p>
          </div>
        </Container>
      </div>

      <Container className="pb-24">
        <Section title="Background">
          <p>
            GatherHub helps Malaysian organisers run their events end to end: registration, ticketing, QR check-in and certificates, in one place.
          </p>
          <p>
            It is built and run by {company.name}, a Malaysian software company that has been developing and operating web applications since 2020.
          </p>
        </Section>

        <Section title="Company Details">
          <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-[12rem_1fr]">
            <dt className="font-medium text-gray-950 dark:text-white">Company</dt>
            <dd>{company.name}</dd>
            <dt className="font-medium text-gray-950 dark:text-white">Registration no.</dt>
            <dd>{company.registration}</dd>
            <dt className="font-medium text-gray-950 dark:text-white">Trading name</dt>
            <dd>GatherHub</dd>
            <dt className="font-medium text-gray-950 dark:text-white">Business address</dt>
            <dd>
              {company.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </dd>
            <dt className="font-medium text-gray-950 dark:text-white">Email</dt>
            <dd>
              <a href={`mailto:${company.email}`} className="text-blue-600 hover:underline dark:text-blue-400">
                {company.email}
              </a>
            </dd>
            <dt className="font-medium text-gray-950 dark:text-white">Phone</dt>
            <dd>
              <a href={company.phoneHref} className="text-blue-600 hover:underline dark:text-blue-400">
                {company.phone}
              </a>
            </dd>
          </dl>
        </Section>
      </Container>

      <Footer />
    </main>
  )
}
