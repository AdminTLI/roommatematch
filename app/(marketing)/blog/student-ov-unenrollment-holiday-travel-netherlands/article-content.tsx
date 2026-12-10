'use client'

import { BlogPostLayout } from '@/components/marketing/blog-post-layout'
import Link from 'next/link'
import { BlogHeroImage } from '@/components/marketing/blog-hero-image'
import { BlogDataTable } from '@/components/marketing/blog-data-table'
import { useApp } from '@/app/providers'

const sources = [
  {
    label:
      'OOG Groningen. Rechtszaak: studenten-OV vervalt bij uitschrijving, niet op de datum die je bij DUO aangeeft (8 December 2026).',
    href: 'https://www.oogtv.nl/2026/12/oud-studenten-rug-vangen-bot-bij-rechter-studenten-ov-vervalt-bij-uitschrijving-niet-op-datum-die-jij-aangeeft-bij-duo/',
  },
  {
    label:
      'Juristi.nl. Summary of ECLI:NL:RBNNE:2026:5318, Rechtbank Noord-Nederland, 4 December 2026 (case LEE 25/2089).',
    href: 'https://juristi.nl/uitspraken/ecli-nl-rbnne-2026-5318/',
  },
  {
    label: 'DUO. Studentenreisproduct stopzetten.',
    href: 'https://www.duo.nl/particulier/studentenreisproduct-stopzetten.jsp',
  },
  {
    label: 'DUO. Wat is een ov-schuld.',
    href: 'https://www.duo.nl/particulier/ov-schuld-terugbetalen/',
  },
  {
    label: 'DUO. Wanneer vrij reizen.',
    href: 'https://www.duo.nl/particulier/ov-en-reizen/wanneer-reizen.jsp',
  },
  {
    label: 'DUO. Wat is het studentenreisproduct (prestatiebeurs amounts).',
    href: 'https://www.duo.nl/particulier/ov-en-reizen/',
  },
  {
    label: 'DUO. Betalingsregeling ov-schuld.',
    href: 'https://www.duo.nl/particulier/ov-schuld-terugbetalen/betalingsregeling.jsp',
  },
  {
    label: '9292. Dienstregeling tijdens de feestdagen en kerstvakantie (page updated 17 November 2026).',
    href: 'https://9292.nl/actueel/dienstregeling-kerstvakantie/',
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
    title: 'Your Student OV Ends at Unenrollment',
    excerpt:
      'A Groningen court says your student OV ends when you unenroll, not on the date in a DUO letter. Holiday trains, 2026 debt amounts and a stop checklist.',
    publishDate: '2026-12-10',
    readTime: '8 min read',
    relatedLinks: [
      {
        title: 'December Stay-Behind Loneliness for Students',
        href: '/blog/december-empty-house-loneliness-netherlands',
        description: 'For the housemates who are not on a train this Christmas.',
      },
      {
        title: 'Student Money Stress: Your 2027 Cost Checklist',
        href: '/blog/student-money-stress-2027-cost-checklist-netherlands',
        description: 'January bills that show up after the holiday trip.',
      },
      {
        title: 'Universities in the Netherlands',
        href: '/universities',
        description: 'Find your institution before you email the student desk.',
      },
    ],
    ctaTitle: undefined,
    ctaDescription: undefined,
    ctaHref: undefined,
    ctaText: undefined,
    body: () => (
      <div className="space-y-10">
        <p className="text-lg text-slate-700 leading-relaxed">
          On 4 December 2026 the Groningen court held that two former RUG students lost the studentenreisproduct when
          the university unenrolled them. A later DUO date did not extend it. One debt, €464.94, stayed. Line up your
          uitschrijfdatum, the first day you may no longer tap in, and a train that is actually running.
        </p>

        <figure>
          <BlogHeroImage
            imageKey="studentsCollaborating"
            alt="Students gathered around a laptop, working together at a shared table"
            priority
          />
          <figcaption>
            The product sits on your own OV-chipkaart.
          </figcaption>
        </figure>

        <h2>What the court decided</h2>

        <p>
          In LEE 25/2089 the student was unenrolled on 31 December 2024, so the right ended on 1 January 2025. He gave
          DUO a wrong stop date on 3 February. The 20 February letter repeated 1 March. The court kept €464.94 for the
          second half of January and both halves of February (
          <a href="https://juristi.nl/uitspraken/ecli-nl-rbnne-2026-5318/" target="_blank" rel="noreferrer">
            ECLI:NL:RBNNE:2026:5318
          </a>
          ).
        </p>

        <p>
          The second student, unenrolled in January 2025, had no right from 1 February and still rode to Schiphol on
          23 February. The debt stood. The court returned the €53 fee because the objection decision had wrong dates.
          Those letters repeated dates the students had typed, before DUO checked the university (
          <a
            href="https://www.oogtv.nl/2026/12/oud-studenten-rug-vangen-bot-bij-rechter-studenten-ov-vervalt-bij-uitschrijving-niet-op-datum-die-jij-aangeeft-bij-duo/"
            target="_blank"
            rel="noreferrer"
          >
            OOG Groningen
          </a>
          ).
        </p>

        <h3>If you are still enrolled</h3>

        <p>
          You can travel. The holiday risk is the timetable and the feestdag fare. In Mijn DUO, note whether you have a
          week or weekend product. The check-in time sets the price.
        </p>

        <h3>If you are finishing, pausing or switching</h3>

        <p>
          Ask the institution for the uitschrijfdatum.{' '}
          <a href="https://www.duo.nl/particulier/studentenreisproduct-stopzetten.jsp" target="_blank" rel="noreferrer">
            DUO
          </a>{' '}
          says unenrollment on the 1st ends the right that month. A later date keeps it until the next month. Example:
          30 July means no product travel from 1 August, and a machine stop by 10 August. A thesis hand-in can set the
          date. If it looks wrong, call the desk.
        </p>

        <p>
          Stop the card at a station ophaalautomaat: &quot;Stopzetten producten&quot;, then
          &quot;Studentenreisproduct&quot;, then &quot;Tonen&quot;. You may not travel from
          the 1st of the first month without rights, even before the 10th. Lost card: +31 85 110 99 88.
        </p>

        <h2>The Dutch cheat-sheet</h2>

        <BlogDataTable
          columns={[
            { key: 'term', label: 'Dutch term' },
            { key: 'meaning', label: 'What it means on a travel day' },
          ]}
          rows={[
            { term: 'Studentenreisproduct', meaning: 'Product on your own OV-chipkaart. It does not stop itself.' },
            { term: 'Weekabonnement', meaning: 'Free on weekdays. Discount fare on a DUO feestdag.' },
            { term: 'Weekendabonnement', meaning: 'Free at weekends and on DUO feestdagen.' },
            { term: 'Uitschrijven', meaning: 'The school end date. This date ends the right to travel.' },
            { term: 'Ophaalautomaat', meaning: 'Station machine where you stop the product.' },
            { term: 'OV-schuld', meaning: 'Debt for travel after the right ends. Not your student loan.' },
            { term: 'Feestdag', meaning: 'On DUO\'s list. 25 December 2026 is on it. 26 December is not.' },
            { term: 'Saldo', meaning: 'Money on the card. Discount days need it.' },
            { term: 'Mijn DUO', meaning: 'Shows the product. A letter can repeat a date you typed.' },
          ]}
          caption="Terms that decide whether a December trip is free, discounted or a debt."
        />

        <h2>What an OV-schuld costs in 2026</h2>

        <p>
          In the first month after the right ends, the debt is €96.09 per half month. After that it is €192.21 per half
          month. The 2025 rates were €92.98 and €185.98, which is how three half months became €464.94. The higher rate
          follows the calendar. A later month of travel is not a fresh &quot;first month&quot; (
          <a href="https://www.duo.nl/particulier/ov-schuld-terugbetalen/" target="_blank" rel="noreferrer">
            DUO
          </a>
          ).
        </p>

        <p>
          Right ending 1 January 2027: both January halves are €192.18, and a February half adds €192.21. HBO and
          university also book it as a prestatiebeurs (€110.95 in 2026, €115.15 in 2027), a loan that becomes a gift
          with a diploma within 10 years. To save months, stop the product and student finance on the 1st (
          <a href="https://www.duo.nl/particulier/ov-en-reizen/" target="_blank" rel="noreferrer">
            DUO
          </a>
          ). A debt letter needs that same stop, then a Mijn DUO plan before the due date: direct debit, no student
          finance, at least €45. Plans are 0% through December 2026 (
          <a
            href="https://www.duo.nl/particulier/ov-schuld-terugbetalen/betalingsregeling.jsp"
            target="_blank"
            rel="noreferrer"
          >
            DUO
          </a>
          ).
        </p>

        <h2>The holiday timetable, day by day</h2>

        <p>
          <a href="https://9292.nl/actueel/dienstregeling-kerstvakantie/" target="_blank" rel="noreferrer">
            9292
          </a>{' '}
          says a new national timetable starts on 13 December 2026. From 19 December through 4 January, most operators
          run a thinner service and weekdays look like weekends. When you are not traveling free, the discount is 40%
          on the train and 34% on bus, tram, metro and waterbus (
          <a href="https://www.duo.nl/particulier/ov-en-reizen/wanneer-reizen.jsp" target="_blank" rel="noreferrer">
            DUO
          </a>
          ).
        </p>

        <BlogDataTable
          columns={[
            { key: 'day', label: 'Day' },
            { key: 'trains', label: 'Trains' },
            { key: 'week', label: 'Week product' },
            { key: 'weekend', label: 'Weekend product' },
          ]}
          rows={[
            { day: 'Thu 24 Dec', trains: 'Reduced holiday service', week: 'Free', weekend: 'Full fare until 09:00' },
            { day: 'Fri 25 Dec', trains: 'Sunday timetable', week: 'Discount, not free', weekend: 'Free from 04:00' },
            { day: 'Sat 26 Dec', trains: 'Sunday timetable', week: 'Discount after 04:00', weekend: 'Free' },
            { day: 'Thu 31 Dec', trains: 'Most services stop around 20:00', week: 'Free, if a train runs', weekend: 'Full fare until 09:00' },
            { day: 'Fri 1 Jan', trains: 'NS mostly from 10:00', week: 'Discount, not free', weekend: 'Free from 04:00' },
          ]}
          caption="Fares follow DUO's 2026-2027 feestdag list. Trains follow 9292. Schiphol-Amsterdam runs until 22:00 on 31 December."
        />

        <h3>The week-subscription surprise</h3>

        <p>
          A normal Friday is free on a week product. Friday 25 December is on DUO&apos;s feestdag list, so the week
          product is discount-only from 04:00 until 04:00 Saturday. Load saldo. Saturday 26 December is a Sunday
          timetable at 9292 and is not a 2026 DUO feestdag: discount after 04:00 on a week product, free on a weekend
          product. Thursday 24 December stays free on a week product if the train is still there.
        </p>

        <p>
          On 31 December a week product is free, and most services stop around 20:00. Night trains and some night buses
          run after midnight. Schiphol-Amsterdam continues until 22:00. On 1 January the week product is discount-only,
          the weekend product is free from 04:00, and most NS           trains start around 10:00.
        </p>

        <h2>Dutch students and international students</h2>

        <p>
          If Mijn DUO shows a product, these rules apply whether you grew up in Groningen or arrived in September. The
          nationality conditions match student finance. No product on the screen means a normal ticket. The timetable,
          and the question of who is actually home, still apply.
        </p>

        <p>
          Do not borrow a card. DUO does let three companions ride along at a daluren discount. Check NS for the hours.
        </p>

        <p>
          Tell the house your dates. The{' '}
          <Link href="/blog/december-empty-house-loneliness-netherlands">stay-behind guide</Link> covers an empty house.
          January insurance is in the{' '}
          <Link href="/blog/student-money-stress-2027-cost-checklist-netherlands">2027 cost checklist</Link>. The
          unenrollment date sits with your faculty: use the <Link href="/universities">universities directory</Link> if
          the desk is unclear. The <Link href="/about">about page</Link> describes how Domu Match thinks about
          compatibility.
        </p>

        <h2>Screenshot this checklist</h2>

        <ol className="list-decimal pl-6 space-y-2">
          <li>In Mijn DUO, note week or weekend and the date you may travel.</li>
          <li>Email the student desk for your uitschrijfdatum if you are finishing, pausing or handing in.</li>
          <li>Unenrolled on the 1st: that month is closed. Unenrolled later: the next month is the first without rights.</li>
          <li>Do not check in from that 1st. Stop the card at a station machine by the 10th and press Tonen.</li>
          <li>Load saldo before 25 December if you have a week product. That Friday is a discount day.</li>
          <li>Plan in 9292. Thin service runs 19 December to 4 January. On the 31st, most transport stops around 20:00.</li>
          <li>Tell the house your dates, who has a key, and what may go from your fridge shelf.</li>
          <li>Already owe an OV-schuld? Stop the card and request a plan in Mijn DUO before the due date.</li>
        </ol>

        <h2>Two messages you can send today</h2>

        <p>Student desk, then the house. Replace the brackets.</p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Onderwerp: Uitschrijfdatum voor mijn studentenreisproduct. Beste studentendesk, per welke datum word ik
          uitgeschreven, en valt die datum op de 1e of later? Een DUO-brief die mijn eigen stopdatum herhaalt is niet
          genoeg. [Naam], [studentnummer], [opleiding]
          <br />
          <br />
          English: Please confirm my unenrollment date, and whether it falls on the 1st. I need the institution&apos;s
          date, not a DUO letter that repeats what I typed. [Name], [student number]
        </blockquote>

        <p>House chat, in whichever language the group actually uses:</p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Hey, I travel on [date] and I&apos;m back on [date]. Fridge shelf cleared, key stays [where]. Week OV
          holders: the 25th and 1 January are discount days, not free, and on the 31st most trains stop around 20:00.
          Who else is around for Christmas?
        </blockquote>

        <h2>Before you tap in</h2>

        <p>
          The court refused to treat a DUO echo as permission. Check the school date, stop the card at a machine if
          the right has ended, load saldo before Christmas Day, and tell the house when you are back. Which train are
          you on, and does your product cover that hour?
        </p>

        <h2>Sources</h2>
        <SourceList />
      </div>
    ),
  },
  nl: {
    title: 'Je studenten-OV stopt bij uitschrijving',
    excerpt:
      'De rechtbank: je studenten-OV stopt bij uitschrijving, niet op de DUO-datum. Dienstregeling, schuld 2026 en een checklist.',
    publishDate: '2026-12-10',
    readTime: '8 min lezen',
    relatedLinks: [
      {
        title: 'December-thuisblijvers: eenzaamheid in het lege huis',
        href: '/blog/december-empty-house-loneliness-netherlands',
        description: 'Voor huisgenoten die deze kerst niet in de trein zitten.',
      },
      {
        title: 'Studenten en geldstress: je kostenchecklist 2027',
        href: '/blog/student-money-stress-2027-cost-checklist-netherlands',
        description: 'De januarirekeningen die na de reis komen.',
      },
      {
        title: 'Universiteiten in Nederland',
        href: '/universities',
        description: 'Zoek je instelling voordat je de studentendesk mailt.',
      },
    ],
    ctaTitle: undefined,
    ctaDescription: undefined,
    ctaHref: undefined,
    ctaText: undefined,
    body: () => (
      <div className="space-y-10">
        <p className="text-lg text-slate-700 leading-relaxed">
          Op 4 december 2026 oordeelde de rechtbank in Groningen dat twee oud-studenten van de Rijksuniversiteit
          Groningen hun studentenreisproduct kwijt waren zodra de universiteit hen uitschreef. Een latere datum in een
          DUO-brief verlengde dat recht niet. Een schuld van €464,94 bleef staan. De aangepaste kerstdienstregeling
          begint op 19 december. Zet deze week drie data op een rij: je uitschrijfdatum, de eerste dag waarop je niet
          meer mag inchecken en een trein die echt rijdt.
        </p>

        <figure>
          <BlogHeroImage
            imageKey="studentsCollaborating"
            alt="Studenten rond een laptop, samen aan een gedeelde tafel"
            priority
          />
          <figcaption>
            Het reisproduct staat op één persoonlijke ov-chipkaart. De kaart van een huisgenoot is geen reserve.
          </figcaption>
        </figure>

        <h2>Wat de rechter besliste</h2>

        <p>
          Dit zijn openbare uitspraken, geen besluit over jouw dossier. In LEE 25/2089 was de student op 31 december
          2024 uitgeschreven, dus het recht stopte op 1 januari 2025. Op 3 februari gaf hij DUO een verkeerde stopdatum.
          De brief van 20 februari herhaalde 1 maart. Hij reisde door. De rechtbank liet €464,94 in stand, voor de
          tweede helft van januari en beide helften van februari (
          <a href="https://juristi.nl/uitspraken/ecli-nl-rbnne-2026-5318/" target="_blank" rel="noreferrer">
            ECLI:NL:RBNNE:2026:5318
          </a>
          ).
        </p>

        <p>
          De tweede student was in januari 2025 uitgeschreven en had vanaf 1 februari geen recht. Hij reisde op 23
          februari nog naar Schiphol, terwijl berichten 1 maart noemden. De schuld bleef. De rechtbank gaf wel €53
          griffierecht terug omdat het besluit op bezwaar verkeerde data bevatte. Die brieven herhaalden data die de
          studenten zelf hadden ingevuld. DUO had de universiteit toen nog niet gecontroleerd (
          <a
            href="https://www.oogtv.nl/2026/12/oud-studenten-rug-vangen-bot-bij-rechter-studenten-ov-vervalt-bij-uitschrijving-niet-op-datum-die-jij-aangeeft-bij-duo/"
            target="_blank"
            rel="noreferrer"
          >
            OOG Groningen
          </a>
          ). Inschrijven is een zaak tussen jou en je opleiding.
        </p>

        <h3>Als je nog staat ingeschreven</h3>

        <p>
          Dan mag je reizen. Het feestrisico zit in de dienstregeling en het feestdagtarief. Kijk in Mijn DUO of je een
          week- of weekendabonnement hebt. Het incheckmoment bepaalt de prijs.
        </p>

        <h3>Als je klaar bent, onderbreekt of wisselt</h3>

        <p>
          Vraag de uitschrijfdatum aan je instelling.{' '}
          <a href="https://www.duo.nl/particulier/studentenreisproduct-stopzetten.jsp" target="_blank" rel="noreferrer">
            DUO
          </a>{' '}
          zegt: uitschrijving op de 1e stopt het recht in diezelfde maand. Een latere datum in de maand houdt het recht
          tot de volgende maand. Hun voorbeeld: uitgeschreven op 30 juli, vanaf 1 augustus niet meer reizen met het
          product, kaart uiterlijk 10 augustus stopzetten. Een scriptie-inlevering kan het moment zijn waarop de
          opleiding die datum zet. Klopt de datum niet, bel de balie. Wachten tot DUO de bestanden zelf rechttrekt, is
          hoe deze schulden begonnen.
        </p>

        <p>
          De kaart stop je bij een ophaalautomaat op het station: houd hem voor de lezer, kies &quot;Stopzetten
          producten&quot; en dan &quot;Studentenreisproduct&quot;. Veel winkelautomaten zijn weg. Druk op
          &quot;Tonen&quot;. Staat het product niet meer op het scherm, dan is het gelukt. Mijn DUO bevestigt de
          volgende dag. Vanaf de 1e van de eerste maand zonder recht mag je niet reizen, ook vóór de 10e. Kaart kwijt
          of verlopen: +31 85 110 99 88.
        </p>

        <h2>Het Nederlandse spiekbriefje</h2>

        <BlogDataTable
          columns={[
            { key: 'term', label: 'Nederlandse term' },
            { key: 'meaning', label: 'Wat het op een reisdag betekent' },
          ]}
          rows={[
            { term: 'Studentenreisproduct', meaning: 'Product op je eigen ov-chipkaart. Stopt niet vanzelf.' },
            { term: 'Weekabonnement', meaning: 'Gratis op weekdagen. Korting op een DUO-feestdag.' },
            { term: 'Weekendabonnement', meaning: 'Gratis in het weekend en op DUO-feestdagen.' },
            { term: 'Uitschrijven', meaning: 'De einddatum van je opleiding. Die stopt het reisrecht.' },
            { term: 'Ophaalautomaat', meaning: 'Automaat op het station waar je het product stopt.' },
            { term: 'OV-schuld', meaning: 'Schuld voor reizen nadat het recht stopte. Geen studielening.' },
            { term: 'Halve maand', meaning: 'De 1e t/m de 15e, of de 16e t/m het eind van de maand.' },
            { term: 'Feestdag', meaning: 'Op de lijst van DUO. 25 december 2026 wel, 26 december niet.' },
            { term: 'Saldo', meaning: 'Geld op de kaart. Nodig op kortingsdagen.' },
            { term: 'Mijn DUO', meaning: 'Toont het product. Een brief kan een datum herhalen die jij typte.' },
          ]}
          caption="Termen die bepalen of een decemberreis gratis, met korting of een schuld is."
        />

        <h2>Wat een ov-schuld in 2026 kost</h2>

        <p>
          In de eerste maand nadat het recht stopt, is de schuld €96,09 per halve maand. Daarna €192,21 per halve
          maand. In 2025 was dat €92,98 en €185,98. Zo werden drie halve maanden €464,94. Het hogere tarief volgt de
          kalender. Een latere reismaand is geen nieuwe &quot;eerste maand&quot; (
          <a href="https://www.duo.nl/particulier/ov-schuld-terugbetalen/" target="_blank" rel="noreferrer">
            DUO
          </a>
          ).
        </p>

        <p>
          Stopt je recht op 1 januari 2027 en check je toch in, dan kosten beide helften van januari €192,18. Een halve
          maand in februari telt €192,21. Op hbo en universiteit is het product ook een prestatiebeurs (€110,95 per
          maand in 2026, €115,15 in 2027): een lening die een gift wordt als je binnen 10 jaar afstudeert, voor de
          nominale duur plus één jaar. Maanden sparen doe je door product én studiefinanciering op de 1e te stoppen (
          <a href="https://www.duo.nl/particulier/ov-en-reizen/" target="_blank" rel="noreferrer">
            DUO
          </a>
          ). Bij een schuldbrief dezelfde automaat, daarna een regeling in Mijn DUO vóór de vervaldatum: incasso, geen
          studiefinanciering, minimaal €45 per maand. Over regelingen rekent DUO tot en met december 2026 0% rente. Of
          dat in 2027 doorgaat, staat nog open (
          <a
            href="https://www.duo.nl/particulier/ov-schuld-terugbetalen/betalingsregeling.jsp"
            target="_blank"
            rel="noreferrer"
          >
            DUO
          </a>
          ).
        </p>

        <h2>De feestdienstregeling, dag voor dag</h2>

        <p>
          <a href="https://9292.nl/actueel/dienstregeling-kerstvakantie/" target="_blank" rel="noreferrer">
            9292
          </a>{' '}
          meldt dat op 13 december 2026 een nieuwe landelijke dienstregeling ingaat. Van 19 december tot en met 4
          januari rijden de meeste vervoerders dunner, en weekdagen lijken op weekenden. Reis je niet gratis, dan is de
          korting 40% in de trein en 34% in bus, tram, metro en waterbus (
          <a href="https://www.duo.nl/particulier/ov-en-reizen/wanneer-reizen.jsp" target="_blank" rel="noreferrer">
            DUO
          </a>
          ).
        </p>

        <BlogDataTable
          columns={[
            { key: 'day', label: 'Dag' },
            { key: 'trains', label: 'Trein' },
            { key: 'week', label: 'Weekproduct' },
            { key: 'weekend', label: 'Weekendproduct' },
          ]}
          rows={[
            { day: 'Do 24 dec', trains: 'Aangepaste vakantiedienst', week: 'Gratis', weekend: 'Vol tarief tot 09:00' },
            { day: 'Vr 25 dec', trains: 'Zondagdienst', week: 'Korting, niet gratis', weekend: 'Gratis vanaf 04:00' },
            { day: 'Za 26 dec', trains: 'Zondagdienst', week: 'Korting na 04:00', weekend: 'Gratis' },
            { day: 'Do 31 dec', trains: 'Het meeste stopt rond 20:00', week: 'Gratis, als er een trein rijdt', weekend: 'Vol tarief tot 09:00' },
            { day: 'Vr 1 jan', trains: 'NS vooral vanaf 10:00', week: 'Korting, niet gratis', weekend: 'Gratis vanaf 04:00' },
          ]}
          caption="Tarieven volgens de feestdagenlijst van DUO voor 2026-2027. Treinen volgens 9292. Schiphol-Amsterdam rijdt op 31 december tot 22:00."
        />

        <h3>De verrassing van het weekabonnement</h3>

        <p>
          Een gewone vrijdag is gratis met een weekproduct. Vrijdag 25 december is Eerste Kerstdag op de lijst van DUO,
          dus dat product is alleen met korting, van 04:00 tot 04:00 op zaterdag. Zet eerst saldo op de kaart. Zaterdag
          26 december krijgt bij 9292 een zondagdienst en staat niet op de feestdagenlijst van DUO voor 2026:
          weekproduct na 04:00 met korting, weekendproduct gratis. Donderdag 24 december is de stille meevaller. Geen
          feestdag, dus een weekproduct is gratis zolang jouw trein er nog is.
        </p>

        <p>
          Op 31 december is een weekproduct gratis, en stopt het meeste vervoer rond 20:00. Na middernacht rijden
          nachttreinen en enkele nachtbussen. Schiphol-Amsterdam gaat door tot 22:00. Op 1 januari is het weekproduct
          alleen met korting, het weekendproduct gratis vanaf 04:00, en starten de meeste NS-treinen rond 10:00. Andere
          feestweekdagen: weekproduct gratis, met minder treinen.
        </p>

        <h2>Nederlandse en internationale studenten</h2>

        <p>
          Staat er een product in Mijn DUO, dan gelden deze regels of je nu in Groningen bent opgegroeid of in
          september aankwam. De nationaliteitsvoorwaarden zijn dezelfde als voor studiefinanciering. Geen product op
          het scherm betekent een gewoon kaartje. De dienstregeling, en de vraag wie er echt thuis is, blijven gelden.
        </p>

        <h3>Als je het product niet hebt</h3>

        <p>
          Leen niet andermans kaart. Het product is persoonlijk. DUO laat wel drie personen met een kaarthouder
          meereizen met korting in de daluren. Dat is een huisgenoot in dezelfde trein, geen gedeelde kaart. Check de
          actuele daluren bij NS. Eerste klas is een bijbetaling.
        </p>

        <p>
          Stuur je data voordat je vertrekt. Wie blijft, heeft een sleutel en een koelkastafspraak. Zie de{' '}
          <Link href="/blog/december-empty-house-loneliness-netherlands">gids voor thuisblijvers</Link> als het huis
          leegloopt, en de <Link href="/blog/student-money-stress-2027-cost-checklist-netherlands">kostenchecklist
          2027</Link> voor de januariverzekering. Je faculteit heeft de uitschrijfdatum. Begin in het{' '}
          <Link href="/universities">universiteitenoverzicht</Link> als de juiste balie onduidelijk is. Op de{' '}
          <Link href="/about">over ons-pagina</Link> beschrijft Domu Match compatibiliteit. Die pagina zet je kaart
          niet stop.
        </p>

        <h2>Screenshot deze checklist</h2>

        <ol className="list-decimal pl-6 space-y-2">
          <li>Noteer in Mijn DUO week of weekend en de datum waarop je mag reizen.</li>
          <li>Mail de studentendesk voor je uitschrijfdatum als je klaar bent, onderbreekt of inlevert.</li>
          <li>Uitgeschreven op de 1e: die maand is dicht. Later: de volgende maand is de eerste zonder recht.</li>
          <li>Check vanaf die 1e niet in. Zet de kaart uiterlijk de 10e stop bij een stationautomaat en druk op Tonen.</li>
          <li>Zet vóór 25 december saldo op de kaart bij een weekproduct. Die vrijdag is een kortingsdag.</li>
          <li>Plan in 9292. Dunne dienst van 19 december tot 4 januari. Op de 31e stopt het meeste vervoer rond 20:00.</li>
          <li>Zeg in huis je data, wie een sleutel heeft en wat er van je koelkastplank mag.</li>
          <li>Al een ov-schuld? Zet de kaart stop en vraag in Mijn DUO een regeling aan vóór de vervaldatum.</li>
        </ol>

        <h2>Twee berichten die je vandaag kunt sturen</h2>

        <p>Naar de studentendesk. Vervang de haken.</p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Onderwerp: Uitschrijfdatum voor mijn studentenreisproduct
          <br />
          <br />
          Beste studentendesk, kunnen jullie bevestigen per welke datum ik word uitgeschreven, en of die datum op de
          1e van de maand valt of later? Een DUO-brief die mijn eigen stopdatum herhaalt is niet genoeg. Ik heb de
          datum van de opleiding nodig. [Naam], [studentnummer], [opleiding]
        </blockquote>

        <p>En het appje voor de huisgroep:</p>

        <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-700">
          Hoi, ik reis op [datum] en ben terug op [datum]. Koelkastplank leeg, sleutel ligt [waar]. Week-OV: de 25e en
          1 januari zijn kortingsdagen, niet gratis, en op de 31e stopt de meeste trein rond 20:00. Wie is er met kerst?
        </blockquote>

        <h2>Voordat je incheckt</h2>

        <p>
          De rechtbank behandelde een DUO-echo niet als toestemming. Controleer de datum bij je opleiding, zet de kaart
          bij een automaat stop als het recht voorbij is, zet saldo op de kaart vóór Eerste Kerstdag en zeg in huis
          wanneer je terug bent. In welke trein zit je echt, en dekt je product dat uur?
        </p>

        <h2>Bronnen</h2>
        <SourceList />
      </div>
    ),
  },
}

export function StudentOvUnenrollmentArticle() {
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
