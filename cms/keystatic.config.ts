import { collection, config, fields, singleton } from '@keystatic/core';

 
export const servicii = singleton({
  label: 'Servicii',
  path: 'src/content/servicii/index',
  format: { data: 'yaml' },
  schema: {
    intro: fields.text({ label: 'Intro pagină', multiline: true }),
    proiectDeBrand: fields.object(
      {
        title: fields.text({ label: 'Titlu' }),
        lead: fields.text({ label: 'Lead', multiline: true }),
        paragraphs: fields.array(
          fields.text({ label: 'Paragraf', multiline: true }),
          {
            label: 'Paragafe',
            itemLabel: (props) => (props.value || '').slice(0, 50) || 'Paragraf nou',
          }
        ),
        primestiLabel: fields.text({ label: 'Etichetă listă', defaultValue: 'Primești:' }),
        primesti: fields.array(fields.text({ label: 'Element' }), {
          label: 'Primești (listă)',
          itemLabel: (props) => (props.value || '').slice(0, 50) || 'Element nou',
        }),
        closing: fields.text({ label: 'Paragraf final', multiline: true }),
        price: fields.text({ label: 'Preț' }),
        image: fields.image({
          label: 'Imagine (pentru viitor)',
          directory: 'public',
          publicPath: '/',
        }),
      },
      { label: 'Proiectul de Brand (serviciul principal)' }
    ),
    categories: fields.array(
      fields.object({
        name: fields.text({ label: 'Nume categorie' }),
        intro: fields.text({ label: 'Intro categorie (opțional)', multiline: true }),
        services: fields.array(
          fields.object({
            title: fields.text({ label: 'Titlu' }),
            lead: fields.text({ label: 'Lead', multiline: true }),
            paragraphs: fields.array(
              fields.text({ label: 'Paragraf', multiline: true }),
              {
                label: 'Paragafe',
                itemLabel: (props) => (props.value || '').slice(0, 50) || 'Paragraf nou',
              }
            ),
            primestiLabel: fields.text({ label: 'Etichetă listă', defaultValue: 'Primești:' }),
            primesti: fields.array(fields.text({ label: 'Element' }), {
              label: 'Primești (listă)',
              itemLabel: (props) => (props.value || '').slice(0, 50) || 'Element nou',
            }),
            primestiInline: fields.text({ label: 'Primești (text, în loc de listă)', multiline: true }),
            price: fields.text({ label: 'Preț' }),
            note: fields.text({ label: 'Notă (sub preț)', multiline: true }),
            noteHighlight: fields.checkbox({
              label: 'Notă evidențiată (fundal galben)',
              defaultValue: false,
            }),
            image: fields.image({
              label: 'Imagine',
              directory: 'public',
              publicPath: '/',
            }),
            imageAlt: fields.text({ label: 'Text alternativ imagine' }),
            hideImage: fields.checkbox({
              label: 'Ascunde imaginea',
              description: 'Bifează pentru a ascunde imaginea acestui serviciu.',
              defaultValue: true,
            }),
            tiers: fields.array(
              fields.object({
                name: fields.text({ label: 'Nume prag' }),
                price: fields.text({ label: 'Preț' }),
                details: fields.text({ label: 'Detalii', multiline: true }),
              }),
              {
                label: 'Praguri (Social Media)',
                itemLabel: (props) => props.fields.name.value || 'Prag nou',
              }
            ),
          }),
          {
            label: 'Servicii',
            itemLabel: (props) => props.fields.title.value || 'Serviciu nou',
          }
        ),
      }),
      {
        label: 'Categorii',
        itemLabel: (props) => props.fields.name.value || 'Categorie nouă',
      }
    ),
    finePrint: fields.object(
      {
        sedinte: fields.object(
          {
            label: fields.text({ label: 'Titlu' }),
            items: fields.array(fields.text({ label: 'Element' }), { label: 'Elemente' }),
          },
          { label: 'Ședințele foto-video' }
        ),
        separat: fields.object(
          {
            label: fields.text({ label: 'Titlu' }),
            items: fields.array(fields.text({ label: 'Element' }), { label: 'Elemente' }),
          },
          { label: 'Ce se cotează separat' }
        ),
        conditii: fields.object(
          {
            label: fields.text({ label: 'Titlu' }),
            items: fields.array(fields.text({ label: 'Element', multiline: true }), { label: 'Elemente' }),
          },
          { label: 'Condiții' }
        ),
      },
      { label: 'Informații suplimentare (text mic)' }
    ),
    cta: fields.object(
      {
        description: fields.text({ label: 'Text deasupra butonului', multiline: true }),
        text: fields.text({ label: 'Text buton' }),
        href: fields.text({ label: 'Link buton' }),
      },
      { label: 'CTA final pagină' }
    ),
  },
});
 
// NOTE: the listing pages (src/pages/studii-de-caz.astro and
// src/pages/galerie-de-proiecte.astro) read their cards directly from the
// `studiiDeCaz` / `galerieProiecte` collections below — there are no separate
// singletons for them. (A singleton file inside a collection directory would
// be picked up by the collection reader and break it.)

export default config({
  // The CMS (cms/) writes content to the repo.
  // The frontend reads from local files at build time via createReader.
  // `kind: 'local'` satisfies the Config type; the reader itself ignores
  // `storage` and reads YAML/MD from `src/content/` relative to cwd.
  storage: {
      kind: 'cloud',
      pathPrefix: 'frontend',
    },
    cloud: {
      project: 'narro/narro',
    },

  collections: {
    studiiDeCaz: collection({
      label: 'Studii de Caz (detaliat)',
      path: 'src/content/studii-de-caz/*',
      slugField: 'slug',
      schema: {
        slug: fields.slug({ name: { label: 'Slug' } }),
        title: fields.text({ label: 'Titlu' }),
        tag: fields.text({ label: 'Etichetă (afișată pe card)' }),
        bannerImage: fields.image({
          label: 'Imagine banner',
          directory: 'public',
          publicPath: '/',
        }),
        bannerImageAlt: fields.text({ label: 'Text alternativ imagine' }),
        content: fields.mdx({ label: 'Conținut', extension: 'md' }),
      },
    }),
    galerieProiecte: collection({
      label: 'Galerie de Proiecte (detaliat)',
      path: 'src/content/galerie-de-proiecte/*',
      slugField: 'slug',
      schema: {
        slug: fields.slug({ name: { label: 'Slug' } }),
        title: fields.text({ label: 'Titlu' }),
        tag: fields.text({ label: 'Etichetă (afișată pe card)' }),
        bannerImage: fields.image({
          label: 'Imagine banner',
          directory: 'public',
          publicPath: '/',
        }),
        bannerImageAlt: fields.text({ label: 'Text alternativ imagine' }),
        content: fields.mdx({ label: 'Conținut', extension: 'md' }),
      },
    }),
  },

  singletons: {
    homepage: singleton({
      label: 'Homepage',
      path: 'src/content/homepage/index',
      format: { data: 'yaml' },
      schema: {
        hero: fields.object(
          {
            hidden: fields.checkbox({ label: 'Ascunde secțiunea', defaultValue: false }),
            title: fields.text({ label: 'Titlu Hero', multiline: true }),
            subtitle: fields.text({ label: 'Subtitlu (sub titlu)', defaultValue: 'Noi traducem.' }),
            ctaLabel: fields.text({ label: 'Text buton CTA', defaultValue: 'ZI-NE CARE-I TREABA' }),
            ctaHref: fields.text({ label: 'Link buton CTA', defaultValue: '/contact' }),
          },
          { label: 'Hero' }
        ),

        manifesto: fields.object(
          {
            hidden: fields.checkbox({ label: 'Ascunde secțiunea', defaultValue: false }),
            label: fields.text({ label: 'Etichetă secțiune', defaultValue: 'MANIFESTO' }),
            image: fields.image({
              label: 'Imagine',
              directory: 'public/images/manifesto',
              publicPath: '/images/manifesto/',
            }),
            imageAlt: fields.text({ label: 'Text alternativ imagine' }),
            paragraphs: fields.array(
              fields.text({ label: 'Paragraf', multiline: true }),
              {
                label: 'Paragrafe',
                itemLabel: (props) => props.value?.slice(0, 50) || 'Paragraf',
              }
            ),
          },
          { label: 'Manifesto' }
        ),

        directia: fields.object(
          {
            hidden: fields.checkbox({ label: 'Ascunde secțiunea', defaultValue: false }),
            label: fields.text({ label: 'Etichetă secțiune', defaultValue: 'DIRECTIA' }),
            cards: fields.array(
              fields.object({
                eyebrow: fields.text({ label: 'Text mic deasupra titlului' }),
                title: fields.text({ label: 'Titlu' }),
                description: fields.text({ label: 'Descriere', multiline: true }),
                image: fields.image({
                  label: 'Imagine',
                  directory: 'public/images/directia',
                  publicPath: '/images/directia/',
                }),
                imageAlt: fields.text({ label: 'Text alternativ imagine' }),
                href: fields.text({ label: 'Link', defaultValue: '/portofolio' }),
              }),
              {
                label: 'Carduri',
                itemLabel: (props) => props.fields.title.value || 'Card',
              }
            ),
          },
          { label: 'Direcția' }
        ),

        teaser: fields.object(
          {
            hidden: fields.checkbox({ label: 'Ascunde secțiunea', defaultValue: true }),
            label: fields.text({ label: 'Etichetă secțiune', defaultValue: 'TEASER' }),
            youtubeId: fields.text({ label: 'ID video YouTube (lasă gol până ai video)' }),
            description: fields.text({ label: 'Descriere', multiline: true }),
            ctaLabel: fields.text({ label: 'Text buton', defaultValue: 'Află mai multe' }),
            ctaHref: fields.text({ label: 'Link buton', defaultValue: '/contact' }),
          },
          { label: 'Teaser' }
        ),

        studiiDeCazuri: fields.object(
          {
            hidden: fields.checkbox({ label: 'Ascunde secțiunea', defaultValue: true }),
            label: fields.text({ label: 'Etichetă secțiune', defaultValue: 'STUDII DE CAZ' }),
            description: fields.text({ label: 'Descriere', multiline: true }),
            items: fields.array(
              fields.object({
                title: fields.text({ label: 'Titlu' }),
                description: fields.text({ label: 'Descriere', multiline: true }),
                image: fields.image({
                  label: 'Imagine',
                  directory: 'public/images/studii-de-caz',
                  publicPath: '/images/studii-de-caz/',
                }),
                imageAlt: fields.text({ label: 'Text alternativ imagine' }),
                ctaLabel: fields.text({ label: 'Text buton', defaultValue: 'Află mai multe' }),
                href: fields.text({ label: 'Link', defaultValue: '/contact' }),
              }),
              {
                label: 'Studii de caz',
                itemLabel: (props) => props.fields.title.value || 'Studiu de caz',
              }
            ),
          },
          { label: 'Studii de caz' }
        ),

        testimonials: fields.object(
          {
            hidden: fields.checkbox({ label: 'Ascunde secțiunea', defaultValue: true }),
            label: fields.text({ label: 'Etichetă secțiune', defaultValue: 'TESTIMONIALE' }),
            description: fields.text({ label: 'Descriere', multiline: true }),
            items: fields.array(
              fields.object({
                photo: fields.image({
                  label: 'Fotografie',
                  directory: 'public/images/testimonials',
                  publicPath: '/images/testimonials/',
                }),
                quote: fields.text({ label: 'Citat', multiline: true }),
                author: fields.text({ label: 'Autor' }),
                role: fields.text({ label: 'Rol / Business' }),
              }),
              {
                label: 'Testimoniale',
                itemLabel: (props) => props.fields.author.value || 'Testimonial nou',
              }
            ),
          },
          { label: 'Testimoniale' }
        ),

        ctaBanner: fields.object(
          {
            hidden: fields.checkbox({ label: 'Ascunde secțiunea', defaultValue: false }),
            image: fields.image({
              label: 'Imagine fundal',
              directory: 'public/images/cta-banner',
              publicPath: '/images/cta-banner/',
            }),
            imageAlt: fields.text({ label: 'Text alternativ imagine' }),
            description: fields.text({ label: 'Text deasupra butonului', multiline: true }),
            text: fields.text({ label: 'Text CTA', multiline: true, defaultValue: 'ZI-NE CARE-I TREABA' }),
            href: fields.text({ label: 'Link', defaultValue: '/contact' }),
          },
          { label: 'CTA Banner' }
        ),
      },
    }),

    contact: singleton({
      label: 'Contact',
      path: 'src/content/contact/index',
      format: { data: 'yaml' },
      schema: {
        title: fields.text({ label: 'Titlu pagină', defaultValue: 'Contact — Narro' }),
        description: fields.text({
          label: 'Meta descriere',
          multiline: true,
          defaultValue: 'Contactează-ne pentru proiecte de branding, design și comunicare vizuală. Da-ne un beep!',
        }),
        heading: fields.text({ label: 'Titlu secțiune', defaultValue: 'DA-NE UN BEEP' }),
        intro: fields.text({
          label: 'Text introducere',
          multiline: true,
          defaultValue: 'Lorem ipsum dolor sit amet consectetur. Ut adipiscing risus mi quis magna etiam sem nunc. Magnis volutpat amet diam natoque nunc mattis amet bibendum risus.',
        }),
        form: fields.object(
          {
            submitLabel: fields.text({ label: 'Text buton', defaultValue: 'Trimite' }),
            fields: fields.array(
              fields.object({
                id: fields.text({
                  label: 'ID / name (ex: nume, email)',
                  description: 'Folosit pentru id și name-ul elementului HTML',
                }),
                label: fields.text({
                  label: 'Etichetă',
                  description: 'Folosită ca placeholder și text vizibil pentru select',
                }),
                type: fields.select({
                  label: 'Tip câmp',
                  options: [
                    { label: 'Input', value: 'input' },
                    { label: 'Select', value: 'select' },
                    { label: 'Textarea', value: 'textarea' },
                  ],
                  defaultValue: 'input',
                }),
                inputType: fields.select({
                  label: 'Tip input (pentru câmpuri input)',
                  options: [
                    { label: 'text', value: 'text' },
                    { label: 'email', value: 'email' },
                    { label: 'number', value: 'number' },
                    { label: 'tel', value: 'tel' },
                    { label: 'url', value: 'url' },
                    { label: 'date', value: 'date' },
                  ],
                  defaultValue: 'text',
                }),
                required: fields.checkbox({ label: 'Obligatoriu', defaultValue: false }),
                options: fields.array(
                  fields.object({
                    label: fields.text({ label: 'Text opțiune' }),
                    value: fields.text({ label: 'Valoare' }),
                  }),
                  {
                    label: 'Opțiuni (pentru select)',
                    itemLabel: (props) => props.fields.label.value || 'Opțiune',
                  }
                ),
              }),
              {
                label: 'Câmpuri formular',
                itemLabel: (props) => props.fields.label.value || 'Câmp nou',
              }
            ),
          },
          { label: 'Formular' }
        ),
        image: fields.image({
          label: 'Imagine',
          directory: 'public/images/contact',
          publicPath: '/images/contact/',
        }),
        imageAlt: fields.text({ label: 'Text alternativ imagine', defaultValue: 'Contact — Da-ne un beep' }),
        map: fields.object(
          {
            hidden: fields.checkbox({ label: 'Ascunde harta', defaultValue: false }),
            label: fields.text({ label: 'Titlu secțiune', defaultValue: 'GASIREA NOASTRĂ' }),
            query: fields.text({
              label: 'Locație (pentru hartă)',
              description: 'Adresa sau locul căutat în hartă (ex: Florești, Cluj).',
              defaultValue: 'Sat Florești, com. Florești, Str. Ioachim Olteanu nr. 27A, jud. Cluj',
            }),
            address: fields.text({
              label: 'Adresă (afișată lângă hartă)',
              multiline: true,
              defaultValue: 'Sat Florești, com. Florești, Str. Ioachim Olteanu nr. 27A, jud. Cluj',
            }),
          },
          { label: 'Hartă' }
        ),
      },
    }),
    servicii,

    programSocial: singleton({
      label: 'Program Social',
      path: 'src/content/program-social/index',
      format: { data: 'yaml' },
      schema: {
        title: fields.text({ label: 'Titlu pagină', defaultValue: 'Program Social — Narro' }),
        description: fields.text({
          label: 'Meta descriere',
          multiline: true,
          defaultValue:
            'Servicii de branding și comunicare vizuală accesibile pentru ONG-uri și organizații sociale.',
        }),
        proBono: fields.object(
          {
            heading: fields.text({ label: 'Titlu secțiune', defaultValue: 'PRO BONO' }),
            image: fields.image({
              label: 'Imagine',
              directory: 'public/images/program-social/pro-bono',
              publicPath: '/images/program-social/pro-bono/',
            }),
            imageAlt: fields.text({
              label: 'Text alternativ imagine',
              defaultValue: 'Pro Bono — Echipa Narro la voluntariat',
            }),
            paragraphs: fields.array(fields.text({ label: 'Paragraf', multiline: true }), {
              label: 'Paragrafe',
              itemLabel: (props) => props.value?.slice(0, 50) || 'Paragraf',
            }),
          },
          { label: 'Secțiunea Pro Bono' }
        ),
        aplicAcum: fields.object(
          {
            heading: fields.text({ label: 'Titlu secțiune', defaultValue: 'APLICA ACUM' }),
            intro: fields.text({
              label: 'Text introducere',
              multiline: true,
              defaultValue:
                'Lorem ipsum dolor sit amet consectetur. Ut adipiscing risus mi quis magna etiam sem nunc. Magnis volutpat amet diam natoque nunc mattis amet bibendum risus.',
            }),
            button: fields.object({
              label: fields.text({ label: 'Button Label' }),
              link: fields.text({ label: 'Button Link' }),
            }),
            image: fields.image({
              label: 'Imagine',
              directory: 'public/images/program-social/aplica-acum',
              publicPath: '/images/program-social/aplica-acum/',
            }),
            imageAlt: fields.text({
              label: 'Text alternativ imagine',
              defaultValue: 'Aplica acum — Contact Narro',
            }),
          },
          { label: 'Secțiunea Aplica Acum' }
        ),
      },
    }),

    storyTime: singleton({
      label: 'Story Time',
      path: 'src/content/story-time/index',
      format: { data: 'yaml' },
      schema: {
        title: fields.text({ label: 'Titlu pagină', defaultValue: 'Story Time — Narro' }),
        description: fields.text({
          label: 'Meta descriere',
          multiline: true,
          defaultValue: 'Povestea din spatele Narro. De la founding story la proiecte și evenimente.',
        }),
        stories: fields.array(
          fields.object({
            title: fields.text({ label: 'Titlu' }),
            image: fields.image({
              label: 'Imagine',
              directory: 'public/images/story-time',
              publicPath: '/images/story-time/',
            }),
            imageAlt: fields.text({ label: 'Text alternativ imagine' }),
            paragraphs: fields.array(fields.text({ label: 'Paragraf', multiline: true }), {
              label: 'Paragrafe',
              itemLabel: (props) => props.value?.slice(0, 50) || 'Paragraf',
            }),
          }),
          {
            label: 'Povești',
            itemLabel: (props) => props.fields.title.value || 'Poveste nouă',
          }
        ),
      },
    }),

    politicaCookies: singleton({
      label: 'Politica de Cookies',
      path: 'src/content/politica-cookies/index',
      format: { data: 'yaml' },
      schema: {
        title: fields.text({ label: 'Titlu pagină', defaultValue: 'Politica de Cookies — Narro' }),
        description: fields.text({
          label: 'Meta descriere',
          multiline: true,
          defaultValue: 'Politica de cookies a Narro. Află cum folosim cookies pentru o experiență mai bună.',
        }),
        content: fields.text({
          label: 'Conținut',
          multiline: true,
          defaultValue: '# Politica de Cookies\n\n### Ce sunt cookies-urile\n\nCookies sunt fișiere mici de text care sunt stocate pe dispozitivul dumneavoastră atunci când vizitați un site web.',
        }),
      },
    }),

    termeniConditii: singleton({
      label: 'Termeni și Condiții',
      path: 'src/content/termeni-si-conditii/index',
      format: { data: 'yaml' },
      schema: {
        title: fields.text({ label: 'Titlu pagină', defaultValue: 'Termeni și Condiții — Narro' }),
        description: fields.text({
          label: 'Meta descriere',
          multiline: true,
          defaultValue: 'Termeni și condiții Narro. Citește condițiile de utilizare ale site-ului și serviciilor.',
        }),
        content: fields.text({
          label: 'Conținut',
          multiline: true,
          defaultValue: '# Termeni și Condiții\n\n**Last updated: ianuarie 2025**\n\n## 1. Introducere\n\nBine ați venit pe site-ul Narro.',
        }),
      },
    }),

    informatiiLegale: singleton({
      label: 'Informații legale',
      path: 'src/content/informatii-legale/index',
      format: { data: 'yaml' },
      schema: {
        title: fields.text({ label: 'Titlu pagină', defaultValue: 'Informații legale — Narro' }),
        description: fields.text({
          label: 'Meta descriere',
          multiline: true,
          defaultValue: 'Termeni și condiții, politica de confidențialitate, politica de cookies și datele firmei NARRO BRANDING SRL.',
        }),
        content: fields.text({
          label: 'Conținut',
          multiline: true,
          defaultValue: '# Informații legale\n\nAici găsești tot ce ține de partea legală a site-ului și a colaborării cu noi.',
        }),
      },
    }),

    politicaConfidentialitate: singleton({
      label: 'Politica de confidențialitate',
      path: 'src/content/politica-de-confidentialitate/index',
      format: { data: 'yaml' },
      schema: {
        title: fields.text({ label: 'Titlu pagină', defaultValue: 'Politica de confidențialitate — Narro' }),
        description: fields.text({
          label: 'Meta descriere',
          multiline: true,
          defaultValue: 'Cum colectăm, folosim și păstrăm datele tale pe narro.co.com, în conformitate cu GDPR.',
        }),
        content: fields.text({
          label: 'Conținut',
          multiline: true,
          defaultValue: '# Politica de confidențialitate\n\n**Ultima actualizare: 6 noiembrie 2026**',
        }),
      },
    }),

    nav: singleton({
      label: 'Navigație (header)',
      path: 'src/content/nav/index',
      format: { data: 'yaml' },
      schema: {
        items: fields.array(
          fields.object({
            label: fields.text({ label: 'Label' }),
            href: fields.text({ label: 'Href (URL)' }),
          }),
          { label: 'Itemuri', itemLabel: (props) => props.fields.label.value || 'Item nou' }
        ),
      },
    }),

    footer: singleton({
      label: 'Footer',
      path: 'src/content/footer/index',
      format: { data: 'yaml' },
      schema: {
        tagline: fields.text({ label: 'Tagline', defaultValue: 'narro, ergo sum — povestesc, deci exist.' }),
        socialLabel: fields.text({ label: 'Etichetă socială', defaultValue: 'Întreprindere socială.' }),
        columns: fields.array(
          fields.object({
            title: fields.text({ label: 'Titlu coloană' }),
            links: fields.array(
              fields.object({
                label: fields.text({ label: 'Label' }),
                href: fields.text({ label: 'Href (URL)' }),
                icon: fields.select({
                  label: 'Iconiță',
                  description: 'Automat = dedusă din link (mailto: → e-mail, instagram → Instagram, tel: → telefon, gol → locație).',
                  options: [
                    { label: 'Automat (din link)', value: 'auto' },
                    { label: 'Fără iconiță', value: 'none' },
                    { label: 'Locație', value: 'location' },
                    { label: 'E-mail', value: 'mail' },
                    { label: 'Instagram', value: 'instagram' },
                    { label: 'Telefon', value: 'telephone' },
                  ],
                  defaultValue: 'auto',
                }),
              }),
              { label: 'Linkuri', itemLabel: (props) => props.fields.label.value || 'Link nou' }
            ),
          }),
          { label: 'Coloane de linkuri', itemLabel: (props) => props.fields.title.value || 'Coloană nouă' }
        ),
        legalLinks: fields.array(
          fields.object({
            label: fields.text({ label: 'Label' }),
            href: fields.text({ label: 'Href (URL)' }),
          }),
          { label: 'Linkuri legale', itemLabel: (props) => props.fields.label.value || 'Link nou' }
        ),
        workingHours: fields.object(
          {
            label: fields.text({ label: 'Titlu', defaultValue: 'Program de lucru' }),
            items: fields.array(
              fields.object({
                day: fields.text({ label: 'Zi' }),
                hours: fields.text({ label: 'Ore' }),
              }),
              { label: 'Program', itemLabel: (props) => props.fields.day.value || 'Zi nouă' }
            ),
          },
          { label: 'Program de lucru' }
        ),
      },
    }),
  },
});