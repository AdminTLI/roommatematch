'use client'

import { BlogPostLayout } from '@/components/marketing/blog-post-layout'
import Link from 'next/link'
import { BlogHeroImage } from '@/components/marketing/blog-hero-image'
import { BlogDataTable } from '@/components/marketing/blog-data-table'
import { useApp } from '@/app/providers'

const sources = [
  {
    label: 'lootjestrekken.nl. Feestdagenonderzoek 2025 (press release, 13 November 2025, n=1,000 adults).',
    href: 'https://static-cdn.drawnames.com/Content/Press/20251113-NL-Persbericht-Feestdagenonderzoek.pdf',
  },
  {
    label: 'Sinterklaas.nl. Wanneer komt Sinterklaas? Alle datums van 2026.',
    href: 'https://sinterklaas.nl/wanneer-komt-sinterklaas/',
  },
  {
    label: 'NTR. Landelijke intocht Sinterklaas dit jaar in Grave (Land van Cuijk) (24 February 2026).',
    href: 'https://ntr.nl/site/nieuws/Landelijke-intocht-Sinterklaas-dit-jaar-in-Grave-Land-van-Cuijk/676/',
  },
  {
    label: 'Wensenlijstjes.nl. Sinterklaas houdt hand op de knip (13 November 2025, Multiscope, 1,000+ respondents).',
    href: 'https://wensenlijstjes.nl/nieuws/sinterklaas-houdt-hand-op-de-knip',
  },
  {
    label: 'VBZ. Persbericht Sinterklaas 2025 (Peil.nl, 3,500 respondents).',
    href: 'https://vbz.nl/actueel/laatste-nieuws/persbericht-sinterklaas-2025-millennials-vieren-het-feest-steeds-meer-uit-nostalgie',
  },
  {
    label: 'RijmSint. Sinterklaasgedicht voor je huisgenoot: voorbeeld en tips.',
    href: 'https://rijmsint.nl/voorbeelden/huisgenoot',
  },
]

function SourceList() {
  return (
    <>
      {sources.map((s) => (
        <p key={s.href} className="text-sm text-slate-600">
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
    title: 'Sinterklaas in a Student House: Survival Guide',
    excerpt:
      'Pakjesavond is Saturday 5 December. Draw names, set a budget and write a kind roast poem with a cheat-sheet, checklist and house chat script.',
    publishDate: '2026-12-02',
    readTime: '7 min read',
    relatedLinks: [
      {
        title: 'Group Chat Ground Rules for Shared Houses',
        href: '/blog/group-chats-ground-rules',
        description: 'Keep the Sinterklaas planning thread useful and mute-proof.',
      },
      {
        title: 'Roommate Chore Fairness in the Netherlands',
        href: '/blog/roommate-chore-fairness-netherlands',
        description: 'Who clears the mountain of wrapping paper on Sunday.',
      },
      {
        title: 'December Stay-Behind Loneliness for Students',
        href: '/blog/december-empty-house-loneliness-netherlands',
        description: 'For the housemates who are not going home this winter.',
      },
    ],
    ctaTitle: undefined,
    ctaDescription: undefined,
    ctaHref: undefined,
    ctaText: undefined,
    body: () => (
      <div className="space-y-10">
        <p className="text-lg text-slate-700 leading-relaxed">
          Pakjesavond falls on Saturday 5 December, so at some point this week a Dutch housemate will announce, with
          total sincerity, that everyone must draw a name, build a gift disguise out of cardboard and write a poem
          about someone else&apos;s dishwashing habits. If you grew up elsewhere, this is not a prank. If you grew up
          here, you may have forgotten how strange it sounds. Here is how to run Sinterklaas in a student house without
          drama, debt or a papier-mâché emergency.
        </p>

        <figure>
          <BlogHeroImage
            imageKey="cityBikeStudent"
            alt="Bicycles parked along a canal embankment in a Dutch city under an overcast sky"
            priority
          />
          <figcaption>Pakjesavond lands on a Saturday this year, so the whole house can actually be home.</figcaption>
        </figure>

        <h2>What is actually happening (and why it is not Christmas)</h2>

        <p>
          Sinterklaas arrived by steamboat in Grave on 14 November, and the gift evening is 5 December (
          <a href="https://sinterklaas.nl/wanneer-komt-sinterklaas/" target="_blank" rel="noreferrer">
            Sinterklaas.nl
          </a>
          ). Christmas is a separate, quieter event later in the month. Among adults, the classic format is a
          gift-exchange roast: you draw a name, buy a small present, hide it inside a handmade &quot;surprise&quot; and
          read a rhyming poem that gently teases the recipient. In a 2025 survey, 52% of Dutch adults celebrate
          Sinterklaas and 51% of those draw names, with 30% doing the draw through an app (
          <a
            href="https://static-cdn.drawnames.com/Content/Press/20251113-NL-Persbericht-Feestdagenonderzoek.pdf"
            target="_blank"
            rel="noreferrer"
          >
            lootjestrekken.nl
          </a>
          ).
        </p>

        <h3>If you are an international student</h3>

        <p>
          Think of it as Secret Santa with theatre and a mild roast. Your poem does not need good Dutch or good rhyme.
          Terrible rhyme is part of the charm, and a poem in English will make your housemates&apos; evening. Ask what
          the house is doing before you buy anything, because the rules differ per house.
        </p>

        <h3>If you are a Dutch student</h3>

        <p>
          This may be your first Sinterklaas without a parent quietly organising it. Someone in the house has to be the
          organiser, and the person who proposes the budget usually decides it. That can be you, politely.
        </p>

        <h2>The Dutch cheat-sheet</h2>

        <BlogDataTable
          columns={[
            { key: 'term', label: 'Dutch term' },
            { key: 'meaning', label: 'What it means in practice' },
          ]}
          rows={[
            { term: 'Pakjesavond', meaning: 'The gift evening, 5 December. Unwrapping happens after dinner.' },
            { term: 'Lootjes trekken', meaning: 'Drawing names so each person buys for exactly one housemate.' },
            { term: 'Surprise', meaning: 'A handmade disguise around the gift. Effort counts more than skill.' },
            { term: 'Gedicht', meaning: 'A short rhyming poem that teases a habit, read aloud to the recipient.' },
            { term: 'Dobbelen', meaning: 'A dice game that passes gifts around instead of lootjes. Low prep.' },
            { term: 'Pepernoten / kruidnoten', meaning: 'Small spiced biscuits, thrown or poured over the table. Confusing but delicious.' },
            { term: 'Strooigoed', meaning: 'The sweets that get scattered. Expect it in your bed for a week.' },
            { term: 'Chocoladeletter', meaning: 'A chocolate initial, traditionally the first letter of your name. Hands off other people\'s.' },
            { term: 'Tikkie', meaning: 'A payment request link, useful for splitting dinner and snacks.' },
          ]}
          caption="Terms as used around Sinterklaas in Dutch student houses."
        />

        <h2>Three phrases you will hear this week</h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>&quot;Doe maar gewoon.&quot;</strong> Keep it simple. A modest gift is respectable, and a lavish one
            can make others feel awkward.
          </li>
          <li>
            <strong>&quot;Het is maar een grapje.&quot;</strong> It is only a joke. Fine for a poem, but if someone goes
            quiet, check in afterwards.
          </li>
          <li>
            <strong>&quot;Het gaat om de gezelligheid.&quot;</strong> It is about the togetherness. Translation: show
            up, bring a bad rhyme and stay for dinner.
          </li>
        </ul>

        <h2>Set the budget before the poems</h2>

        <p>
          Only 41% of Dutch adults set a fixed gift budget beforehand, and four in ten find it hard to think of a gift
          that suits the person (
          <a href="https://wensenlijstjes.nl/nieuws/sinterklaas-houdt-hand-op-de-knip" target="_blank" rel="noreferrer">
            Wensenlijstjes.nl
          </a>
          ). The national average planned spend of €134 is for all adults, much of it for children, so do not anchor on
          it. Pick a tier and say it out loud.
        </p>

        <BlogDataTable
          columns={[
            { key: 'tier', label: 'Tier' },
            { key: 'cap', label: 'Cap per gift' },
            { key: 'total', label: 'House of five, total' },
            { key: 'idea', label: 'What it buys' },
          ]}
          rows={[
            { tier: 'Bare minimum', cap: '€5', total: '€25', idea: 'Gag item from a discount shop, hand-made surprise, a good poem' },
            { tier: 'Standard', cap: '€10', total: '€50', idea: 'A useful kitchen item, snacks, a plant, a small game' },
            { tier: 'Generous', cap: '€15', total: '€75', idea: 'A mug plus treats, a book, a nicer shared-house item' },
          ]}
          caption="Each person buys one gift, so the total is the cap times the number of housemates."
        />

        <h2>Keep dinner cheap and shared</h2>

        <p>
          A one-pot dinner beats ordering in: everyone chips in a few euros, someone chops, someone stirs, someone sets
          the table, and the cooking becomes part of the evening. Stamppot, a pasta bake or a big soup all work, and
          they are easy to make vegetarian. Put the cost on a single Tikkie so nobody tallies individual onions.
        </p>

        <h2>The five-day checklist (screenshot it)</h2>

        <ol className="list-decimal pl-6 space-y-2">
          <li>
            <strong>Wednesday:</strong> agree the date, the tier and the draw method. Use paper slips or an app.
          </li>
          <li>
            <strong>Thursday:</strong> write down three things your person loves and one thing that annoys the house.
          </li>
          <li>
            <strong>Friday:</strong> buy the gift and build the surprise from boxes and old newspaper. Paper-mâché needs
            time to dry.
          </li>
          <li>
            <strong>Saturday:</strong> cook together first, then do gifts. Read poems in the room, not in the group
            chat.
          </li>
          <li>
            <strong>Sunday:</strong> bin the wrapping, sweep the strooigoed and settle costs with Tikkie.
          </li>
        </ol>

        <h2>The house chat script</h2>

        <p>Copy, paste, adjust. It works in English or Dutch:</p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Hey all, Sinterklaas is on Saturday 5 Dec! Shall we do lootjes? Proposal: €10 cap per gift, a surprise and a
          short poem for whoever you draw, dinner at 18:00 and gifts after. Not into it or leaving early? No stress,
          just tell me by Thursday and we will work something out. Reply with a thumbs up and I will send the names
          tonight. Allergies or food rules? Tell me and I will adjust dinner.
        </blockquote>

        <h2>How to write a roast poem that does not start a fight</h2>

        <p>
          House rules and the cleaning rota are a goldmine for rhyme, as the RijmSint example shows with its classic
          &quot;I will do it tomorrow&quot; dishes joke (
          <a href="https://rijmsint.nl/voorbeelden/huisgenoot" target="_blank" rel="noreferrer">
            RijmSint
          </a>
          ). A few guardrails keep it kind:
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>Tease habits (dishes, noise, bike chaos), never bodies, money, relationships or mental health.</li>
          <li>Finish with one real compliment. The roast earns the affection.</li>
          <li>Run a poem past a neutral housemate if you are not sure it lands.</li>
        </ul>

        <h2>Keep it inclusive</h2>

        <p>
          Not everyone celebrates, and some housemates will already be on a train home. An opt-out should be easy and
          free of guilt, and an alternative such as a Sunday dinner works well. How the Sint&apos;s helpers are
          portrayed has been debated for years, so check what everyone is comfortable with before you plan costumes.
          Younger students are already on board with the sweets: over half of under-25s buy strooigoed (
          <a
            href="https://vbz.nl/actueel/laatste-nieuws/persbericht-sinterklaas-2025-millennials-vieren-het-feest-steeds-meer-uit-nostalgie"
            target="_blank"
            rel="noreferrer"
          >
            VBZ
          </a>
          ).
        </p>

        <p>
          Planning is easier when the group chat is calm, so skim the{' '}
          <Link href="/blog/group-chats-ground-rules">group chat ground rules</Link>. Shared evenings run smoother in a
          house where chores are fair, see <Link href="/blog/roommate-chore-fairness-netherlands">chore fairness</Link>.
          If you want to know how Domu Match thinks about compatible shared living, visit the{' '}
          <Link href="/about">about page</Link>, or browse the <Link href="/universities">universities directory</Link>{' '}
          to see where students live.
        </p>

        <h2>The warm conclusion</h2>

        <p>
          Sinterklaas is, at heart, a way to say &quot;I noticed you&quot; in a country that communicates affection by
          teasing. Set the budget, keep the poems kind, and let the paper mountain wait until Sunday. Which housemate
          will get the dishwashing poem this year?
        </p>

        <h2>Sources</h2>
        <SourceList />
      </div>
    ),
  },
  nl: {
    title: 'Sinterklaas in het studentenhuis: overlevingsgids',
    excerpt:
      'Pakjesavond is zaterdag 5 december. Trek lootjes, spreek een budget af en schrijf een lief plaaggedicht met spiekbrief, checklist en huisgroepsappje.',
    publishDate: '2026-12-02',
    readTime: '7 min lezen',
    relatedLinks: [
      {
        title: 'Spelregels voor de huisgroepsapp',
        href: '/blog/group-chats-ground-rules',
        description: 'Houd de Sinterklaas-planning overzichtelijk en niet-gedempt.',
      },
      {
        title: 'Eerlijke taakverdeling tussen huisgenoten',
        href: '/blog/roommate-chore-fairness-netherlands',
        description: 'Wie ruimt zondag de berg inpakpapier op.',
      },
      {
        title: 'December-thuisblijvers: eenzaamheid in het lege huis',
        href: '/blog/december-empty-house-loneliness-netherlands',
        description: 'Voor huisgenoten die deze winter niet naar huis gaan.',
      },
    ],
    ctaTitle: undefined,
    ctaDescription: undefined,
    ctaHref: undefined,
    ctaText: undefined,
    body: () => (
      <div className="space-y-10">
        <p className="text-lg text-slate-700 leading-relaxed">
          Pakjesavond valt op zaterdag 5 december, dus deze week zal een Nederlandse huisgenoot met volle ernst
          aankondigen dat iedereen een lootje trekt, een cadeau-vermomming van karton bouwt en een gedicht schrijft over
          andermans afwasgedrag. Kom je uit het buitenland, dan is dit geen grap. Ben je hier opgegroeid, dan ben je
          misschien vergeten hoe vreemd het klinkt. Zo vier je Sinterklaas in een studentenhuis zonder ruzie, schulden
          of een papier-maché-noodgeval.
        </p>

        <figure>
          <BlogHeroImage
            imageKey="cityBikeStudent"
            alt="Fietsen geparkeerd langs een grachtkade in een Nederlandse stad onder een grijze lucht"
            priority
          />
          <figcaption>Pakjesavond valt dit jaar op zaterdag, dus het hele huis kan er echt bij zijn.</figcaption>
        </figure>

        <h2>Wat er echt gebeurt (en waarom het geen Kerst is)</h2>

        <p>
          Sinterklaas kwam op 14 november met de stoomboot aan in Grave en pakjesavond is op 5 december (
          <a href="https://sinterklaas.nl/wanneer-komt-sinterklaas/" target="_blank" rel="noreferrer">
            Sinterklaas.nl
          </a>
          ). Kerst is een apart, rustiger feest later in de maand. Onder volwassenen is het klassieke format een
          cadeauuitwisseling met plaagfactor: je trekt een lootje, koopt een klein cadeau, verstopt het in een
          zelfgemaakte &quot;surprise&quot; en leest een rijmend gedicht voor dat de ontvanger liefdevol plaagt. In een
          peiling uit 2025 viert 52% van de Nederlandse volwassenen Sinterklaas en trekt 51% daarvan lootjes, waarbij
          30% het trekken via een app of website regelt (
          <a
            href="https://static-cdn.drawnames.com/Content/Press/20251113-NL-Persbericht-Feestdagenonderzoek.pdf"
            target="_blank"
            rel="noreferrer"
          >
            lootjestrekken.nl
          </a>
          ).
        </p>

        <h3>Als je internationale student bent</h3>

        <p>
          Zie het als Secret Santa met theater en een milde roast. Je gedicht hoeft geen goed Nederlands of goed rijm te
          hebben. Slecht rijm hoort bij de charme en een Engels gedicht maakt de avond van je huisgenoten. Vraag wat het
          huis doet voordat je iets koopt, want de regels verschillen per huis.
        </p>

        <h3>Als je Nederlandse student bent</h3>

        <p>
          Misschien is dit je eerste Sinterklaas zonder een ouder die stilletjes alles regelt. Iemand in het huis moet
          organiseren, en wie het budget voorstelt, bepaalt het meestal. Dat mag jij zijn, op een vriendelijke manier.
        </p>

        <h2>De Nederlandse spiekbrief</h2>

        <BlogDataTable
          columns={[
            { key: 'term', label: 'Nederlandse term' },
            { key: 'meaning', label: 'Wat het in de praktijk betekent' },
          ]}
          rows={[
            { term: 'Pakjesavond', meaning: 'De cadeauavond, 5 december. Uitpakken gebeurt na het eten.' },
            { term: 'Lootjes trekken', meaning: 'Namen trekken zodat iedereen voor precies één huisgenoot koopt.' },
            { term: 'Surprise', meaning: 'Een zelfgemaakte verpakking rond het cadeau. Inzet telt zwaarder dan talent.' },
            { term: 'Gedicht', meaning: 'Een kort rijmend gedicht dat een gewoonte plaagt, hardop voorgelezen.' },
            { term: 'Dobbelen', meaning: 'Een dobbelspel waarbij cadeaus rondgaan in plaats van lootjes. Weinig voorbereiding.' },
            { term: 'Pepernoten / kruidnoten', meaning: 'Kleine kruidige koekjes die over tafel worden gegooid of geschonken. Verwarrend maar lekker.' },
            { term: 'Strooigoed', meaning: 'Het snoep dat wordt rondgestrooid. Verwacht het een week lang in je bed.' },
            { term: 'Chocoladeletter', meaning: 'Een chocoladeletter, traditioneel de beginletter van je naam. Blijf van andermans letter af.' },
            { term: 'Tikkie', meaning: 'Een betaalverzoek-link, handig voor het delen van eten en snacks.' },
          ]}
          caption="Termen zoals gebruikt rond Sinterklaas in Nederlandse studentenhuizen."
        />

        <h2>Drie uitspraken die je deze week hoort</h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>&quot;Doe maar gewoon.&quot;</strong> Houd het simpel. Een bescheiden cadeau is respectabel en een
            luxe cadeau kan anderen ongemakkelijk maken.
          </li>
          <li>
            <strong>&quot;Het is maar een grapje.&quot;</strong> Prima voor een gedicht, maar wordt iemand stil, vraag dan
            achteraf even hoe het gaat.
          </li>
          <li>
            <strong>&quot;Het gaat om de gezelligheid.&quot;</strong> Vertaling: kom opdagen, neem slecht rijm mee en blijf
            eten.
          </li>
        </ul>

        <h2>Spreek het budget af voor de gedichten</h2>

        <p>
          Slechts 41% van de Nederlandse volwassenen stelt vooraf een vast cadeaubudget in en vier op de tien vinden het
          lastig een cadeau te bedenken dat bij de persoon past (
          <a href="https://wensenlijstjes.nl/nieuws/sinterklaas-houdt-hand-op-de-knip" target="_blank" rel="noreferrer">
            Wensenlijstjes.nl
          </a>
          ). Het landelijk gemiddelde van €134 geldt voor alle volwassenen, grotendeels voor kinderen, dus laat je er
          niet door sturen. Kies een niveau en zeg het hardop.
        </p>

        <BlogDataTable
          columns={[
            { key: 'tier', label: 'Niveau' },
            { key: 'cap', label: 'Plafond per cadeau' },
            { key: 'total', label: 'Huis van vijf, totaal' },
            { key: 'idea', label: 'Wat je ervoor krijgt' },
          ]}
          rows={[
            { tier: 'Absoluut minimum', cap: '€5', total: '€25', idea: 'Grapje uit de lage-prijswinkel, zelfgemaakte surprise, een goed gedicht' },
            { tier: 'Standaard', cap: '€10', total: '€50', idea: 'Een handig keukenitem, snacks, een plant, een klein spel' },
            { tier: 'Royaal', cap: '€15', total: '€75', idea: 'Een mok met lekkers, een boek, iets moois voor in huis' },
          ]}
          caption="Iedereen koopt één cadeau, dus het totaal is het plafond maal het aantal huisgenoten."
        />

        <h2>Houd het eten goedkoop en gedeeld</h2>

        <p>
          Een eenpansgerecht wint van bestellen: iedereen legt een paar euro in, iemand snijdt, iemand roert, iemand
          dekt de tafel en het koken wordt onderdeel van de avond. Stamppot, een ovenschotel of een grote soep werken
          allemaal en zijn makkelijk vegetarisch te maken. Zet de kosten op één Tikkie, zodat niemand individuele uien
          bijhoudt.
        </p>

        <h2>De checklist van vijf dagen (maak een screenshot)</h2>

        <ol className="list-decimal pl-6 space-y-2">
          <li>
            <strong>Woensdag:</strong> spreek datum, niveau en trekmethode af. Gebruik briefjes of een app.
          </li>
          <li>
            <strong>Donderdag:</strong> noteer drie dingen die jouw persoon leuk vindt en één ding dat het huis stoort.
          </li>
          <li>
            <strong>Vrijdag:</strong> koop het cadeau en bouw de surprise van dozen en oude krant. Papier-maché moet
            drogen.
          </li>
          <li>
            <strong>Zaterdag:</strong> eerst samen koken, dan cadeaus. Lees gedichten in de kamer voor, niet in de
            groepsapp.
          </li>
          <li>
            <strong>Zondag:</strong> gooi het inpakpapier weg, veeg het strooigoed op en reken af met Tikkie.
          </li>
        </ol>

        <h2>Het appje voor je huisgroep</h2>

        <p>Kopieer, plak, pas aan. Werkt in het Nederlands en het Engels:</p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Hoi allemaal, Sinterklaas is zaterdag 5 dec! Zullen we lootjes trekken? Voorstel: maximaal €10 per cadeau, een
          surprise en een kort gedicht voor wie je trekt, eten om 18:00 en daarna cadeaus. Geen zin of eerder weg? Geen
          stress, laat het me donderdag weten, dan verzinnen we iets. Stuur een duimpje, dan stuur ik vanavond de namen.
          Allergieën of eetregels? Zeg het en ik pas het eten aan.
        </blockquote>

        <h2>Zo schrijf je een plaaggedicht zonder ruzie</h2>

        <p>
          Huisregels en het schoonmaakrooster zijn een goudmijn voor rijm, zoals het voorbeeld van RijmSint laat zien met
          de klassieke afwasgrap &quot;morgen doe ik het&quot; (
          <a href="https://rijmsint.nl/voorbeelden/huisgenoot" target="_blank" rel="noreferrer">
            RijmSint
          </a>
          ). Een paar vangrails houden het vriendelijk:
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>Plaag gewoontes (afwas, geluid, fietschaos), nooit lichamen, geld, relaties of mentale gezondheid.</li>
          <li>Sluit af met één echt compliment. Daarmee verdien je de plaagruimte.</li>
          <li>Laat een gedicht lezen door een neutrale huisgenoot als je twijfelt of het goed valt.</li>
        </ul>

        <h2>Houd het inclusief</h2>

        <p>
          Niet iedereen viert het en sommige huisgenoten zitten al in de trein naar huis. Afhaken moet makkelijk en
          zonder schuldgevoel kunnen, en een alternatief zoals een zondagdiner werkt goed. Hoe de hulpjes van de Sint
          worden uitgebeeld is al jaren onderwerp van debat, dus check wat iedereen prettig vindt voordat je kostuums
          plant. Jongere studenten doen al mee met het snoep: meer dan de helft van de onder-25-jarigen koopt strooigoed
          (
          <a
            href="https://vbz.nl/actueel/laatste-nieuws/persbericht-sinterklaas-2025-millennials-vieren-het-feest-steeds-meer-uit-nostalgie"
            target="_blank"
            rel="noreferrer"
          >
            VBZ
          </a>
          ).
        </p>

        <p>
          Plannen gaat makkelijker als de groepsapp rustig is, dus lees de{' '}
          <Link href="/blog/group-chats-ground-rules">spelregels voor de huisgroepsapp</Link>. Gezamenlijke avonden
          lopen soepeler in een huis met eerlijke taken, zie{' '}
          <Link href="/blog/roommate-chore-fairness-netherlands">eerlijke taakverdeling</Link>. Wil je weten hoe Domu
          Match over passend samenwonen denkt, bezoek dan de <Link href="/about">over ons-pagina</Link> of bekijk het{' '}
          <Link href="/universities">universiteitenoverzicht</Link>.
        </p>

        <h2>De warme conclusie</h2>

        <p>
          Sinterklaas is in de kern een manier om &quot;ik zie je&quot; te zeggen in een land dat genegenheid uitdrukt
          met plagen. Spreek het budget af, houd de gedichten lief en laat de papierberg tot zondag wachten. Welke
          huisgenoot krijgt dit jaar het afwasgedicht?
        </p>

        <h2>Bronnen</h2>
        <SourceList />
      </div>
    ),
  },
}

export function SinterklaasStudentHouseArticle() {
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
