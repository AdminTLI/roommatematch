'use client'

import { BlogPostLayout } from '@/components/marketing/blog-post-layout'
import Link from 'next/link'
import { BlogHeroImage } from '@/components/marketing/blog-hero-image'
import { BlogDataTable } from '@/components/marketing/blog-data-table'
import { useApp } from '@/app/providers'

/** Selected via selectHeroImageKey({ category: 'Integration', slug: 'non-eu-study-visa-proof-netherlands' }); last-4 avoided quietRoommate, contractSigning, cityBikeStudent, studentsCollaborating. */

const sources = [
  {
    label:
      'IND. Income requirements study: six ways to prove sufficient funds, bank-statement rules, study norm excludes tuition. Last update 15 June 2026.',
    href: 'https://ind.nl/en/income-requirements-study',
  },
  {
    label:
      'IND. Leges en normbedragen 2027 bekend (16 December 2026): HBO/WO EUR 1,167.64 per month; MBO EUR 958.85 per month.',
    href: 'https://ind.nl/nl/nieuws/leges-en-normbedragen-2027-bekend',
  },
  {
    label:
      'IND. Required amounts income requirements: 2026 study amounts HBO/WO EUR 1,130.77 and MBO EUR 928.58 per month.',
    href: 'https://ind.nl/en/required-amounts-income-requirements',
  },
  {
    label:
      'NL Times. Many Dutch universities illegally demand deposits of EUR 13,000 for foreign student visas (23 December 2026), reporting Trouw and IND.',
    href: 'https://nltimes.nl/2026/12/23/many-dutch-universities-illegally-demand-deposits-eur13000-foreign-student-visas',
  },
  {
    label:
      'IamExpat. Non-EU students unlawfully made to pay EUR 13k visa deposits, IND says (23 December 2026).',
    href: 'https://www.iamexpat.nl/education/education-news/non-eu-students-unlawfully-made-pay-13k-visa-deposits-ind-says',
  },
]

function SourceList() {
  return (
    <>
      {sources.map((s) => (
        <p key={s.href} className="text-sm text-slate-600 break-all">
          {s.label}{' '}
          <a href={s.href} target="_blank" rel="noreferrer">
            {s.href}
          </a>
        </p>
      ))}
    </>
  )
}

const content = {
  en: {
    title: 'Non-EU Visa Proof: Deposit or Bank Statement',
    excerpt:
      'IND says a school cannot force a visa deposit. Non-EU students can prove funds with a bank statement. Ask before you transfer the 2027 study norm.',
    publishDate: '2026-12-30',
    readTime: '8 min read',
    relatedLinks: [
      {
        title: 'Language Gaps With Dutch Housemates',
        href: '/blog/international-students-dutch-housemates-language',
        description: 'Kitchen Dutch still matters after the visa file is closed.',
      },
      {
        title: 'International Student Housing Rights',
        href: '/blog/international-student-housing-rights-netherlands',
        description: 'What to check after you have a room, not only a residence permit.',
      },
      {
        title: 'Dutch universities and programmes',
        href: '/universities',
        description: 'Compare campuses before you lock a visa file to one school.',
      },
    ],
    ctaTitle: undefined,
    ctaDescription: undefined,
    ctaHref: undefined,
    ctaText: undefined,
    body: () => (
      <div className="space-y-10">
        <p className="text-lg text-slate-700 leading-relaxed">
          If your Dutch admission mail says you must wire a year of living money to the school before anyone
          files your study visa, pause. On 23 December 2026, reporting based on Trouw and a review in Asiel
          &amp; Migrantenrecht found that more than half of Dutch universities and universities of applied
          sciences refuse bank statements from non-EU students. The IND told Trouw that a school may not pick
          one proof route and make it mandatory. You still have to show the money. You do not have to park it
          in the institution&apos;s account unless you choose that route.
        </p>

        <figure>
          <BlogHeroImage
            imageKey="internationalCampus"
            alt="Students walking across a university campus with bags and conversation"
            priority
          />
          <figcaption>
            The visa file is paperwork. The first semester still needs cash that is not frozen at the school.
          </figcaption>
        </figure>

        <h2>What happened, and what did not change</h2>

        <p>
          Non-EU students need a residence permit for study. Your school usually files that application. Before
          it does, you must show you can live in the Netherlands for 12 months. That living amount is the
          study norm. It is not tuition, not the IND fee, and not rent (
          <a href="https://ind.nl/en/income-requirements-study" target="_blank" rel="noreferrer">
            IND
          </a>
          ).
        </p>

        <p>
          The December reporting is about how schools collect that proof. A Radboud University student, Anton
          Jasper, published a review in the journal Asiel &amp; Migrantenrecht. More than half of institutions
          refused a bank statement, often citing fraud risk. Many then asked for a deposit of EUR 13,570 or
          more. Maastricht University told Trouw it accepts a deposit or a scholarship, and that other proofs
          are hard to verify. Saxion said the law offers several options, but it prefers a deposit because it
          is reliable and speeds up files. Indonesian student Stephen Behren said he paid Saxion EUR 5,300 and
          needed his parents to cover the first months (
          <a
            href="https://nltimes.nl/2026/12/23/many-dutch-universities-illegally-demand-deposits-eur13000-foreign-student-visas"
            target="_blank"
            rel="noreferrer"
          >
            NL Times
          </a>
          ).
        </p>

        <p>
          The IND line is sharper. An institution may not choose one option itself, and it may not make that
          option compulsory. It must also tell students about the other legal routes (
          <a
            href="https://www.iamexpat.nl/education/education-news/non-eu-students-unlawfully-made-pay-13k-visa-deposits-ind-says"
            target="_blank"
            rel="noreferrer"
          >
            IamExpat
          </a>
          ). About 129,764 international students are in Dutch bachelor or master programmes. About 28% come
          from outside the EU. EU students do not face this proof-of-funds file. Dutch students do not either.
        </p>

        <h3>The 2027 study norm starts tomorrow</h3>

        <p>
          From 1 January 2027 the HBO and university study norm is EUR 1,167.64 per month. MBO is EUR 958.85.
          Twelve months of the HBO/WO figure is EUR 14,011.68. In 2026 the HBO/WO month was EUR 1,130.77, or
          EUR 13,569.24 a year (
          <a href="https://ind.nl/nl/nieuws/leges-en-normbedragen-2027-bekend" target="_blank" rel="noreferrer">
            IND 2027 amounts
          </a>
          ). If your school still quotes the 2026 number after New Year, ask which year the file uses.
        </p>

        <BlogDataTable
          columns={[
            { key: 'level', label: 'Study level' },
            { key: 'y2026', label: '2026 per month' },
            { key: 'y2027', label: '2027 per month' },
            { key: 'year2027', label: '12 months in 2027' },
          ]}
          rows={[
            {
              level: 'HBO or university',
              y2026: 'EUR 1,130.77',
              y2027: 'EUR 1,167.64',
              year2027: 'EUR 14,011.68',
            },
            {
              level: 'MBO',
              y2026: 'EUR 928.58',
              y2027: 'EUR 958.85',
              year2027: 'EUR 11,506.20',
            },
          ]}
          caption="IND study-norm amounts. Tuition, IND fees and rent sit on top of this living figure."
        />

        <h2>The Dutch cheat-sheet</h2>

        <BlogDataTable
          columns={[
            { key: 'term', label: 'Dutch term' },
            { key: 'meaning', label: 'What it means in the visa file' },
          ]}
          rows={[
            {
              term: 'Studievisum / MVV',
              meaning: 'The entry visa many non-EU students collect before travel.',
            },
            {
              term: 'Verblijfsvergunning studie',
              meaning: 'The residence permit for study. Your school usually applies.',
            },
            {
              term: 'Studienorm',
              meaning: 'The monthly living amount IND uses. Tuition is extra.',
            },
            {
              term: 'Bankverklaring',
              meaning: 'A bank statement in your name, freely withdrawable, max 3 months old.',
            },
            {
              term: 'Waarborgsom / borg',
              meaning: 'A deposit paid to the school. Legal as one option, not as the only option.',
            },
            {
              term: 'Bewijs van inkomen',
              meaning: 'Proof of funds. IND lists six routes, not one.',
            },
            {
              term: 'Verklaring financiele ondersteuning',
              meaning: 'A sponsor form if a person or company pays for you.',
            },
            {
              term: 'Leges',
              meaning: 'The IND application fee. Separate from the study norm.',
            },
            {
              term: 'Inschrijven',
              meaning: 'Registering at the municipality after arrival. Needed for BSN and a lot else.',
            },
          ]}
          caption="Words that show up in admission mails, IND pages and panicked family chats."
        />

        <h2>Six legal ways to prove the money</h2>

        <p>
          IND lists six routes. Documents must be in Dutch, English, German or French, or translated. A bank
          statement needs the date, your initials and surname, the account number, the balance, and the
          bank&apos;s contact details. The money must be freely withdrawable. A joint account needs a statement
          that you may use the funds. Foreign internet printouts also need an original bank statement.
        </p>

        <BlogDataTable
          columns={[
            { key: 'route', label: 'Proof route' },
            { key: 'what', label: 'What you show' },
            { key: 'watch', label: 'Watch-out' },
          ]}
          rows={[
            {
              route: 'Own bank account',
              what: '12 x study norm in your name, freely withdrawable',
              watch: 'Statement max 3 months old. School must accept a valid one.',
            },
            {
              route: 'Deposit at the school',
              what: 'You transfer the year amount to the institution',
              watch: 'Allowed, but not the only legal route.',
            },
            {
              route: 'Scholarship',
              what: 'Declaration with dates, amount and your details',
              watch: 'Must cover the living norm, and usually tuition too.',
            },
            {
              route: 'Company sponsor',
              what: 'Company statement, ID, authority proof, bank statement',
              watch: 'Company must freely hold at least a year of the norm.',
            },
            {
              route: 'Person abroad',
              what: 'Sponsor form, passport copy, sponsor bank statement',
              watch: 'Sponsor funds must be freely withdrawable.',
            },
            {
              route: 'Person in NL',
              what: 'Sponsor form, BRP extract, ID, proof of income',
              watch: 'Sponsor needs independent, lasting, sufficient income.',
            },
          ]}
          caption="IND income-requirement routes for a study residence permit. A school cannot drop five of these from the menu."
        />

        <h2>If the school only lists a deposit</h2>

        <p>
          Ask in writing which of the six IND routes they accept, and quote the IND page. Keep the reply. If
          they still refuse a valid bank statement, ask for the legal basis. You can also contact the IND
          student desk or a student counsellor. Do not send a large transfer just because a PDF looks official.
          A deposit can still be the right choice if your bank cannot issue a clean statement. The point is
          choice, plus enough cash left for the first rent, the bike, and the supermarket.
        </p>

        <p>
          Dutch housemates: this is why a new international roommate may look &quot;fine on paper&quot; and
          still count every euro in February. The money may be sitting at the university. That is a cash-flow
          problem, not a personality. Shared living works better when people know the boring constraints. The{' '}
          <Link href="/about">about page</Link> is where Domu Match describes that fit. It will not file your
          IND application.
        </p>

        <h3>If you already paid</h3>

        <p>
          Ask when the school refunds leftover living money, and to which account. Get the refund calendar in
          writing before you fly. Keep tuition, the deposit and daily spending in three separate pots. Use the{' '}
          <Link href="/rent-calculator">rent calculator</Link> for the housing slice, then add insurance,
          transport and the IND fee. After you have a room, the{' '}
          <Link href="/blog/international-student-housing-rights-netherlands">housing rights guide</Link> is
          the next file, not a second visa panic.
        </p>

        <h2>Screenshot this checklist</h2>

        <ol className="list-decimal pl-6 space-y-2">
          <li>Confirm you need a study residence permit. EU/EEA students usually do not.</li>
          <li>Check the study-norm year: 2026 until 31 December, 2027 from 1 January.</li>
          <li>Add tuition on top. The study norm is living money only.</li>
          <li>Ask the school, in writing, which of the six IND routes they accept.</li>
          <li>If you use a bank statement: your name, freely withdrawable, max 3 months old, bank contacts visible.</li>
          <li>Translate documents that are not in Dutch, English, German or French.</li>
          <li>Do not transfer a deposit until you have the refund date in writing.</li>
          <li>Keep a second pot for rent, insurance and the first weeks of food.</li>
          <li>After arrival: municipality registration, then BSN. The visa is not the last form.</li>
        </ol>

        <h2>Copy-paste mail to admissions</h2>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Subject: Proof of funds for my study residence permit
          <br />
          <br />
          Dear admissions team,
          <br />
          <br />
          I am preparing my non-EU study residence permit for [programme], start [month year]. IND lists six
          ways to prove sufficient funds, including a bank statement in my own name. Please confirm in writing
          which routes [institution] accepts for my file, and whether a valid bank statement is accepted.
          <br />
          <br />
          If a deposit is optional, please send the amount, the deadline, and the refund date after IND
          approval. I need that calendar before I transfer living money.
          <br />
          <br />
          Kind regards,
          <br />
          [Name]
          <br />
          [Application or student number]
        </blockquote>

        <p>
          Dutch version, if the desk writes in Dutch: Beste admissions, ik bereid mijn verblijfsvergunning
          studie voor. De IND noemt zes manieren om voldoende middelen aan te tonen, waaronder een
          bankafschrift op mijn naam. Kunt u schriftelijk bevestigen welke routes [instelling] accepteert, en
          of een geldig bankafschrift volstaat? Als een borg optioneel is, stuur dan bedrag, deadline en
          terugbetaaldatum. Met vriendelijke groet, [naam].
        </p>

        <h2>Before you hit send on the transfer</h2>

        <p>
          The study norm is a proof rule. It is not a school fee. From tomorrow the HBO and university figure
          is EUR 1,167.64 a month. A bank statement can be enough if it meets the IND list. A deposit can be
          convenient. It is not allowed to be the only door. Ask the question in writing, keep a living-cost
          pot, and then go find a room with people who can share a kitchen. The{' '}
          <Link href="/universities">universities overview</Link> helps you compare campuses. The{' '}
          <Link href="/blog/international-students-dutch-housemates-language">language guide</Link> is for the
          week after the visa stamp. Which proof route did your school actually offer you?
        </p>

        <h2>Sources</h2>
        <SourceList />
      </div>
    ),
  },
  nl: {
    title: 'Studievisum: borg of bankafschrift?',
    excerpt:
      'De IND zegt dat een school geen visumborg mag verplichten. Niet-EU-studenten mogen middelen aantonen met een bankafschrift. Vraag na voordat je de studienorm van 2027 overmaakt.',
    publishDate: '2026-12-30',
    readTime: '8 min lezen',
    relatedLinks: [
      {
        title: 'Taalkloof met Nederlandse huisgenoten',
        href: '/blog/international-students-dutch-housemates-language',
        description: 'Keukennederlands telt nog als het visumdossier dicht is.',
      },
      {
        title: 'Woonrechten van internationale studenten',
        href: '/blog/international-student-housing-rights-netherlands',
        description: 'Wat je checkt als je een kamer hebt, niet alleen een verblijfsvergunning.',
      },
      {
        title: 'Universiteiten en opleidingen',
        href: '/universities',
        description: 'Vergelijk campussen voordat je een visumdossier aan een school koppelt.',
      },
    ],
    ctaTitle: undefined,
    ctaDescription: undefined,
    ctaHref: undefined,
    ctaText: undefined,
    body: () => (
      <div className="space-y-10">
        <p className="text-lg text-slate-700 leading-relaxed">
          Als je toelatingsmail zegt dat je eerst een jaar leefgeld naar de school moet overmaken voordat
          iemand je studievisum aanvraagt, wacht even. Op 23 december 2026 bleek uit berichtgeving op basis
          van Trouw en een inventarisatie in Asiel &amp; Migrantenrecht dat meer dan de helft van de
          Nederlandse universiteiten en hogescholen bankafschriften van niet-EU-studenten weigert. De IND zei
          tegen Trouw dat een school niet een bewijsroute mag kiezen en die verplicht mag stellen. Je moet
          het geld nog steeds aantonen. Je hoeft het niet op de rekening van de instelling te parkeren, tenzij
          je zelf die route kiest.
        </p>

        <figure>
          <BlogHeroImage
            imageKey="internationalCampus"
            alt="Studenten lopen over een universiteitscampus met tassen"
            priority
          />
          <figcaption>
            Het visumdossier is papierwerk. Het eerste semester heeft nog steeds geld nodig dat niet vastzit
            bij de school.
          </figcaption>
        </figure>

        <h2>Wat er gebeurde, en wat niet veranderde</h2>

        <p>
          Niet-EU-studenten hebben een verblijfsvergunning voor studie nodig. Meestal vraagt de school die
          aan. Eerst moet je aantonen dat je 12 maanden in Nederland kunt leven. Dat leefbedrag is de
          studienorm. Het is geen collegegeld, geen IND-leges en geen huur (
          <a href="https://ind.nl/en/income-requirements-study" target="_blank" rel="noreferrer">
            IND
          </a>
          ).
        </p>

        <p>
          De decemberberichtgeving gaat over hoe scholen dat bewijs innen. Radboud-student Anton Jasper
          publiceerde een inventarisatie in Asiel &amp; Migrantenrecht. Meer dan de helft van de instellingen
          weigerde een bankafschrift, vaak met frauderisico als reden. Daarna vroegen veel scholen een borg
          van 13.570 euro of meer. Universiteit Maastricht zei tegen Trouw dat zij een borg of een beurs
          accepteert, en dat ander bewijs lastig te controleren is. Saxion zei dat de wet meerdere routes
          kent, maar de voorkeur geeft aan een borg omdat die betrouwbaar is en dossiers versnelt. De
          Indonesische student Stephen Behren zei dat hij Saxion 5.300 euro betaalde en zijn ouders nodig had
          voor de eerste maanden (
          <a
            href="https://nltimes.nl/2026/12/23/many-dutch-universities-illegally-demand-deposits-eur13000-foreign-student-visas"
            target="_blank"
            rel="noreferrer"
          >
            NL Times
          </a>
          ).
        </p>

        <p>
          De IND is scherper. Een instelling mag niet zelf een optie kiezen, en mag die optie ook niet
          verplicht stellen. Zij moet studenten ook wijzen op de andere legale routes (
          <a
            href="https://www.iamexpat.nl/education/education-news/non-eu-students-unlawfully-made-pay-13k-visa-deposits-ind-says"
            target="_blank"
            rel="noreferrer"
          >
            IamExpat
          </a>
          ). Ongeveer 129.764 internationale studenten volgen een bachelor of master in Nederland. Ongeveer
          28% komt van buiten de EU. EU-studenten hebben dit bewijs van middelen niet. Nederlandse studenten
          ook niet.
        </p>

        <h3>De studienorm van 2027 start morgen</h3>

        <p>
          Vanaf 1 januari 2027 is de studienorm voor hbo en wo 1.167,64 euro per maand. Voor mbo is dat
          958,85 euro. Twaalf maanden hbo/wo is 14.011,68 euro. In 2026 was de hbo/wo-maand 1.130,77 euro, of
          13.569,24 euro per jaar (
          <a href="https://ind.nl/nl/nieuws/leges-en-normbedragen-2027-bekend" target="_blank" rel="noreferrer">
            IND-bedragen 2027
          </a>
          ). Noemt je school na nieuwjaar nog het bedrag van 2026, vraag dan welk jaar het dossier gebruikt.
        </p>

        <BlogDataTable
          columns={[
            { key: 'level', label: 'Opleidingsniveau' },
            { key: 'y2026', label: '2026 per maand' },
            { key: 'y2027', label: '2027 per maand' },
            { key: 'year2027', label: '12 maanden in 2027' },
          ]}
          rows={[
            {
              level: 'Hbo of universiteit',
              y2026: 'EUR 1.130,77',
              y2027: 'EUR 1.167,64',
              year2027: 'EUR 14.011,68',
            },
            {
              level: 'Mbo',
              y2026: 'EUR 928,58',
              y2027: 'EUR 958,85',
              year2027: 'EUR 11.506,20',
            },
          ]}
          caption="IND-studienormen. Collegegeld, IND-leges en huur komen bovenop dit leefbedrag."
        />

        <h2>De Nederlandse spiekbrief</h2>

        <BlogDataTable
          columns={[
            { key: 'term', label: 'Nederlandse term' },
            { key: 'meaning', label: 'Wat het betekent in het visumdossier' },
          ]}
          rows={[
            {
              term: 'Studievisum / MVV',
              meaning: 'Het inreisvisum dat veel niet-EU-studenten ophalen voor vertrek.',
            },
            {
              term: 'Verblijfsvergunning studie',
              meaning: 'De verblijfsvergunning voor studie. Meestal vraagt de school die aan.',
            },
            {
              term: 'Studienorm',
              meaning: 'Het maandelijkse leefbedrag van de IND. Collegegeld komt extra.',
            },
            {
              term: 'Bankverklaring',
              meaning: 'Een bankafschrift op jouw naam, vrij opneembaar, max 3 maanden oud.',
            },
            {
              term: 'Waarborgsom / borg',
              meaning: 'Een storting bij de school. Legaal als een optie, niet als enige optie.',
            },
            {
              term: 'Bewijs van inkomen',
              meaning: 'Bewijs van middelen. De IND noemt zes routes, niet een.',
            },
            {
              term: 'Verklaring financiele ondersteuning',
              meaning: 'Een sponsorformulier als een persoon of bedrijf voor je betaalt.',
            },
            {
              term: 'Leges',
              meaning: 'De IND-aanvraagkosten. Los van de studienorm.',
            },
            {
              term: 'Inschrijven',
              meaning: 'Inschrijven bij de gemeente na aankomst. Nodig voor BSN en veel meer.',
            },
          ]}
          caption="Woorden uit toelatingsmails, IND-pagina's en paniekerige familiechats."
        />

        <h2>Zes legale manieren om het geld aan te tonen</h2>

        <p>
          De IND noemt zes routes. Documenten moeten in het Nederlands, Engels, Duits of Frans, of vertaald.
          Een bankafschrift toont de datum, jouw initialen en achternaam, het rekeningnummer, het saldo en de
          contactgegevens van de bank. Het geld moet vrij opneembaar zijn. Bij een gezamenlijke rekening is
          een verklaring nodig dat jij het geld mag gebruiken. Buitenlandse internetprints vragen ook een
          origineel bankafschrift.
        </p>

        <BlogDataTable
          columns={[
            { key: 'route', label: 'Bewijsroute' },
            { key: 'what', label: 'Wat je toont' },
            { key: 'watch', label: 'Let op' },
          ]}
          rows={[
            {
              route: 'Eigen bankrekening',
              what: '12 x studienorm op jouw naam, vrij opneembaar',
              watch: 'Afschrift max 3 maanden oud. School moet een geldig stuk accepteren.',
            },
            {
              route: 'Storting bij de school',
              what: 'Je maakt het jaarbedrag over naar de instelling',
              watch: 'Toegestaan, maar niet de enige legale route.',
            },
            {
              route: 'Beurs',
              what: 'Verklaring met data, bedrag en jouw gegevens',
              watch: 'Moet de leefnorm dekken, en meestal ook collegegeld.',
            },
            {
              route: 'Bedrijf als sponsor',
              what: 'Bedrijfsverklaring, ID, bevoegdheid, bankafschrift',
              watch: 'Het bedrijf moet minstens een jaar norm vrij hebben.',
            },
            {
              route: 'Persoon in het buitenland',
              what: 'Sponsorformulier, paspoortkopie, bankafschrift sponsor',
              watch: 'Sponsorgeld moet vrij opneembaar zijn.',
            },
            {
              route: 'Persoon in Nederland',
              what: 'Sponsorformulier, BRP-uittreksel, ID, inkomensbewijs',
              watch: 'Sponsor heeft zelfstandig, duurzaam, voldoende inkomen nodig.',
            },
          ]}
          caption="IND-routes voor een verblijfsvergunning studie. Een school mag vijf routes niet van het menu halen."
        />

        <h2>Als de school alleen een borg noemt</h2>

        <p>
          Vraag schriftelijk welke van de zes IND-routes zij accepteren, en citeer de IND-pagina. Bewaar het
          antwoord. Weigeren ze nog steeds een geldig bankafschrift, vraag dan naar de wettelijke grondslag.
          Je kunt ook het IND-studentloket of een studentendecaan benaderen. Maak geen grote overboeking
          alleen omdat een pdf officieel oogt. Een borg kan nog steeds de juiste keuze zijn als je bank geen
          schoon afschrift kan geven. Het punt is keuze, plus genoeg cash voor de eerste huur, de fiets en de
          supermarkt.
        </p>

        <p>
          Nederlandse huisgenoten: daarom kan een nieuwe internationale huisgenoot er op papier prima uitzien
          en in februari toch elke euro tellen. Het geld kan bij de universiteit staan. Dat is een
          kasstroomprobleem, geen karakter. Samenwonen werkt beter als mensen de saaie beperkingen kennen. Op
          de <Link href="/about">over-pagina</Link> beschrijft Domu Match die match. Het dient geen
          IND-aanvraag in.
        </p>

        <h3>Als je al hebt betaald</h3>

        <p>
          Vraag wanneer de school resterend leefgeld terugstort, en naar welke rekening. Zet de
          terugbetaalkalender schriftelijk vast voor je vliegt. Houd collegegeld, borg en dagelijkse uitgaven
          in drie potjes. Gebruik de <Link href="/rent-calculator">huurcalculator</Link> voor het woondeel, en
          tel verzekering, vervoer en IND-leges erbij. Heb je een kamer, dan is de{' '}
          <Link href="/blog/international-student-housing-rights-netherlands">gids woonrechten</Link> het
          volgende dossier, geen tweede visumpaniek.
        </p>

        <h2>Checklist om te screenshotten</h2>

        <ol className="list-decimal pl-6 space-y-2">
          <li>Check of je een verblijfsvergunning studie nodig hebt. EU/EER-studenten meestal niet.</li>
          <li>Check het jaar van de studienorm: 2026 tot 31 december, 2027 vanaf 1 januari.</li>
          <li>Tel collegegeld erbij. De studienorm is alleen leefgeld.</li>
          <li>Vraag de school schriftelijk welke van de zes IND-routes zij accepteert.</li>
          <li>Bankafschrift: jouw naam, vrij opneembaar, max 3 maanden oud, bankgegevens zichtbaar.</li>
          <li>Vertaal stukken die niet in het Nederlands, Engels, Duits of Frans zijn.</li>
          <li>Maak geen borg over voordat de terugbetaaldatum schriftelijk vastligt.</li>
          <li>Houd een tweede pot voor huur, verzekering en de eerste weken eten.</li>
          <li>Na aankomst: inschrijven bij de gemeente, daarna BSN. Het visum is niet het laatste formulier.</li>
        </ol>

        <h2>Mail om te kopieren naar admissions</h2>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Onderwerp: Bewijs van middelen voor mijn verblijfsvergunning studie
          <br />
          <br />
          Beste admissions,
          <br />
          <br />
          Ik bereid mijn verblijfsvergunning studie voor [opleiding] voor, start [maand jaar]. De IND noemt
          zes manieren om voldoende middelen aan te tonen, waaronder een bankafschrift op mijn naam. Kunt u
          schriftelijk bevestigen welke routes [instelling] voor mijn dossier accepteert, en of een geldig
          bankafschrift volstaat?
          <br />
          <br />
          Als een borg optioneel is, stuur dan het bedrag, de deadline en de terugbetaaldatum na
          IND-goedkeuring. Die kalender heb ik nodig voordat ik leefgeld overmaak.
          <br />
          <br />
          Met vriendelijke groet,
          <br />
          [Naam]
          <br />
          [Aanmeld- of studentnummer]
        </blockquote>

        <p>
          English version, if the desk writes in English: Dear admissions team, I am preparing my non-EU
          study residence permit. IND lists six ways to prove sufficient funds, including a bank statement in
          my own name. Please confirm in writing which routes you accept, and whether a valid bank statement
          is accepted. Kind regards, [name].
        </p>

        <h2>Voor je op versturen drukt</h2>

        <p>
          De studienorm is een bewijsregel. Het is geen schoolgeld. Vanaf morgen is het hbo- en wo-bedrag
          1.167,64 euro per maand. Een bankafschrift kan genoeg zijn als het aan de IND-lijst voldoet. Een
          borg kan handig zijn. Die mag niet de enige deur zijn. Stel de vraag schriftelijk, houd een
          leefgeldpot over, en zoek daarna een kamer met mensen die een keuken kunnen delen. Het{' '}
          <Link href="/universities">overzicht van universiteiten</Link> helpt campussen vergelijken. De{' '}
          <Link href="/blog/international-students-dutch-housemates-language">taalgids</Link> is voor de week
          na de visumstempel. Welke bewijsroute bood jouw school je echt aan?
        </p>

        <h2>Bronnen</h2>
        <SourceList />
      </div>
    ),
  },
}

export function NonEuStudyVisaProofArticle() {
  const { locale } = useApp()
  const article = content[locale]

  return (
    <BlogPostLayout
      title={article.title}
      excerpt={article.excerpt}
      publishDate={article.publishDate}
      readTime={article.readTime}
      relatedLinks={article.relatedLinks}
      ctaTitle={article.ctaTitle}
      ctaDescription={article.ctaDescription}
      ctaHref={article.ctaHref}
      ctaText={article.ctaText}
    >
      {article.body()}
    </BlogPostLayout>
  )
}
