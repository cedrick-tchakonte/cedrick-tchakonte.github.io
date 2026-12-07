import InternationalMobilityCard from '@/components/InternationalMobilityCard';
import Head from 'next/head';
import { PageLayout } from '@/components/PageLayout';
import siteMetadata from '@/data/siteMetadata';
import { useT, type I18n } from '@/i18n';
import { mobilityData } from '@/content/mobility';

export default function InternationalMobility() {
  const t = useT();

  const resolve = (value: string | I18n<string>) =>
    typeof value === 'string' ? value : t(value);

  const localizedMobilityData = mobilityData.map((location) => ({
    ...location,
    description: t(location.description),
    startDate: resolve(location.startDate),
    endDate: resolve(location.endDate),
  }));

  return (
    <>
      <Head>
        <title>{`${t({ en: 'Places', fr: 'Lieux' })} - ${siteMetadata.author}`}</title>
        <meta
          name="description"
          content={t({
            en: 'Cities where Cedrick Tchakonte has studied and worked.',
            fr: 'Les villes où Cedrick Tchakonte a étudié et travaillé.',
          })}
        />
      </Head>
      <PageLayout
        title={t({ en: 'Places', fr: 'Lieux' })}
        subtitle={t({
          en: "The cities where I've studied and worked, in France and Côte d'Ivoire.",
          fr: "Les villes où j'ai étudié et travaillé, en France et en Côte d'Ivoire.",
        })}
      >
        <section>
          <ul
            role="list"
            className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
          >
            {localizedMobilityData.map((location, index) => (
              <li key={index} className="grid">
                <InternationalMobilityCard location={location} />
              </li>
            ))}
          </ul>
        </section>
      </PageLayout>
    </>
  );
}
