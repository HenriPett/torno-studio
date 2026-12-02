import { site } from '../config/site';
import { pathFor, type Locale } from './i18n';

export function personSchema(origin: URL, locale: Locale) {
  return {
    '@type': 'Person',
    '@id': new URL('/autores/henrique-pett/#person', origin).href,
    name: 'Henrique Pett',
    url: new URL(pathFor('author', locale), origin).href,
    jobTitle: locale === 'en' ? 'Founder and technical lead' : 'Fundador e líder técnico',
    description: locale === 'en'
      ? `Founder and technical lead of ${site.organizationName}, which builds custom AI and software for industrial companies. Founding Engineer at Loopt, an AI startup for logistics, where he built the model as a machine learning engineer and then led the AI product.`
      : `Fundador e líder técnico da ${site.organizationName}, que desenvolve IA e software sob medida para a indústria. Founding Engineer da Loopt, startup de IA para logística, onde construiu o modelo como engenheiro de machine learning e depois liderou o produto de IA.`,
    sameAs: [site.linkedinUrl, site.githubUrl],
    // Henrique segue na Loopt como Founding Engineer, por isso ela entra em worksFor ao lado da Torno.
    worksFor: [
      { '@id': new URL('/#organization', origin).href, '@type': 'Organization', name: site.organizationName },
      { '@type': 'Organization', name: 'Loopt', url: 'https://loopt.com.br/' },
    ],
  };
}
