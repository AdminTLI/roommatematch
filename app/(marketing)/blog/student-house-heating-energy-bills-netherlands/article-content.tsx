'use client'

import { BlogPostLayout } from '@/components/marketing/blog-post-layout'
import Link from 'next/link'
import { BlogHeroImage } from '@/components/marketing/blog-hero-image'
import { BlogDataTable } from '@/components/marketing/blog-data-table'
import { useApp } from '@/app/providers'

const sources = [
  {
    label:
      'Milieu Centraal. Bespaartips verwarming (19 degrees at home, 15 at night or away, holiday 10 degrees).',
    href: 'https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/bespaartips-verwarming/',
  },
  {
    label: 'Milieu Centraal. Op kamers: energy, all-in rent and small tenant measures.',
    href: 'https://www.milieucentraal.nl/spullen-en-kleding/belangrijke-momenten/op-kamers/',
  },
  {
    label: 'Brandweer. Veilig en warm de winter in (CO alarm placement, 4 November 2026).',
    href: 'https://www.brandweer.nl/nieuws/veilig-en-warm-de-winter-in/',
  },
  {
    label: 'Brandweer. Op kamers en studentenwoningen (smoke alarms, laundry near a heater).',
    href: 'https://www.brandweer.nl/onderwerpen/studenten/',
  },
  {
    label: 'Huurcommissie. Servicekosten voorschot (twice expected costs is too high).',
    href: 'https://www.huurcommissie.nl/support/beleidsboeken/servicekosten/hoofdstuk-4-het-voorschotbedrag-servicekosten',
  },
  {
    label: 'Huurcommissie. Jaarafrekening within six months after the calendar year.',
    href: 'https://www.huurcommissie.nl/support/beleidsboeken/servicekosten/procedureregels',
  },
  {
    label: 'Huurcommissie. Heating defects: report leaks and dead radiator valves.',
    href: 'https://www.huurcommissie.nl/support/onderhoud-en-gebreken-check/gebreken/verwarming',
  },
  {
    label: 'Rijksoverheid. Noodfonds Energie opens for applications 4 January to 7 May 2027.',
    href: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/09/29/noodfonds-energie-gaat-open',
  },
  {
    label: 'Noodfonds Energie. Application window and Situatie Check.',
    href: 'https://www.noodfondsenergie.nl/',
  },
  {
    label: 'DUB. 90 IBB residents compensated after heating failed during renovation (17 December 2026).',
    href: 'https://dub.uu.nl/en/news/90-ibb-residents-compensated-renovation-nuisance',
  },
]

function SourceList() {
  return (
    <>
      {sources.map((s) => (
        <p key={s.href} className="text-sm text-slate-600">
          {s.label}{' '}
          <a href={s.href} target="_blank" rel="noreferrer" className="break-all">
            {s.href}
          </a>
        </p>
      ))}
    </>
  )
}

const content = {
  en: {
    title: 'Student House Heating This Winter',
    excerpt:
      'Set 19 degrees, split the voorschot and check the CO alarm. A winter heating plan for Dutch and international student houses.',
    publishDate: '2026-12-23',
    readTime: '7 min read',
    relatedLinks: [
      {
        title: 'Student Money Stress: Your 2027 Cost Checklist',
        href: '/blog/student-money-stress-2027-cost-checklist-netherlands',
        description: 'Health costs sit next to the energy bill in January.',
      },
      {
        title: 'Group Chat Ground Rules',
        href: '/blog/group-chats-ground-rules',
        description: 'Keep the thermostat debate in one thread.',
      },
      {
        title: 'December Stay-Behind Loneliness for Students',
        href: '/blog/december-empty-house-loneliness-netherlands',
        description: 'If you are the one still in the house over Christmas.',
      },
    ],
    ctaTitle: undefined,
    ctaDescription: undefined,
    ctaHref: undefined,
    ctaText: undefined,
    body: () => (
      <div className="space-y-10">
        <p className="text-lg text-slate-700 leading-relaxed">
          Christmas week is when a Dutch student house shows its heating personality. Half the rooms empty, one person
          stays, and the thermostat becomes a group project nobody booked. Write the house setting down, split the
          energy voorschot, and check the carbon monoxide alarm by the boiler. Here is the winter plan, including
          what to do if the radiators go cold.
        </p>

        <figure>
          <BlogHeroImage
            imageKey="sharedKitchen"
            alt="A shared student kitchen with a table, ready for a house meeting about heating"
            priority
            className="w-full max-h-[28rem] rounded-2xl object-cover"
          />
          <figcaption>The heating talk belongs at the kitchen table, not in a 40-message argument.</figcaption>
        </figure>

        <h2>The thermostat is a house decision</h2>

        <p>
          Milieu Centraal&apos;s winter rule is blunt. At home, keep the thermostat at 19 degrees. At night, and when
          nobody is in, drop it to 15. Heat only the rooms you use, close inside doors, and turn bedroom radiators
          down. One degree lower saves about EUR 170 a year in their worked example. Night setback to 15 saves about
          EUR 60. Leaving the house at 15 for four weekdays saves about EUR 120. Those figures use a long-term gas
          price of EUR 1.37 per cubic metre and a moderately insulated 1970 corner house, so your bill will differ.
          The direction does not (
          <a
            href="https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/bespaartips-verwarming/"
            target="_blank"
            rel="noreferrer"
          >
            Milieu Centraal
          </a>
          ).
        </p>

        <h3>If you grew up with 22 degrees</h3>

        <p>
          Nineteen can feel like a dare. Put on a jumper, use a blanket on the sofa, and heat the living room you
          actually sit in. Floor heating and a fully electric heat pump stay at 17 or 18, because they recover slowly.
          If the whole house leaves for a few days, Milieu Centraal says 10 degrees, radiator valves open, inside
          doors open, and the boiler comfort setting for hot water off.
        </p>

        <h3>If 19 already feels Dutch</h3>

        <p>
          You still need a house rule, because one person who likes 23 will quietly win every evening. Write the
          numbers down. Tenants may usually add draught strips, radiator foil and LED lamps, then put the room back
          when they leave (
          <a
            href="https://www.milieucentraal.nl/spullen-en-kleding/belangrijke-momenten/op-kamers/"
            target="_blank"
            rel="noreferrer"
          >
            Milieu Centraal
          </a>
          ). All-in rent does not make waste free. Lower use can keep later energy costs down for the whole house.
        </p>

        <h2>The Dutch cheat-sheet</h2>

        <BlogDataTable
          columns={[
            { key: 'term', label: 'Dutch term' },
            { key: 'meaning', label: 'What it means in a student house' },
          ]}
          rows={[
            { term: 'Thermostaat', meaning: 'The box that sets the living-room temperature. Agree one number.' },
            { term: 'Cv-ketel', meaning: 'The gas boiler. If it sits in a cupboard, that cupboard needs a CO alarm.' },
            { term: 'Radiatorknop', meaning: 'The valve on each radiator. Close rooms you are not using.' },
            { term: 'Voorschot', meaning: 'The monthly advance for energy or service costs. Not the final bill.' },
            { term: 'Servicekosten', meaning: 'Costs the landlord recharges, such as shared heating. No profit allowed.' },
            { term: 'Jaarafrekening', meaning: 'The yearly settlement. Due within six months after the calendar year.' },
            { term: 'All-in huur', meaning: 'One rent figure that already includes a gas, water and power advance.' },
            { term: 'Koolmonoxide', meaning: 'CO. Invisible, odourless, and produced by incomplete combustion.' },
            { term: 'Gebrek', meaning: 'A defect the landlord must fix, such as a radiator that cannot heat the room.' },
            { term: 'Noodfonds Energie', meaning: 'The energy emergency fund. Applications run 4 January to 7 May 2027.' },
          ]}
          caption="Words that decide whether winter is a jumper or a surprise bill."
        />

        <h2>Who pays for the heat</h2>

        <p>
          Read the contract before the January bill arrives. The{' '}
          <Link href="/rent-calculator">rent calculator</Link> helps with the rent figure. Energy is often a second
          number hiding under servicekosten or a shared supplier account.
        </p>

        <BlogDataTable
          columns={[
            { key: 'setup', label: 'Setup' },
            { key: 'who', label: 'Who pays, and what to check' },
          ]}
          rows={[
            {
              setup: 'All-in rent',
              who: 'One monthly amount includes an energy advance. Ask for the yearly settlement and the split.',
            },
            {
              setup: 'Servicekosten voorschot',
              who: 'You pay an advance. The landlord must settle actual costs, with no profit, within six months after the year.',
            },
            {
              setup: 'Own energy contract',
              who: 'The house pays the supplier. Agree whose name is on the contract and how Tikkies work.',
            },
            {
              setup: 'Blokverwarming',
              who: 'Shared building heat. The landlord or heat company bills it. Students can still check Noodfonds rules.',
            },
          ]}
          caption="Most Dutch student houses use one of these four energy setups. Check the contract, then the last jaarafrekening."
        />

        <p>
          The Huurcommissie treats a service-cost advance as too high if it is at least twice the expected monthly
          costs. A tenant can ask the Huurcommissie to test that advance. The yearly settlement for 2026 must reach
          you by 30 June 2027, split by cost type, with the sharing key written down (
          <a
            href="https://www.huurcommissie.nl/support/beleidsboeken/servicekosten/procedureregels"
            target="_blank"
            rel="noreferrer"
          >
            Huurcommissie
          </a>
          ). If last year&apos;s paper never arrived, ask for it in writing this week.
        </p>

        <h2>When the radiators stay cold</h2>

        <p>
          A leaking radiator, or a valve that no longer heats the room, can be a defect the landlord must repair.
          Report it in writing and keep photos (
          <a
            href="https://www.huurcommissie.nl/support/onderhoud-en-gebreken-check/gebreken/verwarming"
            target="_blank"
            rel="noreferrer"
          >
            Huurcommissie
          </a>
          ). This month, about 90 residents of Utrecht&apos;s IBB complex sat without heating during delayed window
          work. SSH handed out electric heaters, then said compensation would follow. Heating on the first block was
          due back by 19 December (
          <a
            href="https://dub.uu.nl/en/news/90-ibb-residents-compensated-renovation-nuisance"
            target="_blank"
            rel="noreferrer"
          >
            DUB
          </a>
          ). Electric heaters that trip the fuse are a stopgap.
        </p>

        <p>
          Copy this to the landlord, fill the brackets, and send it from the person named on the contract.
        </p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Beste [naam verhuurder], de verwarming op [adres], kamer/huis [nummer], werkt sinds [datum] niet. De
          radiatoren blijven koud / de ketel slaat af. Graag herstel binnen [aantal] dagen, en een tijdelijke veilige
          oplossing tot die tijd. Foto&apos;s zitten bij deze mail. Met vriendelijke groet, [naam], [telefoon].
          <br />
          <br />
          English: Dear [landlord], heating at [address] has not worked since [date]. Please repair it within [number]
          days and provide a safe temporary solution until then. Photos attached. Kind regards, [name], [phone].
        </blockquote>

        <h2>Carbon monoxide is not a vibe</h2>

        <p>
          CO comes from incomplete burning in a boiler, geyser, gas heater or wood stove. You cannot see, smell or
          taste it. Headache, dizziness, nausea and sleepiness can look like flu. The fire service wants a CO alarm
          in every room with a combustion appliance, on the ceiling, 1 to 3 metres from the appliance and at least 30
          centimetres from the wall. Ventilate with a grille or a window on a latch, even in December. Have the
          boiler checked once a year by a certified installer (
          <a href="https://www.brandweer.nl/nieuws/veilig-en-warm-de-winter-in/" target="_blank" rel="noreferrer">
            Brandweer
          </a>
          ). If you suspect CO, go outside and call 112.
        </p>

        <p>
          Student houses also burn in ordinary ways. The fire service wants smoke alarms in shared rooms, bedrooms,
          corridors and stairs, extinguishers on each floor, and a clear escape route. Do not dry laundry next to a
          heater. Do not daisy-chain extension leads. Close doors at night (
          <a href="https://www.brandweer.nl/onderwerpen/studenten/" target="_blank" rel="noreferrer">
            Brandweer
          </a>
          ). Test the alarms this week, while people are still home.
        </p>

        <h2>January money: the energy fund</h2>

        <p>
          From January, grid tariffs rise, and the government says energy bills will follow. Noodfonds Energie takes
          applications from 4 January to 7 May 2027. Students and households on blokverwarming can apply. Payouts run
          from EUR 120 to EUR 1,800, usually settled across the energy bill over 12 months. Eligibility depends on
          2025 household income and how large a share of that income went to energy. Use the Situatie Check on
          noodfondsenergie.nl before you assume a yes or a no (
          <a
            href="https://www.rijksoverheid.nl/actueel/nieuws/2026/09/29/noodfonds-energie-gaat-open"
            target="_blank"
            rel="noreferrer"
          >
            Rijksoverheid
          </a>
          ). The 2027 health-cost checklist sits next to this bill in the{' '}
          <Link href="/blog/student-money-stress-2027-cost-checklist-netherlands">money stress piece</Link>.
        </p>

        <p>
          International students often meet the Dutch winter through the house, not the lecture hall. Campus pages on{' '}
          <Link href="/universities">universities</Link> help with arrival admin. They will not set your thermostat.
          If you stay while others go home, the{' '}
          <Link href="/blog/december-empty-house-loneliness-netherlands">stay-behind guide</Link> is the other half of
          that week. The <Link href="/about">about page</Link> is where Domu Match describes housemate fit. It will
          not bleed the radiators.
        </p>

        <h2>Screenshot this, then send it</h2>

        <ol className="list-decimal pl-6 space-y-2">
          <li>Write the house setting: 19 when people are in, 15 at night and when the house is empty.</li>
          <li>Name who may change the thermostat, and where the boiler manual lives.</li>
          <li>Close unused rooms. Bedroom radiators down. Inside doors shut.</li>
          <li>If everyone leaves: 10 degrees, valves open, inside doors open, hot-water comfort off.</li>
          <li>Find the energy setup: all-in, voorschot, own contract, or blokverwarming.</li>
          <li>Ask for last year&apos;s jaarafrekening if you have never seen one.</li>
          <li>Test smoke alarms. Hang or test a CO alarm by the boiler or geyser.</li>
          <li>If heat fails, mail the landlord the same day. Keep photos.</li>
          <li>From 4 January, run the Noodfonds Situatie Check if income is low and energy takes a large share.</li>
        </ol>

        <p>
          Then paste this in the house chat. The{' '}
          <Link href="/blog/group-chats-ground-rules">group chat rules</Link> still apply: one thread, one decision.
        </p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Hoi, winterstand: 19 graden als er iemand is, 15 &apos;s nachts en als het huis leeg is. Slaapkamers lager.
          Deuren dicht. Wie weg is met kerst: 10 graden, kranen open, comfortstand uit. CO-melder bij de ketel checken
          we [dag]. Voorschot/jaarafrekening: [naam] zoekt de laatste afrekening. Wie blijft er deze week, en wie zet
          de thermostaat terug als die op 23 staat?
          <br />
          <br />
          English: Winter setting: 19 when someone is in, 15 at night and when the house is empty. Bedrooms lower.
          Doors shut. If you leave for Christmas: 10 degrees, valves open, comfort setting off. We check the CO alarm
          by the boiler on [day]. [Name] finds the last energy settlement. Who is here this week, and who turns it
          back if it is sitting on 23?
        </blockquote>

        <h2>Before the house empties</h2>

        <p>
          Winter in a Dutch student house is a jumper, a closed door, and a number on a wall. Agree the number before
          the last person leaves for Christmas. Check the alarm by the boiler. If the radiators stay cold, write it
          down the same day. Who in your house is on thermostat duty this week?
        </p>

        <h2>Sources</h2>
        <SourceList />
      </div>
    ),
  },
  nl: {
    title: 'Verwarming in het studentenhuis deze winter',
    excerpt:
      'Zet 19 graden, verdeel het voorschot en check de CO-melder. Een winterplan voor Nederlandse en internationale studentenhuizen.',
    publishDate: '2026-12-23',
    readTime: '7 min lezen',
    relatedLinks: [
      {
        title: 'Geldstress bij studenten: checklist voor 2027',
        href: '/blog/student-money-stress-2027-cost-checklist-netherlands',
        description: 'Zorgkosten staan in januari naast de energierekening.',
      },
      {
        title: 'Spelregels voor de huisgroepsapp',
        href: '/blog/group-chats-ground-rules',
        description: 'Houd het thermostaatdebat in één draad.',
      },
      {
        title: 'December-thuisblijvers: eenzaamheid in het lege huis',
        href: '/blog/december-empty-house-loneliness-netherlands',
        description: 'Als jij degene bent die met kerst blijft.',
      },
    ],
    ctaTitle: undefined,
    ctaDescription: undefined,
    ctaHref: undefined,
    ctaText: undefined,
    body: () => (
      <div className="space-y-10">
        <p className="text-lg text-slate-700 leading-relaxed">
          In de kerstweek laat een studentenhuis zijn verwarmingskarakter zien. De helft van de kamers is leeg, één
          iemand blijft, en de thermostaat wordt een groepsproject dat niemand in de agenda zette. Wat helpt: een
          vastgelegde huisstand, een heldere verdeling van het energievoorschot, en een check of er bij de ketel een
          werkende koolmonoxidemelder hangt. Dit is het winterplan, inclusief wat je doet als de radiatoren koud
          blijven.
        </p>

        <figure>
          <BlogHeroImage
            imageKey="sharedKitchen"
            alt="Een gedeelde studentenkeuken met tafel, klaar voor een huisoverleg over de verwarming"
            priority
            className="w-full max-h-[28rem] rounded-2xl object-cover"
          />
          <figcaption>Het verwarmingsgesprek hoort aan de keukentafel, niet in een ruzie van 40 berichten.</figcaption>
        </figure>

        <h2>De thermostaat is een huisbesluit</h2>

        <p>
          De winterregel van Milieu Centraal is kort. Thuis: 19 graden. &apos;s Nachts, en als er niemand is: 15.
          Verwarm alleen de kamers die je gebruikt, doe binnendeuren dicht, en zet slaapkamerradiatoren lager. Eén
          graad lager scheelt in hun rekenvoorbeeld zo&apos;n 170 euro per jaar. Nachtverlaging naar 15 scheelt
          zo&apos;n 60 euro. Overdag 15 graden op vier werkdagen scheelt zo&apos;n 120 euro. Die bedragen rekenen met
          een langetermijngasprijs van 1,37 euro per kuub en een matig geïsoleerd hoekhuis uit 1970. Jouw rekening
          wijkt af. De richting niet (
          <a
            href="https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/bespaartips-verwarming/"
            target="_blank"
            rel="noreferrer"
          >
            Milieu Centraal
          </a>
          ).
        </p>

        <h3>Als je met 22 graden bent opgegroeid</h3>

        <p>
          Negentien kan als een uitdaging voelen. Trek een trui aan, leg een deken op de bank, en verwarm de woonkamer
          waar je echt zit. Vloerverwarming en een volledig elektrische warmtepomp zijn de uitzondering: laat die op
          17 of 18, anders duurt opwarmen te lang. Gaat het hele huis een paar dagen weg, dan zegt Milieu Centraal 10
          graden, radiatorkranen open, binnendeuren open, en de comfortstand voor warm water uit.
        </p>

        <h3>Als 19 al Nederlands voelt</h3>

        <p>
          Je hebt nog steeds een huisregel nodig, want wie 23 fijn vindt wint anders elke avond in stilte. Schrijf de
          getallen op. Een klokthermostaat helpt als iemand hem echt programmeert. Als huurder mag je meestal
          tochtstrips, radiatorfolie en ledlampen plaatsen, en de kamer bij vertrek terugzetten (
          <a
            href="https://www.milieucentraal.nl/spullen-en-kleding/belangrijke-momenten/op-kamers/"
            target="_blank"
            rel="noreferrer"
          >
            Milieu Centraal
          </a>
          ). All-in huur maakt verspilling niet gratis. Minder verbruik kan latere energiekosten voor het hele huis
          drukken.
        </p>

        <h2>Het Nederlandse spiekbriefje</h2>

        <BlogDataTable
          columns={[
            { key: 'term', label: 'Nederlandse term' },
            { key: 'meaning', label: 'Wat het in een studentenhuis betekent' },
          ]}
          rows={[
            { term: 'Thermostaat', meaning: 'Het kastje voor de woonkamertemperatuur. Spreek één getal af.' },
            { term: 'Cv-ketel', meaning: 'De gasketel. Hangt die in een kast, dan hoort daar een CO-melder.' },
            { term: 'Radiatorknop', meaning: 'De kraan op elke radiator. Draai kamers dicht waar je niet bent.' },
            { term: 'Voorschot', meaning: 'Het maandelijkse voorschot voor energie of servicekosten. Niet de eindafrekening.' },
            { term: 'Servicekosten', meaning: 'Kosten die de verhuurder doorberekent, zoals gedeelde warmte. Geen winst.' },
            { term: 'Jaarafrekening', meaning: 'De jaarlijkse verrekening. Binnen zes maanden na het kalenderjaar.' },
            { term: 'All-in huur', meaning: 'Eén huurbedrag waarin al een voorschot voor gas, water en stroom zit.' },
            { term: 'Koolmonoxide', meaning: 'CO. Onzichtbaar, reukloos, en het gevolg van onvolledige verbranding.' },
            { term: 'Gebrek', meaning: 'Een mankement dat de verhuurder moet herstellen, zoals een radiator die niet warm wordt.' },
            { term: 'Noodfonds Energie', meaning: 'Het noodfonds. Aanvragen kan van 4 januari tot en met 7 mei 2027.' },
          ]}
          caption="Woorden die bepalen of de winter een trui of een verrassingsrekening is."
        />

        <h2>Wie de warmte betaalt</h2>

        <p>
          Drie of vier opzetten dekken de meeste studentenhuizen. Lees het contract voordat de januarirekening komt.
          De <Link href="/rent-calculator">huurcalculator</Link> helpt bij het huurbedrag. Energie is vaak een tweede
          getal, verstopt onder servicekosten of een gedeeld leverancierscontract.
        </p>

        <BlogDataTable
          columns={[
            { key: 'setup', label: 'Opzet' },
            { key: 'who', label: 'Wie betaalt, en wat je checkt' },
          ]}
          rows={[
            {
              setup: 'All-in huur',
              who: 'Eén maandbedrag inclusief energievoorschot. Vraag de jaarafrekening en de verdeelsleutel.',
            },
            {
              setup: 'Voorschot servicekosten',
              who: 'Je betaalt vooruit. De verhuurder rekent werkelijke kosten af, zonder winst, binnen zes maanden na het jaar.',
            },
            {
              setup: 'Eigen energiecontract',
              who: 'Het huis betaalt de leverancier. Spreek af op wiens naam het contract staat en hoe Tikkies lopen.',
            },
            {
              setup: 'Blokverwarming',
              who: 'Gedeelde gebouwwarmte. Verhuurder of warmtebedrijf rekent af. Studenten kunnen nog Noodfonds-regels checken.',
            },
          ]}
          caption="De meeste studentenhuizen gebruiken een van deze vier energie-opzetten. Check het contract, daarna de laatste jaarafrekening."
        />

        <p>
          De Huurcommissie vindt een voorschot te hoog als het minstens twee keer de verwachte maandkosten is. Een
          huurder kan dat voorschot laten toetsen. De jaarafrekening over 2026 moet uiterlijk 30 juni 2027 binnen
          zijn, uitgesplitst naar kostensoort, met de verdeelsleutel erbij (
          <a
            href="https://www.huurcommissie.nl/support/beleidsboeken/servicekosten/procedureregels"
            target="_blank"
            rel="noreferrer"
          >
            Huurcommissie
          </a>
          ). Kwam het papier van vorig jaar nooit, vraag er deze week schriftelijk om.
        </p>

        <h2>Als de radiatoren koud blijven</h2>

        <p>
          Een lekkende radiator, of een kraan waardoor de kamer niet meer warm wordt, kan een gebrek zijn dat de
          verhuurder moet herstellen. Meld het schriftelijk en bewaar foto&apos;s (
          <a
            href="https://www.huurcommissie.nl/support/onderhoud-en-gebreken-check/gebreken/verwarming"
            target="_blank"
            rel="noreferrer"
          >
            Huurcommissie
          </a>
          ). Deze maand zaten zo&apos;n 90 bewoners van het Utrechtse IBB-complex zonder verwarming door uitgelopen
          kozijnwerk. SSH deelde elektrische kacheltjes uit en zei dat er compensatie volgt. De verwarming in het
          eerste blok zou uiterlijk 19 december terug zijn (
          <a
            href="https://dub.uu.nl/en/news/90-ibb-residents-compensated-renovation-nuisance"
            target="_blank"
            rel="noreferrer"
          >
            DUB
          </a>
          ). Elektrische kachels die de stoppen laten springen zijn een noodverband. Geen verwarmingssysteem.
        </p>

        <p>Kopieer dit naar de verhuurder, vul de haken in, en verstuur het vanaf wie op het contract staat.</p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Beste [naam verhuurder], de verwarming op [adres], kamer/huis [nummer], werkt sinds [datum] niet. De
          radiatoren blijven koud / de ketel slaat af. Graag herstel binnen [aantal] dagen, en een tijdelijke veilige
          oplossing tot die tijd. Foto&apos;s zitten bij deze mail. Met vriendelijke groet, [naam], [telefoon].
        </blockquote>

        <h2>Koolmonoxide is geen sfeer</h2>

        <p>
          CO ontstaat bij onvolledige verbranding in een ketel, geiser, gaskachel of houtkachel. Je ziet, ruikt of
          proeft het niet. Hoofdpijn, duizeligheid, misselijkheid en slaperigheid kunnen op griep lijken. De brandweer
          wil een CO-melder in elke ruimte met een verbrandingstoestel, aan het plafond, op 1 tot 3 meter van het
          toestel en minstens 30 centimeter van de muur. Ventileer met een rooster of een raam op een kier, ook in
          december. Laat de ketel eens per jaar nakijken door een gecertificeerd installateur (
          <a href="https://www.brandweer.nl/nieuws/veilig-en-warm-de-winter-in/" target="_blank" rel="noreferrer">
            Brandweer
          </a>
          ). Vermoed je CO, ga naar buiten en bel 112.
        </p>

        <p>
          Studentenhuizen branden ook op gewone manieren. De brandweer wil rookmelders in gezamenlijke ruimtes,
          kamers, gangen en het trappenhuis, blusmiddelen op elke verdieping, en een vrije vluchtroute. Hang was niet
          bij een kachel. Koppel geen verlengsnoeren aan elkaar. Doe &apos;s nachts deuren dicht (
          <a href="https://www.brandweer.nl/onderwerpen/studenten/" target="_blank" rel="noreferrer">
            Brandweer
          </a>
          ). Test de melders deze week, nu er nog mensen thuis zijn.
        </p>

        <h2>Januarigeld: het noodfonds</h2>

        <p>
          Vanaf januari gaan de nettarieven omhoog, en volgens de overheid volgt de energierekening. Noodfonds Energie
          neemt aanvragen aan van 4 januari tot en met 7 mei 2027. Studenten en huishoudens met blokverwarming kunnen
          aanvragen. De tegemoetkoming loopt van 120 tot 1.800 euro, meestal in 12 maanden verrekend met de
          energierekening. Of je in aanmerking komt, hangt af van het huishoudinkomen in 2025 en welk deel daarvan
          naar energie ging. Doe de Situatie Check op noodfondsenergie.nl voordat je een ja of een nee aanneemt (
          <a
            href="https://www.rijksoverheid.nl/actueel/nieuws/2026/09/29/noodfonds-energie-gaat-open"
            target="_blank"
            rel="noreferrer"
          >
            Rijksoverheid
          </a>
          ). De zorgkosten-checklist voor 2027 staat naast deze rekening in het stuk over{' '}
          <Link href="/blog/student-money-stress-2027-cost-checklist-netherlands">geldstress</Link>.
        </p>

        <p>
          Internationale studenten ontmoeten de Nederlandse winter vaak via het huis, niet via het college. Campuspagina&apos;s
          op <Link href="/universities">universiteiten</Link> helpen bij aankomstadministratie. Die zetten je
          thermostaat niet. Blijf je terwijl anderen naar huis gaan, dan kan de stilte een keuze of een last zijn. De{' '}
          <Link href="/blog/december-empty-house-loneliness-netherlands">gids voor thuisblijvers</Link> is de andere
          helft van die week. Mensen matchen die een keuken kunnen delen is een ander vraagstuk. Op de{' '}
          <Link href="/about">over ons-pagina</Link> beschrijft Domu Match dat soort klik. Die pagina ontlucht de
          radiatoren niet.
        </p>

        <h2>Screenshot dit, en stuur het</h2>

        <ol className="list-decimal pl-6 space-y-2">
          <li>Schrijf de huisstand op: 19 als er iemand is, 15 &apos;s nachts en als het huis leeg is.</li>
          <li>Wijs aan wie de thermostaat mag verzetten, en waar de ketelhandleiding ligt.</li>
          <li>Doe ongebruikte kamers dicht. Slaapkamerradiatoren lager. Binnendeuren dicht.</li>
          <li>Gaat iedereen weg: 10 graden, kranen open, binnendeuren open, comfortstand warm water uit.</li>
          <li>Zoek de energie-opzet: all-in, voorschot, eigen contract, of blokverwarming.</li>
          <li>Vraag de jaarafrekening van vorig jaar als je die nooit hebt gezien.</li>
          <li>Test rookmelders. Hang of test een CO-melder bij de ketel of geiser.</li>
          <li>Werkt de warmte niet, mail de verhuurder dezelfde dag. Bewaar foto&apos;s.</li>
          <li>Doe vanaf 4 januari de Noodfonds Situatie Check als het inkomen laag is en energie een groot deel opslokt.</li>
        </ol>

        <p>
          Plak daarna dit in de huisapp. De{' '}
          <Link href="/blog/group-chats-ground-rules">spelregels voor de groepsapp</Link> blijven gelden: één draad,
          één besluit.
        </p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Hoi, winterstand: 19 graden als er iemand is, 15 &apos;s nachts en als het huis leeg is. Slaapkamers lager.
          Deuren dicht. Wie weg is met kerst: 10 graden, kranen open, comfortstand uit. CO-melder bij de ketel checken
          we [dag]. Voorschot/jaarafrekening: [naam] zoekt de laatste afrekening. Wie blijft er deze week, en wie zet
          de thermostaat terug als die op 23 staat?
        </blockquote>

        <h2>Voordat het huis leegloopt</h2>

        <p>
          Winter in een studentenhuis is een trui, een dichte deur, en een getal aan de muur. Spreek het getal af
          voordat de laatste persoon met kerst vertrekt. Check de melder bij de ketel. Vraag de afrekening die je
          nooit zag. En blijven de radiatoren koud, schrijf het dezelfde dag op. Wie heeft bij jullie deze week
          thermostaatdienst?
        </p>

        <h2>Bronnen</h2>
        <SourceList />
      </div>
    ),
  },
}

export function StudentHouseHeatingArticle() {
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
