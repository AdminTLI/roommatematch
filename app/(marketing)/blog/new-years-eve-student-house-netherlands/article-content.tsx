'use client'

import { BlogPostLayout } from '@/components/marketing/blog-post-layout'
import Link from 'next/link'
import { BlogHeroImage } from '@/components/marketing/blog-hero-image'
import { BlogDataTable } from '@/components/marketing/blog-data-table'
import { useApp } from '@/app/providers'

const sources = [
  {
    label:
      'Rijksoverheid. Maatregelen voor minder gewonden en schade door vuurwerk (consumer ban in force 1 August 2026).',
    href: 'https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/vuurwerk/maatregelen-voor-minder-gewonden-en-schade-door-vuurwerk',
  },
  {
    label: 'Rijksoverheid. Regels vuurwerk afsteken.',
    href: 'https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/vuurwerk/regels-vuurwerk',
  },
  {
    label: 'Rijksoverheid. Welk vuurwerk mag ik nog afsteken?',
    href: 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/vuurwerk/welk-vuurwerk-afsteken',
  },
  {
    label: 'Unox. Nieuwjaarsduik, including the Scheveningen timetable for 1 January.',
    href: 'https://www.unox.nl/acties/nieuwjaarsduik.html',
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
    title: "New Year's Eve in a Dutch Student House",
    excerpt:
      'Consumer fireworks are gone. Run New Year in a Dutch student house with oliebollen, sparklers, a guest cap and the optional 1 January dive.',
    publishDate: '2026-12-10',
    readTime: '7 min read',
    relatedLinks: [
      {
        title: 'Overnight Guest Rules in Dutch Student Houses',
        href: '/blog/overnight-guest-rules-dutch-student-houses',
        description: 'The couch guest who "just stays for the countdown."',
      },
      {
        title: 'Group Chat Ground Rules',
        href: '/blog/group-chats-ground-rules',
        description: 'Keep the New Year planning thread useful.',
      },
      {
        title: 'December Stay-Behind Loneliness for Students',
        href: '/blog/december-empty-house-loneliness-netherlands',
        description: 'If the countdown is you and one lamp.',
      },
    ],
    ctaTitle: undefined,
    ctaDescription: undefined,
    ctaHref: undefined,
    ctaText: undefined,
    body: () => (
      <div className="space-y-10">
        <p className="text-lg text-slate-700 leading-relaxed">
          On 31 December someone in your house will suggest, with a straight face, that you just do a few rockets in
          the street like last year. This is the first New Year that idea is illegal. The party did not get cancelled.
          It moved into the kitchen, which is where the oliebollen were going anyway. Here is how to host the night
          without a crate in the hallway, a surprise guest at 01:00, or a sparkler in the curtains.
        </p>

        <figure>
          <BlogHeroImage
            imageKey="studentsCollaborating"
            alt="Students gathered around a laptop, working together at a shared table"
            priority
          />
          <figcaption>The good part of the night still happens around a table.</figcaption>
        </figure>

        <h2>The street went quiet. The house did not.</h2>

        <p>
          Since 1 August 2026, consumers may not buy, keep or light fireworks except category F1. Rockets and bangers
          are for professionals, or for an association with a real municipal exemption. A crate from across the border
          is still an offence (
          <a
            href="https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/vuurwerk/maatregelen-voor-minder-gewonden-en-schade-door-vuurwerk"
            target="_blank"
            rel="noreferrer"
          >
            Rijksoverheid
          </a>
          ).           Last year-change, 1,239 people were hurt, 7% more than the year before. Half were bystanders, and 39% were
          under 16. The person who lit nothing still got the injury.
        </p>

        <h3>If you grew up with rockets</h3>

        <p>
          &quot;Eentje mag nog wel&quot; starts the argument. One rocket is still a rocket, and a box from your
          parents&apos; garage does not belong in a shared hallway. Carbidschieten needs an exemption for a local
          association. A student house is not that association. If your town has a show, watch it from their barrier,
          then come home for the raisins.
        </p>

        <h3>If this is your first oud en nieuw here</h3>

        <p>
          The quiet street can feel like someone cancelled the famous Dutch midnight. They cancelled the explosions.
          What remains is a fried-dough holiday, a living room that gets too full, and a country that thinks jumping
          into the sea on 1 January is a personality. You are allowed to find that charming and also to go to bed.
        </p>

        <h2>The Dutch cheat-sheet</h2>

        <BlogDataTable
          columns={[
            { key: 'term', label: 'Dutch term' },
            { key: 'meaning', label: 'What it means on the night' },
          ]}
          rows={[
            { term: 'Oud en nieuw', meaning: 'New Year\'s Eve into New Year\'s Day. The party straddles midnight.' },
            { term: 'Oliebollen', meaning: 'Fried dough with raisins. Buy too many. This is the point.' },
            { term: 'Appelbeignets', meaning: 'Fried apple rings. The sophisticated cousin. Same grease.' },
            { term: 'Sterretje', meaning: 'A sparkler. Legal if the packet says F1. Still a fire risk.' },
            { term: 'Knalerwt', meaning: 'A tiny legal snap. Loud enough to annoy a cat. Not a rocket.' },
            { term: 'Vuurpijl', meaning: 'A rocket. Consumers may not buy, keep or light one.' },
            { term: 'Ontheffing', meaning: 'A mayor\'s exemption for a real association, not your group chat.' },
            { term: 'Nieuwjaarsduik', meaning: 'A organised cold-water plunge on 1 January. Optional. Soup after.' },
            { term: 'Erwtensoep', meaning: 'Split-pea soup. The reward for being ridiculous in the sea.' },
            { term: 'Tikkie', meaning: 'The payment link for dough, drinks and the taxi that should have been booked.' },
          ]}
          caption="Words that decide whether midnight is a party or a problem."
        />

        <h2>What you can still light</h2>

        <p>
          F1 is the small stuff, allowed all year. The packet has to say F1, include Dutch instructions, and say it
          is for private use. Anything marked T or P is not consumer fireworks (
          <a
            href="https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/vuurwerk/welk-vuurwerk-afsteken"
            target="_blank"
            rel="noreferrer"
          >
            Rijksoverheid
          </a>
          ). Obey the age and the distance printed on it.
        </p>

        <BlogDataTable
          columns={[
            { key: 'item', label: 'Thing in the hallway' },
            { key: 'verdict', label: 'This year' },
          ]}
          rows={[
            { item: 'Sterretjes', verdict: 'Yes, if the packet says F1. Outside, then into a bucket of water.' },
            { item: 'Knalerwten and knalbonbons', verdict: 'Yes, F1. Small, sharp, and still a bad idea indoors.' },
            { item: 'Sierfonteintje', verdict: 'Yes, the tiny fountain for a cake. On a plate, not the floor.' },
            { item: 'Rockets, cakes, bangers', verdict: 'No. Not from a shop, a chat, or a shop just over the border.' },
            { item: 'A town firework show', verdict: 'Watch it. The show holds the permit. You hold a coat.' },
            { item: 'Carbidschieten', verdict: 'Only with a local association exemption. Not a garden project.' },
          ]}
          caption="Legal list from the government rules on what consumers may still light. F1 examples include sparklers, tiny snaps and cake fountains."
        />

        <h2>How to run the night</h2>

        <p>
          Decide the shape before anyone arrives with a speaker: oliebollen in the afternoon, a borrel with a guest
          cap, sparklers in the garden for twelve minutes, bedtime allowed at 00:40. The person who hates crowds may
          keep their door shut. That is the same instinct as picking housemates who can share a kitchen. The{' '}
          <Link href="/about">about page</Link> is where Domu Match describes that fit. It will not fry the dough.
        </p>

        <h3>Three phrases, translated</h3>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>&quot;Het is traditie.&quot;</strong> It was. The law changed on 1 August 2026. Tradition now looks
            like greaseproof paper and a playlist.
          </li>
          <li>
            <strong>&quot;We gaan even naar buiten.&quot;</strong> Fine for sparklers and fresh air. Not a code for the
            crate you hid behind the bikes.
          </li>
          <li>
            <strong>&quot;Blijf anders slapen.&quot;</strong> Then it is an overnight guest, and the house already
            needs a rule for that. The{' '}
            <Link href="/blog/overnight-guest-rules-dutch-student-houses">overnight guest guide</Link> is the longer
            version. For this one night, a number and a latest arrival time will do.
          </li>
        </ul>

        <p>
          If the house is almost empty because everyone else went to a family dinner, the night can be two people and
          a bad film, and that counts. The{' '}
          <Link href="/blog/december-empty-house-loneliness-netherlands">stay-behind piece</Link> is there if the quiet
          stops feeling like a choice. Pets come inside. A legal show down the road is still a show, and cats do not
          read statutes.
        </p>

        <h2>The dive is a yes, a no, or a maybe</h2>

        <p>
          On 1 January the nieuwjaarsduik is a national bit of theatre. Unox backs more than 150 plunges and talks
          about 60,000 people and 10,000 litres of pea soup. In Scheveningen the grounds open at 10:30, the warm-up is
          at 11:30, and the run into the sea is at 12:00. Bring swimwear, a towel and warm clothes (
          <a href="https://www.unox.nl/acties/nieuwjaarsduik.html" target="_blank" rel="noreferrer">
            Unox
          </a>
          ). Other towns set their own hour. Check the organiser, because a Facebook event from November is how you
          end up on a beach an hour early and underdressed.
        </p>

        <p>
          A no is a complete answer. The dive is not a loyalty test. People who want it should leave together, already
          in swimwear if there are no changing rooms. People who want breakfast should get breakfast. Soup counts
          either way: from a thermos on the boulevard, or from the supermarket, on the couch, in dry socks.
        </p>

        <h2>Screenshot this, then send it</h2>

        <ol className="list-decimal pl-6 space-y-2">
          <li>Set a guest cap and a latest arrival today, not at 23:10.</li>
          <li>Name who buys oliebollen and apple beignets, and who sends the Tikkie.</li>
          <li>Check the municipal site for a show. A show is the legal fireworks.</li>
          <li>Sparklers only if the packet says F1, with Dutch instructions. Outside. Bucket of water.</li>
          <li>No rockets, cakes, bangers, or &quot;just one from Germany.&quot;</li>
          <li>Tell the neighbour if you are having people. Their dog did not vote for your playlist.</li>
          <li>Dive on 1 January is opt-in. Put the local start time in the chat or explicitly skip it.</li>
          <li>One person stays clear-headed enough to be the hallway monitor until the last guest leaves.</li>
        </ol>

        <p>
          Copy, paste, fill the brackets. The{' '}
          <Link href="/blog/group-chats-ground-rules">group chat rules</Link> still apply: one thread, no 40-message
          debate about playlist ownership.
        </p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Hoi, oud en nieuw bij ons: geen vuurpijlen, cakes of knalvuurwerk, ook niet &quot;eentje uit Duitsland&quot;.
          F1 mag, sterretjes en knalerwten, buiten, met een emmer water. Max [aantal] gasten, laatste gast weg om
          [tijd]. Oliebollen halen we om [tijd], Tikkie daarna. Nieuwjaarsduik op 1 jan is opt-in, start [tijd] in
          [plaats]. Wie is er, en wie duikt?
          <br />
          <br />
          English, if the chat runs that way: New Year at ours. No rockets or bangers, including anything from across
          the border. Sparklers only, outside, then into water. Guest cap [number], last one out at [time]. Dough run
          at [time]. The 1 January sea dive is a yes or a no, start [time] in [town]. Who is in?
        </blockquote>

        <h2>Before midnight</h2>

        <p>
          The famous part of a Dutch New Year used to be the sky. This year the famous part is whether your house can
          throw a good night without scaring the street. Buy the oliebollen. Cap the guest list. Light the small legal
          sparkler, or light nothing. And if the sea is calling on 1 January, go with a towel and an exit plan. Who is
          on doughnut duty?
        </p>

        <h2>Sources</h2>
        <SourceList />
      </div>
    ),
  },
  nl: {
    title: 'Oud en nieuw in het studentenhuis',
    excerpt:
      'Consumentenvuurwerk is weg. Zo doe je oud en nieuw in een studentenhuis: oliebollen, sterretjes, een gastenlimiet en een optionele duik.',
    publishDate: '2026-12-10',
    readTime: '7 min lezen',
    relatedLinks: [
      {
        title: 'Logees in het Nederlandse studentenhuis',
        href: '/blog/overnight-guest-rules-dutch-student-houses',
        description: 'De logé die "alleen het aftellen" blijft.',
      },
      {
        title: 'Spelregels voor de huisgroepsapp',
        href: '/blog/group-chats-ground-rules',
        description: 'Houd de oud-en-nieuw-planning in één draad.',
      },
      {
        title: 'December-thuisblijvers: eenzaamheid in het lege huis',
        href: '/blog/december-empty-house-loneliness-netherlands',
        description: 'Als het aftellen jij en één lamp is.',
      },
    ],
    ctaTitle: undefined,
    ctaDescription: undefined,
    ctaHref: undefined,
    ctaText: undefined,
    body: () => (
      <div className="space-y-10">
        <p className="text-lg text-slate-700 leading-relaxed">
          Op 31 december stelt iemand in huis met een stalen gezicht voor om &quot;gewoon een paar vuurpijlen&quot; op
          straat te doen, net als vorig jaar. Dit is het eerste oud en nieuw waarop dat illegaal is. Het feest is niet
          afgelast. Het is naar de keuken verhuisd, en daar gingen de oliebollen toch al heen. Zo host je de avond
          zonder krat in de gang, een logé om 01:00 of een sterretje in de gordijnen.
        </p>

        <figure>
          <BlogHeroImage
            imageKey="studentsCollaborating"
            alt="Studenten rond een laptop, samen aan een gedeelde tafel"
            priority
          />
          <figcaption>Het goede deel van de avond gebeurt nog steeds aan een tafel.</figcaption>
        </figure>

        <h2>De straat is stil. Het huis niet.</h2>

        <p>
          Sinds 1 augustus 2026 mogen consumenten in Nederland geen vuurwerk meer kopen, bewaren of afsteken, behalve
          categorie F1. Pijlen, cakes en knalvuurwerk zijn voor professionals, en voor verenigingen die echt een
          ontheffing van de gemeente hebben. Verboden vuurwerk uit het buitenland meenemen is ook strafbaar (
          <a
            href="https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/vuurwerk/maatregelen-voor-minder-gewonden-en-schade-door-vuurwerk"
            target="_blank"
            rel="noreferrer"
          >
            Rijksoverheid
          </a>
          ). Bij de vorige jaarwisseling raakten 1.239 mensen gewond door vuurwerk, 7% meer dan het jaar ervoor. De
          helft was omstander, en 39% was jonger dan 16. Dat is het argument voor een studentenhuis: wie zelf niets
          aanstak, liep alsnog letsel op.
        </p>

        <h3>Als je met pijlen bent opgegroeid</h3>

        <p>
          &quot;Eentje mag nog wel&quot; is de zin waarmee de ruzie begint. Eén pijl is nog steeds een pijl. Een doos
          uit de garage van je ouders is geen decoratie, en hoort niet in een gedeelde gang. Carbidschieten in het
          dorp is een andere traditie, en die heeft nu een ontheffing voor een lokale vereniging nodig. Een
          studentenhuis is die vereniging niet. Heeft je stad een show, kijk die dan vanaf de afzetting die zij
          neerzetten. Daarna naar huis voor het eigenlijke hoofdgerecht: rond, gefrituurd, met krenten.
        </p>

        <h3>Als dit je eerste oud en nieuw hier is</h3>

        <p>
          Een stille straat kan voelen alsof iemand de beroemde Nederlandse middernacht heeft afgelast. Ze hebben de
          explosies afgelast. Wat overblijft is een frituurfeest, een woonkamer die te vol raakt, en een land dat
          springen in zee op 1 januari een persoonlijkheid vindt. Je mag dat charmant vinden en ook gewoon naar bed.
        </p>

        <h2>Het Nederlandse spiekbriefje</h2>

        <BlogDataTable
          columns={[
            { key: 'term', label: 'Nederlandse term' },
            { key: 'meaning', label: 'Wat het op de avond betekent' },
          ]}
          rows={[
            { term: 'Oud en nieuw', meaning: 'De avond en de dag erop. Het feest hangt over middernacht heen.' },
            { term: 'Oliebollen', meaning: 'Gefrituurd deeg met krenten. Koop er te veel. Dat is de bedoeling.' },
            { term: 'Appelbeignets', meaning: 'Gefrituurde appelringen. De chique neef. Hetzelfde vet.' },
            { term: 'Sterretje', meaning: 'Legaal als er F1 op de verpakking staat. Nog steeds brandgevaar.' },
            { term: 'Knalerwt', meaning: 'Een klein legaal knalletje. Hard genoeg voor een kat. Geen pijl.' },
            { term: 'Vuurpijl', meaning: 'Consumenten mogen die niet kopen, bewaren of afsteken.' },
            { term: 'Ontheffing', meaning: 'Toestemming van de burgemeester voor een echte vereniging, niet je app.' },
            { term: 'Nieuwjaarsduik', meaning: 'Een georganiseerde plons op 1 januari. Optioneel. Soep erna.' },
            { term: 'Erwtensoep', meaning: 'De beloning voor je belachelijk te maken in zee.' },
            { term: 'Tikkie', meaning: 'Het betaalverzoek voor deeg, drank en de taxi die eerder geboekt had moeten zijn.' },
          ]}
          caption="Woorden die bepalen of middernacht een feest of een probleem is."
        />

        <h2>Wat je nog mag aansteken</h2>

        <p>
          F1 is het kleine spul, en dat mag het hele jaar. Op de verpakking moet F1 staan, plus een Nederlandstalige
          gebruiksaanwijzing, en de tekst dat het geschikt is voor particulier gebruik. Producten met T of P zijn geen
          consumentenvuurwerk (
          <a
            href="https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/vuurwerk/welk-vuurwerk-afsteken"
            target="_blank"
            rel="noreferrer"
          >
            Rijksoverheid
          </a>
          ). Lees de leeftijd en de afstand op de verpakking. Staat er dat het sterretje niet voor de eerstejaars is,
          dan is het niet voor de eerstejaars.
        </p>

        <BlogDataTable
          columns={[
            { key: 'item', label: 'Ding in de gang' },
            { key: 'verdict', label: 'Dit jaar' },
          ]}
          rows={[
            { item: 'Sterretjes', verdict: 'Ja, als er F1 op staat. Buiten, daarna in een emmer water.' },
            { item: 'Knalerwten en knalbonbons', verdict: 'Ja, F1. Klein, scherp, en binnenshuis alsnog een slecht idee.' },
            { item: 'Sierfonteintje', verdict: 'Ja, het kleine soort voor op een taart. Op een bord, niet op het laminaat.' },
            { item: 'Pijlen, cakes, knalvuurwerk', verdict: 'Nee. Niet uit een winkel, een chat, of een winkel over de grens.' },
            { item: 'Een vuurwerkshow', verdict: 'Kijken mag. De show heeft de vergunning. Jij hebt een jas.' },
            { item: 'Carbidschieten', verdict: 'Alleen met een ontheffing voor een lokale vereniging. Geen tuinproject.' },
          ]}
          caption="Legaal lijstje volgens de rijksregels over wat consumenten nog mogen aansteken. F1-voorbeelden zijn sterretjes, knalerwten en sierfonteintjes."
        />

        <h2>Zo draai je de avond</h2>

        <p>
          Bepaal de vorm van de avond voordat iemand met een speaker binnenkomt. Een studentenhuis kan dit goed:
          oliebollen in de middag, een borrel met een gastenlimiet, twaalf minuten sterretjes in de tuin, en een
          bedtijd die 00:40 mag zijn. Wie een hekel aan drukte heeft, mag de deur dichthouden zonder speech. Dat is
          hetzelfde instinct als huisgenoten kiezen die een keuken kunnen delen. Op de{' '}
          <Link href="/about">over ons-pagina</Link> beschrijft Domu Match dat soort klik. Die pagina frituurt het
          deeg niet.
        </p>

        <h3>Drie zinnen, vertaald</h3>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>&quot;Het is traditie.&quot;</strong> Dat was het. De wet veranderde op 1 augustus 2026. Traditie
            ziet er nu uit als bakpapier en een afspeellijst.
          </li>
          <li>
            <strong>&quot;We gaan even naar buiten.&quot;</strong> Prima voor sterretjes en frisse lucht. Geen code
            voor de krat achter de fietsen.
          </li>
          <li>
            <strong>&quot;Blijf anders slapen.&quot;</strong> Dan is het een logé, en daar heeft het huis al een regel
            voor nodig. De <Link href="/blog/overnight-guest-rules-dutch-student-houses">gids voor logees</Link> is de
            langere versie. Voor deze ene nacht volstaan een aantal en een uiterste tijd.
          </li>
        </ul>

        <p>
          Is het huis bijna leeg omdat de rest naar een familiemaaltijd is, dan mogen de avond twee mensen en een
          slechte film zijn, en dat telt. Het stuk over{' '}
          <Link href="/blog/december-empty-house-loneliness-netherlands">thuisblijvers</Link> is er als de stilte geen
          keuze meer voelt. Huisdieren naar binnen. Een legale show verderop is nog steeds een show, en katten lezen
          geen wetten.
        </p>

        <h2>De duik is een ja, een nee, of een misschien</h2>

        <p>
          Op 1 januari is de nieuwjaarsduik landelijk theater. Unox ondersteunt meer dan 150 duiken en heeft het over
          60.000 mensen en 10.000 liter erwtensoep. In Scheveningen gaat het terrein om 10:30 open, de warming-up is
          om 11:30 en de ren de zee in om 12:00. Neem badkleding, een handdoek en warme kleren mee (
          <a href="https://www.unox.nl/acties/nieuwjaarsduik.html" target="_blank" rel="noreferrer">
            Unox
          </a>
          ). Andere plaatsen hebben hun eigen tijd. Check de organisator, want een Facebook-event uit november is hoe
          je een uur te vroeg en te koud op het strand staat.
        </p>

        <p>
          Een nee is een volledig antwoord. De duik is geen loyaliteitstest voor het huis. Wie wil, vertrekt samen,
          het liefst al in zwemkleding als er geen kleedruimte is. Wie een lang ontbijt wil, krijgt een lang ontbijt.
          Soep is in beide gevallen de juiste beloning. Erwtensoep uit een thermos op een winderige boulevard is een
          persoonlijkheid. Erwtensoep van de supermarkt, op de bank met droge sokken, is ook een persoonlijkheid.
        </p>

        <h2>Screenshot dit, en stuur het</h2>

        <ol className="list-decimal pl-6 space-y-2">
          <li>Spreek vandaag een gastenlimiet en een laatste aankomsttijd af, niet om 23:10.</li>
          <li>Wijs aan wie oliebollen en appelbeignets haalt, en wie het Tikkie stuurt.</li>
          <li>Kijk op de gemeentesite voor een show. Een show is het legale vuurwerk.</li>
          <li>Sterretjes alleen als er F1 op staat, met Nederlandse uitleg. Buiten. Emmer water.</li>
          <li>Geen pijlen, cakes, knalvuurwerk of &quot;eentje uit Duitsland&quot;.</li>
          <li>Waarschuw de buren als je mensen verwacht. Hun hond heeft niet op je afspeellijst gestemd.</li>
          <li>De duik op 1 januari is opt-in. Zet de lokale starttijd in de app, of sla hem over.</li>
          <li>Eén persoon blijft helder genoeg om de gang in de gaten te houden tot de laatste gast weg is.</li>
        </ol>

        <p>
          Kopieer, plak, vul de haken in. De{' '}
          <Link href="/blog/group-chats-ground-rules">spelregels voor de groepsapp</Link> blijven gelden: één draad,
          geen debat van 40 berichten over wie de afspeellijst bezit.
        </p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Hoi, oud en nieuw bij ons: geen vuurpijlen, cakes of knalvuurwerk, ook niet &quot;eentje uit Duitsland&quot;.
          F1 mag, sterretjes en knalerwten, buiten, met een emmer water. Max [aantal] gasten, laatste gast weg om
          [tijd]. Oliebollen halen we om [tijd], Tikkie daarna. Nieuwjaarsduik op 1 jan is opt-in, start [tijd] in
          [plaats]. Wie is er, en wie duikt?
        </blockquote>

        <h2>Voor middernacht</h2>

        <p>
          Het beroemde deel van een Nederlandse jaarwisseling was de lucht. Dit jaar is het beroemde deel of je huis
          een goede avond kan geven zonder de straat te laten schrikken. Koop de oliebollen. Beperk de gastenlijst.
          Steek het kleine legale sterretje aan, of steek niets aan. En als de zee op 1 januari roept, ga dan met een
          handdoek en een vluchtplan. Wie haalt de bollen?
        </p>

        <h2>Bronnen</h2>
        <SourceList />
      </div>
    ),
  },
}

export function NewYearsEveStudentHouseArticle() {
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
