'use client'

import { useEffect, useMemo, useState } from 'react'
import Section from '@/components/ui/primitives/section'
import Container from '@/components/ui/primitives/container'
import Link from 'next/link'
import {
  Calendar,
  Clock,
  ArrowRight,
  BookOpen,
  Shield,
  Brain,
  TrendingUp,
  Users,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useApp } from '@/app/providers'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

const POSTS_PER_PAGE = 6

const content = {
  en: {
    title: 'Insights & Resources',
    titleHighlight: 'Resources',
    subtitle: 'Expert guidance on finding compatible roommates, staying safe while renting, and understanding how technology can help you make better housing decisions.',
    readArticle: 'Read article',
    allCategories: 'All',
    filterLabel: 'Filter by category',
    previousPage: 'Previous',
    nextPage: 'Next',
    pageOf: (page: number, total: number) => `Page ${page} of ${total}`,
    noResults: 'No articles in this category yet.',
    posts: [
      {
        slug: 'non-eu-study-visa-proof-netherlands',
        title: 'Non-EU Visa Proof: Deposit or Bank Statement',
        excerpt:
          'IND says a school cannot force a visa deposit. Non-EU students can prove funds with a bank statement. Ask before you transfer the 2027 study norm.',
        readTime: '8 min read',
        date: '2026-12-30',
        category: 'Integration',
        icon: Users,
      },
      {
        slug: 'new-years-eve-student-house-netherlands',
        title: "New Year's Eve in a Dutch Student House",
        excerpt:
          'Consumer fireworks are gone. Run New Year in a Dutch student house with oliebollen, sparklers, a guest cap and the optional 1 January dive.',
        readTime: '7 min read',
        date: '2026-12-10',
        category: 'Lifestyle',
        icon: Calendar,
      },
      {
        slug: 'sinterklaas-student-house-pakjesavond-guide-netherlands',
        title: 'Sinterklaas in a Student House: Survival Guide',
        excerpt:
          'Pakjesavond is Saturday 5 December. Draw names, set a budget and write a kind roast poem with a cheat-sheet, checklist and house chat script.',
        readTime: '7 min read',
        date: '2026-12-02',
        category: 'Lifestyle',
        icon: Calendar,
      },
      {
        slug: 'student-money-stress-2027-cost-checklist-netherlands',
        title: 'Student Money Stress: Your 2027 Cost Checklist',
        excerpt:
          'More Dutch students ask for money help. Use this 2027 health insurance and zorgtoeslag checklist plus a house chat script.',
        readTime: '7 min read',
        date: '2026-11-25',
        category: 'Finance',
        icon: TrendingUp,
      },
      {
        slug: 'december-empty-house-loneliness-netherlands',
        title: 'December Stay-Behind Loneliness for Students',
        excerpt:
          'After exams, Dutch student houses empty as people leave for Christmas. A practical guide for internationals and locals who stay behind and feel the quiet.',
        readTime: '9 min read',
        date: '2026-11-18',
        category: 'Wellbeing',
        icon: Shield,
      },
      {
        slug: 'student-loan-interest-cap-scrapped-netherlands',
        title: 'No Student Loan Interest Cap: What To Do Now',
        excerpt:
          'The 2.5% student loan interest cap is gone. See what DUO rates mean for your budget, plus a checklist and a house chat script.',
        readTime: '7 min read',
        date: '2026-11-11',
        category: 'Finance',
        icon: TrendingUp,
      },
      {
        slug: 'hbo-wo-housemates-study-rhythms-netherlands',
        title: 'HBO vs WO Housemates: Two Study Rhythms, One House',
        excerpt:
          'HBO and WO students often share one Dutch house but live different weeks. Contact hours, internships, and study pressure explain where friction starts.',
        readTime: '7 min read',
        date: '2026-11-04',
        category: 'Technology',
        icon: Brain,
      },
      {
        slug: 'wintertijd-dark-evenings-student-houses',
        title: 'Wintertijd House Rhythm for Dutch Students',
        excerpt:
          'After the October clock change, Dutch student houses face earlier dark evenings. Reset living-room time, quiet hours, and light routines early.',
        readTime: '8 min read',
        date: '2026-10-28',
        category: 'Lifestyle',
        icon: BookOpen,
      },
      {
        slug: 'autumn-huisavond-indoor-bonding-netherlands',
        title: 'Autumn Huisavond: Indoor Bonding for Dutch Students',
        excerpt:
          'Late October pushes student life indoors. Huisavond, shared dinners, and low-pressure rituals keep Dutch housemates connected when daylight and campus social life shrink.',
        readTime: '8 min read',
        date: '2026-10-21',
        category: 'Lifestyle',
        icon: Users,
      },
      {
        slug: 'autumn-midterm-burnout-housemate-routines',
        title: 'Autumn Midterm Burnout: Housemate Routines That Help',
        excerpt:
          'Mid-block peaks and shorter days strain Dutch student houses. Indoor routines for study load, recovery gaps, and low-pressure bonding - without another tentamenweek rulebook.',
        readTime: '9 min read',
        date: '2026-10-14',
        category: 'Wellbeing',
        icon: Shield,
      },
      {
        slug: 'dutch-student-bike-culture-housemates',
        title: 'How Bike Culture Shapes Dutch Student Houses',
        excerpt:
          'CBS cycling data and campus research show why the bicycle sets the rhythm of Dutch student houses - especially as autumn pulls life indoors.',
        readTime: '8 min read',
        date: '2026-10-07',
        category: 'Lifestyle',
        icon: Calendar,
      },
      {
        slug: 'international-students-dutch-housemates-language',
        title: 'Language Gaps With Dutch Housemates',
        excerpt:
          'ResearchNed and Nuffic data show many international students struggle to connect with Dutch peers. In mixed student houses, kitchen Dutch often matters more than lecture English.',
        readTime: '9 min read',
        date: '2026-09-30',
        category: 'Integration',
        icon: Users,
      },
      {
        slug: 'dutch-study-choice-gamma-fields',
        title: 'Dutch Study Choice: Why Gamma Fields Dominate',
        excerpt:
          'Rathenau data show most Dutch bachelor students enrol in gamma fields. That concentration shapes programme choice, fixus deadlines, and early switches.',
        readTime: '9 min read',
        date: '2026-09-23',
        category: 'Technology',
        icon: Brain,
      },
{
        slug: 'exam-week-house-rules-netherlands',
        title: 'Exam Week House Rules for Dutch Housemates',
        excerpt:
          'MMMS-2025 shows most HBO and university students still report heavy study stress. Shared houses need temporary quiet, kitchen, and guest norms when tentamenweek arrives.',
        readTime: '8 min read',
        date: '2026-09-16',
        category: 'Wellbeing',
        icon: Shield,
      },
{
        slug: 'overnight-guest-rules-dutch-student-houses',
        title: 'Overnight Guest Rules in Dutch Student Houses',
        excerpt:
          'Provider house rules and housemate consent are different layers. SSH, campus providers, and informal flats set overnight guest norms in incompatible ways until someone writes them down.',
        readTime: '8 min read',
        date: '2026-09-09',
        category: 'Boundaries',
        icon: BookOpen,
      },

      {
        slug: 'roommate-chore-fairness-netherlands',
        title: 'Roommate Chore Fairness in Dutch Student Houses',
        excerpt:
          'A schoonmaakrooster is not fairness by itself. Student houses clash when people count contribution differently: hours, standards, or invisible noticing work.',
        readTime: '8 min read',
        date: '2026-09-02',
        category: 'Compatibility',
        icon: BookOpen,
      },
      {
        slug: 'housemate-support-living-away-from-home',
        title: 'Housemate Support When Living Away From Home',
        excerpt:
          'Inholland and national wellbeing data show students living away from home face more loneliness and stress. The overlooked variable is how housemates negotiate everyday emotional support.',
        readTime: '8 min read',
        date: '2026-08-26',
        category: 'Wellbeing',
        icon: Shield,
      },
      {
        slug: 'student-housing-search-abandonment-netherlands',
        title: 'Student Housing Search Abandonment in the Netherlands',
        excerpt:
          'Kences reports fewer Dutch students even try to find a room. When 44% live away but only 49% still want to, official shortage figures understate lived scarcity.',
        readTime: '9 min read',
        date: '2026-08-19',
        category: 'Housing',
        icon: TrendingUp,
      },
      {
        slug: 'graduate-holdover-student-housing-netherlands',
        title:
          'Graduate Holdover: The Hidden Student Housing Bottleneck',
        excerpt:
          'Kences reports 57% of graduates still occupy student rooms after one year. CBS housing flows and supply loss show why the Dutch shortage is deeper than vacancy headlines.',
        readTime: '9 min read',
        date: '2026-08-12',
        category: 'Housing',
        icon: TrendingUp,
      },
      {
        slug: 'private-landlords-student-housing-netherlands',
        title:
          'Private Landlords Are Leaving Student Housing: What the Dutch Supply Shock Means for Renters',
        excerpt:
          'Kences and NOS reporting shows private landlords selling student homes as rental rules tighten. Here is how that supply loss interacts with woningdelen policy and municipal responses.',
        readTime: '9 min read',
        date: '2026-08-05',
        category: 'Housing',
        icon: TrendingUp,
      },
      {
        slug: 'thuiswonend-studenten-nederland-cbs-data',
        title:
          'More Dutch Students Live at Home: What CBS Data Reveals About Housing',
        excerpt:
          'CBS and NIDI figures show 43% of 2023 graduates never moved out during study. The shift tracks room shortages, rental reform, and uneven access between HBO and university students.',
        readTime: '9 min read',
        date: '2026-07-22',
        category: 'Retention',
        icon: TrendingUp,
      },
      {
        slug: 'student-housing-loneliness-netherlands',
        title:
          'Student Housing Loneliness in the Netherlands: What the Data Actually Show',
        excerpt:
          'Kences and CBS figures show fewer students live on their own. Room shortages, studio campuses, and verkamering pressure reshape loneliness as a housing indicator.',
        readTime: '8 min read',
        date: '2026-07-15',
        category: 'Wellbeing',
        icon: Brain,
      },
      {
        slug: 'international-student-housing-rights-netherlands',
        title:
          'International Student Housing Rights in the Netherlands: What Happens After Move-In',
        excerpt:
          'LSVb logged 263 international housing help requests in 2026. From illegal rents to vanishing huurteams, here is why tenant rights fail to activate under shortage pressure.',
        readTime: '8 min read',
        date: '2026-07-08',
        category: 'Safety',
        icon: Shield,
      },
      {
        slug: 'student-housing-co-living-rules-netherlands',
        title:
          'Student Co-Living Rules Are Blocking Dutch Housing Supply',
        excerpt:
          'National policy wants easier room sharing, but municipal parking norms, permit rules, and split-housing limits still remove thousands of student rooms from the market each year.',
        readTime: '9 min read',
        date: '2026-07-01',
        category: 'Housing',
        icon: TrendingUp,
      },
      {
        slug: 'roommate-conflict-resolution-tips-netherlands',
        title: 'Roommate Conflict Resolution Tips for Dutch Students',
        excerpt:
          'Cleanliness and noise dominate housing disputes. GMJV 2024, Resto VanHarte loneliness figures, and university guidance show how to de-escalate before grades suffer.',
        readTime: '8 min read',
        date: '2026-06-10',
        category: 'Wellbeing',
        icon: Shield,
      },
      {
        slug: 'international-student-housing-netherlands-isolation',
        title:
          'International Student Housing in the Netherlands: Where Data Meets Integration Risk',
        excerpt:
          'Kences figures via NOS, Nuffic evidence on graduates who leave because of housing, and municipal routing in Breda show why room access is an integration indicator, not a side file.',
        readTime: '9 min read',
        date: '2026-05-20',
        category: 'Integration',
        icon: Users,
      },
      {
        slug: 'student-housing-shortage-retention-roi',
        title:
          'Student Housing Shortage Is a Retention Line Item: What Dutch Data Says About Staying Home',
        excerpt:
          'Dutch reporting ties room shortages to more students staying home and stressed international searches. Here is the executive view on hidden costs and why structured matching is retention infrastructure.',
        readTime: '9 min read',
        date: '2026-05-13',
        category: 'Housing',
        icon: TrendingUp,
      },
      {
        slug: 'student-housing-gap-retention-roi',
        title:
          'Beyond Beds: The Hidden ROI of Fixing Europe’s Student Housing Gap Before Retention Breaks',
        excerpt:
          'Room shortages and roommate mismatch are not peripheral problems. They tax wellbeing, grades, and persistence - while clearer intake and compatibility infrastructure pays back upstream.',
        readTime: '9 min read',
        date: '2026-05-06',
        category: 'Retention',
        icon: BookOpen,
      },
      {
        slug: 'move-in-week-red-flags',
        title: 'Move-In Week Red Flags: Signs Your Living Situation Might Tank Your Semester',
        excerpt:
          'You usually know in the first two weeks if something feels off. Learn which early warning signs to take seriously, what you can still adjust, and when to involve support.',
        readTime: '7 min read',
        date: '2026-02-09',
        category: 'Wellbeing',
        icon: Shield,
      },
      {
        slug: 'group-chats-ground-rules',
        title: 'Group Chats, Ground Rules: Setting House Norms Without Killing the Vibe',
        excerpt:
          'Every flat has rules. The healthy ones write them down. Use a short house meeting to turn invisible expectations into clear agreements around noise, guests and cleaning.',
        readTime: '7 min read',
        date: '2026-02-02',
        category: 'Boundaries',
        icon: BookOpen,
      },
      {
        slug: 'when-dishes-equal-disrespect',
        title: 'When Dishes = Disrespect: How Tiny Tasks Turn Into Big Resentments',
        excerpt:
          'No one explodes over one plate. Learn why chores become emotional, how “fair” turns into resentment, and what questions prevent a slow conflict build.',
        readTime: '7 min read',
        date: '2026-01-27',
        category: 'Compatibility',
        icon: BookOpen,
      },
      {
        slug: 'night-owl-vs-8am-lecture',
        title: 'Night Owl vs. 8 A.M. Lecture: Matching Sleep Schedules Before They Clash',
        excerpt:
          'Sleep is the quiet engine behind your degree. Learn how mismatched sleep schedules create predictable conflict, and how to talk about routines before you share a wall.',
        readTime: '8 min read',
        date: '2026-01-20',
        category: 'Health',
        icon: Brain,
      },
      {
        slug: 'surviving-the-winter-blues',
        title: 'Surviving the Winter Blues: Why Who You Live With Matters',
        excerpt:
          'Short days and exam stress can make isolation feel heavier. The right living situation adds gentle structure and support, while the wrong one can amplify withdrawal.',
        readTime: '8 min read',
        date: '2026-01-10',
        category: 'Wellbeing',
        icon: Shield,
      },
      {
        slug: 'introverts-survival-guide-shared-living',
        title: 'The Introvert’s Survival Guide to Shared Living',
        excerpt:
          'If your social battery drains fast, home needs to be a charging dock, not another performance. A practical guide to quiet hours, boundaries, and choosing housemates who respect alone time.',
        readTime: '8 min read',
        date: '2026-01-03',
        category: 'Wellbeing',
        icon: BookOpen,
      },
      {
        slug: 'why-im-clean-is-a-lie',
        title: 'Why "I’m Clean" Is a Lie (And What to Ask Instead)',
        excerpt:
          '“Clean” is not a standard, it is a self-image. Use behaviour-based questions to align expectations about dishes, bathrooms, and shared spaces before resentment starts.',
        readTime: '7 min read',
        date: '2025-12-15',
        category: 'Compatibility',
        icon: BookOpen,
      },
      {
        slug: 'hidden-cost-of-wrong-roommate',
        title: 'The Hidden Cost of the Wrong Roommate (It’s Not Just Rent)',
        excerpt:
          'Bad roommate matches are expensive in ways students rarely budget for: stress, sleep loss, broken agreements, emergency moves, and the slow damage to study focus.',
        readTime: '7 min read',
        date: '2025-12-05',
        category: 'Finance',
        icon: BookOpen,
      },
      {
        slug: 'third-wheel-policy-significant-others',
        title: 'The "Third Wheel" Policy: Handling Significant Others in Shared Spaces',
        excerpt:
          'Partners and guests can quietly reshape your home. Set fair limits around overnight stays, shared resources, and privacy before a two-person flat becomes a three-person one.',
        readTime: '7 min read',
        date: '2025-11-28',
        category: 'Boundaries',
        icon: Shield,
      },
      {
        slug: 'best-friend-trap-worst-roommate',
        title: 'The "Best Friend" Trap: Why Your Bestie Might Be Your Worst Roommate',
        excerpt:
          'Friendship chemistry is real, but it is not the same as living compatibility. Stress-test sleep, guests, chores, money, and conflict style before you sign a lease.',
        readTime: '7 min read',
        date: '2025-11-20',
        category: 'Compatibility',
        icon: BookOpen,
      },
      {
        slug: 'how-to-find-a-great-roommate',
        title: 'How to Find a Great Roommate',
        excerpt:
          'A great roommate is less about “good vibes” and more about predictable habits. Use this checklist to screen for routines, boundaries, money reliability, and communication before you share a kitchen.',
        readTime: '4 min read',
        date: '2025-11-15',
        category: 'Compatibility',
        icon: BookOpen,
      },
      {
        slug: 'safety-checklist-for-student-renters',
        title: 'Safety Checklist for Student Renters',
        excerpt:
          'A practical safety checklist for renting in the Netherlands: verify listings, review contracts, avoid common scam patterns, and protect yourself before you pay a deposit.',
        readTime: '5 min read',
        date: '2025-11-10',
        category: 'Safety',
        icon: Shield,
      },
      {
        slug: 'why-explainable-ai-matters',
        title: 'Why Explainable AI Matters',
        excerpt:
          'If a system recommends who you should live with, you deserve to understand the reasoning. Explainable AI is the difference between a “black box” score and an outcome you can actually evaluate.',
        readTime: '8 min read',
        date: '2025-11-05',
        category: 'Technology',
        icon: Brain,
      },
    ],
  },
  nl: {
    title: 'Inzichten &',
    titleHighlight: 'hulpmiddelen',
    subtitle: 'Deskundige tips om compatibele huisgenoten te vinden, veilig te huren en te begrijpen hoe technologie je helpt betere woonbeslissingen te nemen.',
    readArticle: 'Lees artikel',
    allCategories: 'Alles',
    filterLabel: 'Filter op categorie',
    previousPage: 'Vorige',
    nextPage: 'Volgende',
    pageOf: (page: number, total: number) => `Pagina ${page} van ${total}`,
    noResults: 'Nog geen artikelen in deze categorie.',
    posts: [
      {
        slug: 'non-eu-study-visa-proof-netherlands',
        title: 'Studievisum: borg of bankafschrift?',
        excerpt:
          'De IND zegt dat een school geen visumborg mag verplichten. Niet-EU-studenten mogen middelen aantonen met een bankafschrift. Vraag na voordat je de studienorm van 2027 overmaakt.',
        readTime: '8 min lezen',
        date: '2026-12-30',
        category: 'Integration',
        icon: Users,
      },
      {
        slug: 'new-years-eve-student-house-netherlands',
        title: 'Oud en nieuw in het studentenhuis',
        excerpt:
          'Consumentenvuurwerk is weg. Zo doe je oud en nieuw in een studentenhuis: oliebollen, sterretjes, een gastenlimiet en een optionele duik.',
        readTime: '7 min lezen',
        date: '2026-12-10',
        category: 'Lifestyle',
        icon: Calendar,
      },
      {
        slug: 'sinterklaas-student-house-pakjesavond-guide-netherlands',
        title: 'Sinterklaas in het studentenhuis: overlevingsgids',
        excerpt:
          'Pakjesavond is zaterdag 5 december. Trek lootjes, spreek een budget af en schrijf een lief plaaggedicht met spiekbrief, checklist en huisgroepsappje.',
        readTime: '7 min lezen',
        date: '2026-12-02',
        category: 'Lifestyle',
        icon: Calendar,
      },
      {
        slug: 'student-money-stress-2027-cost-checklist-netherlands',
        title: 'Studenten en geldstress: je kostenchecklist 2027',
        excerpt:
          'Meer studenten vragen hulp bij geldzaken. Gebruik de checklist voor zorgverzekering en zorgtoeslag 2027 plus een appje voor je huisgroep.',
        readTime: '7 min lezen',
        date: '2026-11-25',
        category: 'Financiën',
        icon: TrendingUp,
      },
      {
        slug: 'december-empty-house-loneliness-netherlands',
        title: 'December-thuisblijvers: eenzaamheid in het lege huis',
        excerpt:
          'Na de tentamens leegt het studentenhuis omdat iedereen naar huis gaat met kerst. Praktische gids voor internationals en Nederlanders die blijven en de stilte voelen.',
        readTime: '9 min lezen',
        date: '2026-11-18',
        category: 'Welzijn',
        icon: Shield,
      },
      {
        slug: 'student-loan-interest-cap-scrapped-netherlands',
        title: 'Geen renteplafond studielening: wat nu?',
        excerpt:
          'Het renteplafond van 2,5% is geschrapt. Wat betekenen de DUO-rentes voor je budget? Met checklist en appje voor je huisgroep.',
        readTime: '7 min lezen',
        date: '2026-11-11',
        category: 'Financiën',
        icon: TrendingUp,
      },
      {
        slug: 'hbo-wo-housemates-study-rhythms-netherlands',
        title: 'Hbo- en wo-huisgenoten: twee ritmes, één huis',
        excerpt:
          'Hbo- en wo-studenten delen vaak één huis maar leven een andere week. Contacturen, stages en studiedruk verklaren waar de wrijving begint.',
        readTime: '7 min lezen',
        date: '2026-11-04',
        category: 'Technology',
        icon: Brain,
      },
      {
        slug: 'wintertijd-dark-evenings-student-houses',
        title: 'Wintertijd-huisritme voor Nederlandse studenten',
        excerpt:
          'Na de oktoberwissel worden avonden eerder donker in studentenhuizen. Heronderhandel woonkamer-tijd, stilte-uren en lichtroutines voordat wrijving vastloopt.',
        readTime: '8 min lezen',
        date: '2026-10-28',
        category: 'Lifestyle',
        icon: BookOpen,
      },
      {
        slug: 'autumn-huisavond-indoor-bonding-netherlands',
        title: 'Herfst-huisavond: indoor bonding voor studenten',
        excerpt:
          'Eind oktober schuift het studentenleven naar binnen. Huisavond, samen eten en lage-druk rituelen houden huisgenoten verbonden als daglicht en campusleven afnemen.',
        readTime: '8 min lezen',
        date: '2026-10-21',
        category: 'Lifestyle',
        icon: Users,
      },
      {
        slug: 'autumn-midterm-burnout-housemate-routines',
        title: 'Herfst-midterms: huisgenotenroutines tegen burnout',
        excerpt:
          'Midden in het blok en kortere dagen belasten studentenhuizen. Indoor-routines voor studiedruk, herstelgaten en low-pressure bonding - zonder opnieuw een tentamenweek-handboek.',
        readTime: '9 min lezen',
        date: '2026-10-14',
        category: 'Welzijn',
        icon: Shield,
      },
      {
        slug: 'dutch-student-bike-culture-housemates',
        title: 'Hoe fietscultuur Nederlandse studentenhuizen vormt',
        excerpt:
          'CBS-fietscijfers en campusonderzoek laten zien waarom de fiets het ritme van studentenhuizen zet - vooral als de herfst het leven naar binnen trekt.',
        readTime: '8 min lezen',
        date: '2026-10-07',
        category: 'Lifestyle',
        icon: Calendar,
      },
      {
        slug: 'international-students-dutch-housemates-language',
        title: 'Taalkloven met Nederlandse huisgenoten',
        excerpt:
          'ResearchNed en Nuffic laten zien dat veel internationale studenten moeite hebben contact te maken met Nederlandse peers. In gemengde huizen telt keuken-Nederlands vaak zwaarder dan college-Engels.',
        readTime: '9 min lezen',
        date: '2026-09-30',
        category: 'Integratie',
        icon: Users,
      },
      {
        slug: 'dutch-study-choice-gamma-fields',
        title: 'Studiekeuze in Nederland: waarom gamma zo dominant is',
        excerpt:
          'Rathenau-cijfers laten zien dat de meeste bachelorstudenten in gamma-richtingen zitten. Die concentratie kleurt programma-keuze, fixusdeadlines en vroege switches.',
        readTime: '9 min lezen',
        date: '2026-09-23',
        category: 'Technologie',
        icon: Brain,
      },
{
        slug: 'exam-week-house-rules-netherlands',
        title: 'Tentamenweek-huisregels voor Nederlandse huisgenoten',
        excerpt:
          'MMMS-2025 laat zien dat veel hbo- en wo-studenten nog steeds hoge studiestress melden. Gedeelde huizen hebben tijdelijke stilte-, keuken- en bezoeknormen nodig in de tentamenweek.',
        readTime: '8 min lezen',
        date: '2026-09-16',
        category: 'Welzijn',
        icon: Shield,
      },
{
        slug: 'overnight-guest-rules-dutch-student-houses',
        title: 'Overnachtingsregels in Nederlandse studentenhuizen',
        excerpt:
          'Huisregels van aanbieders en toestemming van huisgenoten zijn verschillende lagen. SSH, campusaanbieders en informele flats zetten overnachtingsnormen op onverenigbare manieren tot iemand ze opschrijft.',
        readTime: '8 min lezen',
        date: '2026-09-09',
        category: 'Grenzen',
        icon: BookOpen,
      },

      {
        slug: 'roommate-chore-fairness-netherlands',
        title: 'Eerlijke klusjesverdeling in Nederlandse studentenhuizen',
        excerpt:
          'Een schoonmaakrooster is nog geen eerlijkheid. Conflicten ontstaan wanneer huisgenoten bijdrage anders tellen: uren, standaarden of onzichtbaar noticeerwerk.',
        readTime: '8 min lezen',
        date: '2026-09-02',
        category: 'Compatibiliteit',
        icon: BookOpen,
      },
      {
        slug: 'housemate-support-living-away-from-home',
        title: 'Steun van huisgenoten als je uit huis woont',
        excerpt:
          'Inholland en landelijke welzijnscijfers laten zien dat uitwonende studenten vaker eenzaamheid en stress ervaren. De onderschatte factor is hoe huisgenoten alledaagse emotionele steun afspreken.',
        readTime: '8 min lezen',
        date: '2026-08-26',
        category: 'Welzijn',
        icon: Shield,
      },
      {
        slug: 'student-housing-search-abandonment-netherlands',
        title: 'Studenten die stoppen met kamer zoeken: wat de cijfers missen',
        excerpt:
          'Kences ziet dat minder studenten nog op kamers zoeken. 44 procent woont uit, 49 procent wil dat nog - het tekort in de praktijk is groter dan het officiële cijfer.',
        readTime: '9 min lezen',
        date: '2026-08-19',
        category: 'Huisvesting',
        icon: TrendingUp,
      },
      {
        slug: 'graduate-holdover-student-housing-netherlands',
        title:
          'Graduate Holdover: The Hidden Student Housing Bottleneck',
        excerpt:
          'Kences reports 57% of graduates still occupy student rooms after one year. CBS housing flows and supply loss show why the Dutch shortage is deeper than vacancy headlines.',
        readTime: '9 min read',
        date: '2026-08-12',
        category: 'Housing',
        icon: TrendingUp,
      },
      {
        slug: 'private-landlords-student-housing-netherlands',
        title:
          'Private Landlords Are Leaving Student Housing: What the Dutch Supply Shock Means for Renters',
        excerpt:
          'Kences and NOS reporting shows private landlords selling student homes as rental rules tighten. Here is how that supply loss interacts with woningdelen policy and municipal responses.',
        readTime: '9 min read',
        date: '2026-08-05',
        category: 'Housing',
        icon: TrendingUp,
      },
      {
        slug: 'thuiswonend-studenten-nederland-cbs-data',
        title:
          'More Dutch Students Live at Home: What CBS Data Reveals About Housing',
        excerpt:
          'CBS and NIDI figures show 43% of 2023 graduates never moved out during study. The shift tracks room shortages, rental reform, and uneven access between HBO and university students.',
        readTime: '9 min read',
        date: '2026-07-22',
        category: 'Retention',
        icon: TrendingUp,
      },
      {
        slug: 'student-housing-loneliness-netherlands',
        title:
          'Student Housing Loneliness in the Netherlands: What the Data Actually Show',
        excerpt:
          'Kences and CBS figures show fewer students live on their own. Room shortages, studio campuses, and verkamering pressure reshape loneliness as a housing indicator.',
        readTime: '8 min read',
        date: '2026-07-15',
        category: 'Wellbeing',
        icon: Brain,
      },
      {
        slug: 'international-student-housing-rights-netherlands',
        title:
          'International Student Housing Rights in the Netherlands: What Happens After Move-In',
        excerpt:
          'LSVb logged 263 international housing help requests in 2026. From illegal rents to vanishing huurteams, here is why tenant rights fail to activate under shortage pressure.',
        readTime: '8 min read',
        date: '2026-07-08',
        category: 'Safety',
        icon: Shield,
      },
      {
        slug: 'student-housing-co-living-rules-netherlands',
        title:
          'Student Co-Living Rules Are Blocking Dutch Housing Supply',
        excerpt:
          'National policy wants easier room sharing, but municipal parking norms, permit rules, and split-housing limits still remove thousands of student rooms from the market each year.',
        readTime: '9 min read',
        date: '2026-07-01',
        category: 'Housing',
        icon: TrendingUp,
      },
      {
        slug: 'roommate-conflict-resolution-tips-netherlands',
        title: 'Conflicten met huisgenoten oplossen: tips voor Nederlandse studenten',
        excerpt:
          'Netheid en geluid domineren geschillen. GMJV 2024, Resto VanHarte en universitaire begeleiding laten zien hoe je de-escaleert vóór cijfers lijden.',
        readTime: '8 min lezen',
        date: '2026-06-10',
        category: 'Welzijn',
        icon: Shield,
      },
      {
        slug: 'international-student-housing-netherlands-isolation',
        title:
          'Internationale studentenhuisvesting in Nederland: waar data en integratierisico elkaar raken',
        excerpt:
          'Kences-cijfers via NOS, Nuffic over vertrek na afstuderen, en gemeentelijke verwijzingen in Breda maken zichtbaar waarom kamertoegang een integratie-indicator is.',
        readTime: '9 min lezen',
        date: '2026-05-20',
        category: 'Integratie',
        icon: Users,
      },
      {
        slug: 'student-housing-shortage-retention-roi',
        title: 'Studentenhuisvesting als retentiepost: wat Nederlandse cijfers zeggen over thuiswonen',
        excerpt:
          'Media laten zien dat krapte en huren doorwerken in thuiswonen en lange zoektochten. Een beknopt beeld voor beleid en onderwijs: verborgen kosten en waar matching infra oplevert.',
        readTime: '9 min lezen',
        date: '2026-05-13',
        category: 'Huisvesting',
        icon: TrendingUp,
      },
      {
        slug: 'student-housing-gap-retention-roi',
        title:
          'Meer dan een bed: de verborgen ROI van de studentenhuisvestingskloof vóór je retentie kraakt',
        excerpt:
          'Kamertekorten en een verkeerde match zijn geen randzaken. Ze raken welzijn, cijfers en volhoudbaarheid - terwijl vroege intake en compatibiliteit zich upstream terugverdienen.',
        readTime: '9 min lezen',
        date: '2026-05-06',
        category: 'Retentie',
        icon: BookOpen,
      },
      {
        slug: 'move-in-week-red-flags',
        title: 'Red flags in je eerste woonweek',
        excerpt:
          'Vaak voel je binnen twee weken al of een woonsituatie niet klopt. Leer welke signalen je serieus moet nemen en wat je nog kunt bijsturen.',
        readTime: '7 min lezen',
        date: '2026-02-09',
        category: 'Welzijn',
        icon: Shield,
      },
      {
        slug: 'group-chats-ground-rules',
        title: 'Groepsapps & huisregels: afspraken maken zonder de sfeer te slopen',
        excerpt:
          'Voorkom passief-agressieve appjes om 01.00 uur. Gebruik de vragen van Domu Match als basis voor simpele, duidelijke huisregels.',
        readTime: '7 min lezen',
        date: '2026-02-02',
        category: 'Grenzen',
        icon: BookOpen,
      },
      {
        slug: 'when-dishes-equal-disrespect',
        title: 'Als afwas = disrespect: hoe kleine taken grote irritaties worden',
        excerpt:
          'Het gaat zelden om één bord. Begrijp de psychologie achter klusjes in een gedeelde keuken en hoe je matcht met mensen die meedoen.',
        readTime: '7 min lezen',
        date: '2026-01-27',
        category: 'Compatibiliteit',
        icon: BookOpen,
      },
      {
        slug: 'night-owl-vs-8am-lecture',
        title: 'Nachtbraker vs. 8‑uurcollege: match je slaapschema vóórdat het botst',
        excerpt:
          'Slaap is je stille superkracht. Lees hoe verschillende ritmes je cijfers raken en hoe Domu Match helpt dat te voorkomen.',
        readTime: '8 min lezen',
        date: '2026-01-20',
        category: 'Gezondheid',
        icon: Brain,
      },
      {
        slug: 'surviving-the-winter-blues',
        title: 'Overleven in de winterdip: waarom huisgenoten nu extra tellen',
        excerpt:
          'Donkere dagen en tentamenstress maken je kwetsbaarder voor somberheid. De juiste huisgenoten kunnen dat lichter maken.',
        readTime: '8 min lezen',
        date: '2026-01-10',
        category: 'Welzijn',
        icon: Shield,
      },
      {
        slug: 'introverts-survival-guide-shared-living',
        title: 'De overlevingsgids voor introverten in een studentenhuis',
        excerpt:
          'Als je sociale batterij snel leeg is, moet thuis een laadpunt zijn - geen extra podium. Match met mensen die dat begrijpen.',
        readTime: '8 min lezen',
        date: '2026-01-03',
        category: 'Welzijn',
        icon: BookOpen,
      },
      {
        slug: 'why-im-clean-is-a-lie',
        title: 'Waarom “ik ben netjes” weinig zegt (en wat je beter kunt vragen)',
        excerpt:
          '“Netjes” is subjectief. Leer hoe je op gedrag matcht in plaats van op vage labels, zodat afwas geen oorlog wordt.',
        readTime: '7 min lezen',
        date: '2025-12-15',
        category: 'Compatibiliteit',
        icon: BookOpen,
      },
      {
        slug: 'hidden-cost-of-wrong-roommate',
        title: 'De verborgen kosten van de verkeerde huisgenoot',
        excerpt:
          'Een slechte match kost meer dan alleen huur. Lees hoe contractbreuk, verhuizen en slechtere cijfers samen optellen - en hoe je dat voorkomt.',
        readTime: '7 min lezen',
        date: '2025-12-05',
        category: 'Financiën',
        icon: BookOpen,
      },
      {
        slug: 'third-wheel-policy-significant-others',
        title: 'De “derde wiel”-regel: partners in een gedeeld huis',
        excerpt:
          'Wanneer partners vaak blijven slapen, verandert je huis stilletjes in een driepersoonshuishouden. Leer hoe je eerlijke afspraken maakt over logees, ruimte en kosten.',
        readTime: '7 min lezen',
        date: '2025-11-28',
        category: 'Grenzen',
        icon: Shield,
      },
      {
        slug: 'best-friend-trap-worst-roommate',
        title: 'De “beste vriend”-valkuil: waarom je bestie geen ideale huisgenoot hoeft te zijn',
        excerpt:
          'Vriendschap garandeert geen wooncompatibiliteit. Ontdek hoe je je relatie én je studie beschermt door op gewoontes te matchen in plaats van op gevoel.',
        readTime: '7 min lezen',
        date: '2025-11-20',
        category: 'Compatibiliteit',
        icon: BookOpen,
      },
      {
        slug: 'how-to-find-a-great-roommate',
        title: 'Zo vind je een fijne huisgenoot',
        excerpt:
          'Evidence-based tips voor harmonieus samenwonen. Leer hoe je de Nederlandse studentenhuisvestingsmarkt navigeert en je ideale match vindt.',
        readTime: '4 min lezen',
        date: '2025-11-15',
        category: 'Compatibiliteit',
        icon: BookOpen,
      },
      {
        slug: 'safety-checklist-for-student-renters',
        title: 'Veiligheidschecklist voor studenthuurders',
        excerpt:
          'Verificatie, contracten en best practices voor veilig wonen in Nederland. Bescherm jezelf tegen fraude en ken je huurdersrechten.',
        readTime: '5 min lezen',
        date: '2025-11-10',
        category: 'Veiligheid',
        icon: Shield,
      },
      {
        slug: 'why-explainable-ai-matters',
        title: 'Waarom uitlegbare AI belangrijk is',
        excerpt:
          'Begrijp je matches en neem betere beslissingen. Zie hoe transparantie in AI-matching aansluit bij EU-regels en je rechten beschermt.',
        readTime: '8 min lezen',
        date: '2025-11-05',
        category: 'Technologie',
        icon: Brain,
      },
    ],
  },
}

export function BlogContent() {
  const { locale } = useApp()
  const t = content[locale]
  const reducedMotion = useReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)

  const categories = useMemo(() => {
    const seen = new Set<string>()
    const ordered: string[] = []
    for (const post of t.posts) {
      if (!seen.has(post.category)) {
        seen.add(post.category)
        ordered.push(post.category)
      }
    }
    return ordered.sort((a, b) => a.localeCompare(b, locale === 'nl' ? 'nl' : 'en'))
  }, [t.posts, locale])

  const filteredPosts = useMemo(() => {
    const posts = selectedCategory
      ? t.posts.filter((post) => post.category === selectedCategory)
      : t.posts
    return [...posts].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )
  }, [t.posts, selectedCategory])

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE))

  useEffect(() => {
    setSelectedCategory(null)
    setCurrentPage(1)
  }, [locale])

  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  const pagePosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  )

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale === 'nl' ? 'nl-NL' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    [locale]
  )

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    const grid = document.getElementById('blog-posts-grid')
    grid?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Hero section (light, homepage-aligned) */}
      <Section className="relative overflow-hidden pt-14 md:pt-20 lg:pt-20 pb-4 md:pb-5 lg:pb-5">
        <Container className="relative z-10">
          <motion.div
            className="mx-auto max-w-4xl text-center"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={reducedMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/55 px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-[0_10px_24px_rgba(15,23,42,0.08)] backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600/70" aria-hidden />
              Domu Match Blog
            </div>
            <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-slate-900">
              <span className="text-slate-900">{t.title}</span>
            </h1>
            <p className="mt-4 text-lg md:text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed">
              {t.subtitle}
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Blog post cards */}
      <Section className="relative overflow-visible pt-2 md:pt-3 lg:pt-3 pb-16 md:pb-24 lg:pb-24">
        <Container className="relative z-10">
          <div
            className="mb-8 md:mb-10"
            role="group"
            aria-label={t.filterLabel}
          >
            <p className="mb-3 text-center text-sm font-medium text-slate-600">
              {t.filterLabel}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handleCategoryChange(null)}
                aria-pressed={selectedCategory === null}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200',
                  'backdrop-blur-xl shadow-[0_8px_20px_rgba(15,23,42,0.06)]',
                  selectedCategory === null
                    ? 'border-blue-600/30 bg-blue-600 text-white shadow-[0_10px_24px_rgba(37,99,235,0.25)]'
                    : 'border-white/70 bg-white/55 text-slate-700 hover:bg-white/75'
                )}
              >
                {t.allCategories}
              </button>
              {categories.map((category) => {
                const isActive = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    aria-pressed={isActive}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200',
                      'backdrop-blur-xl shadow-[0_8px_20px_rgba(15,23,42,0.06)]',
                      isActive
                        ? 'border-blue-600/30 bg-blue-600 text-white shadow-[0_10px_24px_rgba(37,99,235,0.25)]'
                        : 'border-white/70 bg-white/55 text-slate-700 hover:bg-white/75'
                    )}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          <div
            id="blog-posts-grid"
            className="grid scroll-mt-24 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {pagePosts.length === 0 ? (
              <p className="col-span-full text-center text-slate-600 py-12">
                {t.noResults}
              </p>
            ) : (
              pagePosts.map((post, index) => {
                const Icon = post.icon

                return (
                  <motion.div
                    key={post.slug}
                    initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
                    animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.06 }}
                  >
                    <Link href={`/blog/${post.slug}`} className="block h-full group">
                      <div
                        className={cn(
                          'h-full flex flex-col p-6 md:p-8 transition-all duration-300',
                          'rounded-3xl border border-white/60 bg-white/45 backdrop-blur-xl shadow-[0_18px_50px_rgba(15,23,42,0.08)]',
                          'hover:bg-white/60 hover:shadow-[0_22px_60px_rgba(15,23,42,0.10)]'
                        )}
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className="h-12 w-12 rounded-2xl bg-white/60 border border-white/70 flex items-center justify-center group-hover:bg-white/75 transition-colors shadow-[0_10px_24px_rgba(15,23,42,0.08)]">
                            <Icon className="h-6 w-6 text-blue-700" />
                          </div>
                          <span className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                            {post.category}
                          </span>
                        </div>

                        <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 group-hover:text-slate-800 transition-colors">
                          {post.title}
                        </h2>

                        <p className="text-slate-700 mb-6 flex-1 leading-relaxed">
                          {post.excerpt}
                        </p>

                        <div className="flex flex-col gap-3">
                          <div className="flex items-center justify-between text-xs text-slate-600">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5" />
                              <span>{dateFormatter.format(new Date(post.date))}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5" />
                              <span>{post.readTime}</span>
                            </div>
                          </div>
                          <span
                            className={cn(
                              'inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5',
                              'bg-indigo-500 text-sm font-semibold text-white',
                              'shadow-[0_0_20px_-5px_rgba(99,102,241,0.5)]',
                              'transition-colors group-hover:bg-indigo-600'
                            )}
                          >
                            {t.readArticle}
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                )
              })
            )}
          </div>

          {totalPages > 1 && (
            <nav
              className="mt-10 md:mt-12 flex flex-col items-center gap-4 pb-2"
              aria-label="Blog pagination"
            >
              <p className="text-sm text-slate-600">{t.pageOf(currentPage, totalPages)}</p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage <= 1}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200',
                    'backdrop-blur-xl',
                    currentPage <= 1
                      ? 'cursor-not-allowed border-white/40 bg-white/30 text-slate-400'
                      : 'border-white/70 bg-white/55 text-slate-700 hover:bg-white/75'
                  )}
                >
                  <ChevronLeft className="h-4 w-4" />
                  {t.previousPage}
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    aria-current={page === currentPage ? 'page' : undefined}
                    className={cn(
                      'min-w-9 h-9 rounded-full border text-xs font-semibold transition-all duration-200',
                      'backdrop-blur-xl',
                      page === currentPage
                        ? 'border-blue-600/30 bg-blue-600 text-white'
                        : 'border-white/70 bg-white/55 text-slate-700 hover:bg-white/75'
                    )}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200',
                    'backdrop-blur-xl',
                    currentPage >= totalPages
                      ? 'cursor-not-allowed border-white/40 bg-white/30 text-slate-400'
                      : 'border-white/70 bg-white/55 text-slate-700 hover:bg-white/75'
                  )}
                >
                  {t.nextPage}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </nav>
          )}
        </Container>
      </Section>
    </>
  )
}
