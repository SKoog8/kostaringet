// Gratis-adventskalendern på /adventskalender/.
// Morgonkörningen lägger till dagens lucka varje dag 1–24 december (se docs/daglig-rutin.md, steg 5e).
// Varje lucka ska peka på något som är kontrollerat på företagets egen sida samma dag, precis som erbjudandena.
// Luckor för kommande dagar visas låsta på sidan, även om de redan finns här.

export const year = 2026;

export type Lucka = {
  day: number;
  /** Kort rubrik, gärna med det gratis först. */
  title: string;
  /** En–tre meningar med egen text. Kopiera aldrig från andra sajter. */
  text: string;
  /** Länk till ett erbjudande, en guide eller en temasida på sajten. */
  href: string;
  linkText: string;
  /** Erbjudandets id, om luckan gäller ett erbjudande. Då visas en notis om erbjudandet har gått ut. */
  offer?: string;
};

export const luckor: Lucka[] = [
  {
    day: 1,
    title: 'Gratis kattströ och spade från ToaLätt',
    text: 'Julklapp till katten: ToaLätt skickar 10 liter kattströ och en kattlådespade utan kostnad. Du fyller bara i namn och adress, men erbjudandet gäller bara till 6 december.',
    href: '/gratis/toalatt-gratis-kattstro-julklapp/',
    linkText: 'Så beställer du',
    offer: 'toalatt-gratis-kattstro-julklapp',
  },
  {
    day: 2,
    title: 'Spotify Premium gratis i tre månader',
    text: 'Har du aldrig haft Spotify Premium kan du få tre månader för 0 kr, så räcker det över hela jul och nyår. Erbjudandet gäller till 31 december.',
    href: '/gratis/spotify-premium-3-manader-gratis/',
    linkText: 'Läs villkoren',
    offer: 'spotify-premium-3-manader-gratis',
  },
  {
    day: 3,
    title: 'Fem gratis prover på Garniers C-vitaminkräm',
    text: 'Garnier skickar fem prover på sin lätta C-vitaminkräm hem i brevlådan, helt utan kostnad. Totalt finns 40 000 prover, så det gäller så länge lagret räcker.',
    href: '/gratis/garnier-gratis-varuprover-vitamin-c/',
    linkText: 'Så beställer du',
    offer: 'garnier-gratis-varuprover-vitamin-c',
  },
  {
    day: 4,
    title: 'En tidning som är gratis på riktigt',
    text: 'Forskningsrådet Forte skickar Forte Magasin hem i brevlådan två gånger om året, med reportage om hälsa, arbetsliv och välfärd. Prenumerationen är kostnadsfri och blir aldrig betald.',
    href: '/gratis/forte-magasin-gratis-prenumeration/',
    linkText: 'Så prenumererar du',
    offer: 'forte-magasin-gratis-prenumeration',
  },
  {
    day: 5,
    title: 'Låna skidor och skridskor gratis i vinter',
    text: 'På Fritidsbanken lånar du sport- och friluftsutrustning helt gratis i 14 dagar. Perfekt när snön kommer och barnen vill prova skridskor eller längdskidor. Kolla lagret på webben innan du går dit.',
    href: '/gratis/fritidsbanken-lana-sportutrustning-gratis/',
    linkText: 'Så lånar du',
    offer: 'fritidsbanken-lana-sportutrustning-gratis',
  },
  {
    day: 6,
    title: 'Amazon Prime gratis i 30 dagar',
    text: 'Ska julklapparna beställas på nätet? Amazon Prime går att prova gratis i 30 dagar, med fri frakt på Prime-varor och Prime Video. Säg upp innan provperioden är slut om du inte vill fortsätta.',
    href: '/gratis/amazon-prime-30-dagar-gratis/',
    linkText: 'Läs villkoren',
    offer: 'amazon-prime-30-dagar-gratis',
  },
  {
    day: 7,
    title: 'Gratis välkomstgåva till blivande föräldrar',
    text: 'Väntar du barn? Medlemskapet i Liberoklubben är helt gratis, och som ny medlem får du en välkomstgåva. Du får också tips genom graviditeten och kan samla poäng på blöjor.',
    href: '/gratis/liberoklubben-valkomstgava/',
    linkText: 'Så går du med',
    offer: 'liberoklubben-valkomstgava',
  },
  {
    day: 8,
    title: 'En väggkalender för 2027 med valpar',
    text: 'Synskadades Riksförbund skickar Valpkalendern 2027 kostnadsfritt, med bilder på valpar som en dag kan bli ledarhundar. Ett inbetalningskort följer med, men att ge en gåva är frivilligt.',
    href: '/gratis/srf-valpkalendern-gratis/',
    linkText: 'Så beställer du',
    offer: 'srf-valpkalendern-gratis',
  },
  {
    day: 9,
    title: 'Tidningar till julledigheten',
    text: 'Readly går att prova gratis i två månader, med tusentals magasin och dagstidningar i en app. Därefter kostar det 149 kr i månaden utan bindningstid, så skriv upp datumet när provperioden tar slut.',
    href: '/gratis/readly-2-manader-gratis/',
    linkText: 'Läs villkoren',
    offer: 'readly-2-manader-gratis',
  },
  {
    day: 10,
    title: 'Ljudböcker till julresan',
    text: 'Bokus Play går att prova gratis i 30 dagar, med 30 timmars lyssning och läsning. Därefter kostar det från 79 kr i månaden utan bindningstid, så lägg in en påminnelse innan provperioden tar slut.',
    href: '/gratis/bokus-play-30-dagar-gratis/',
    linkText: 'Läs villkoren',
    offer: 'bokus-play-30-dagar-gratis',
  },
  {
    day: 11,
    title: 'Varuprov till klasskassan',
    text: 'Ska klassen eller laget samla pengar till våren? Ravelli skickar ett gratis och icke-bindande varupaket med några produkter och en katalog, så att ni kan känna på kvaliteten innan ni bestämmer er.',
    href: '/gratis/ravelli-gratis-varuprov-klass-lag/',
    linkText: 'Så beställer du',
    offer: 'ravelli-gratis-varuprov-klass-lag',
  },
  {
    day: 12,
    title: 'Ett år med tidningar',
    text: 'Är du mellan 18 och 25 år kan du läsa Expressen +Allt gratis i 12 månader, med DN.se och lokala nyhetssajter. Prenumerationen avslutas automatiskt, så det finns inget att säga upp.',
    href: '/gratis/expressen-allt-18-25-ar-12-manader-gratis/',
    linkText: 'Så gör du',
    offer: 'expressen-allt-18-25-ar-12-manader-gratis',
  },
  {
    day: 13,
    title: 'Biltidning för vintervägarna',
    text: 'Vi Bilägare låter nya kunder läsa Premium gratis i en månad, med alla artiklar och e-tidningen. Inget kontokort behövs och prenumerationen förnyas inte automatiskt.',
    href: '/gratis/vi-bilagare-premium-1-manad-gratis/',
    linkText: 'Läs mer',
    offer: 'vi-bilagare-premium-1-manad-gratis',
  },
  {
    day: 14,
    title: 'Startpaket till den som väntar barn',
    text: 'BabyBox är ett gratis startpaket med produkter och varuprover för gravida. Den hämtas gratis i en Lekia- eller Babya-butik, eller skickas hem för 69 kr. En låda per hushåll.',
    href: '/gratis/babybox-gratis-startpaket/',
    linkText: 'Så beställer du',
    offer: 'babybox-gratis-startpaket',
  },
  {
    day: 15,
    title: 'Ljudböcker till jullovet',
    text: 'Nextory går att prova gratis i 14 dagar, med 30 timmars läsning och lyssning. Efter provperioden kostar det från 89 kr i månaden, så avsluta i tid om du bara vill prova.',
    href: '/gratis/nextory-ljudbocker-30-dagar-gratis/',
    linkText: 'Läs villkoren',
    offer: 'nextory-ljudbocker-30-dagar-gratis',
  },
  {
    day: 16,
    title: 'Film, ljudböcker och poddar i jul',
    text: 'Med Trippel provar du Viaplay, Storytel och Podme gratis den första månaden. Välj fliken utan bindningstid om du vill kunna säga upp efter 30 dagar, annars binder du dig i ett år.',
    href: '/gratis/trippel-viaplay-storytel-podme-30-dagar/',
    linkText: 'Läs villkoren',
    offer: 'trippel-viaplay-storytel-podme-30-dagar',
  },
  {
    day: 17,
    title: 'Testa tapeten innan nyår',
    text: 'Funderar du på att tapetsera om i mellandagarna? Studio Lisa Bengtsson skickar gratis tapetprover, upp till tio per beställning, så att du kan se färg och mönster på väggen innan du bestämmer dig.',
    href: '/gratis/studio-lisa-bengtsson-gratis-tapetprover/',
    linkText: 'Läs villkoren',
    offer: 'studio-lisa-bengtsson-gratis-tapetprover',
  },
  {
    day: 18,
    title: 'En trygghet för dig som väntar barn',
    text: 'ICA Försäkrings gravidförsäkring finns i en gratisversion. Du kan aktivera den när du vill under graviditeten, och den gäller från vecka 22 tills barnet är sex månader. Kom ihåg att teckna en egen barnförsäkring efter BB.',
    href: '/gratis/ica-forsakring-gratis-gravidforsakring/',
    linkText: 'Läs villkoren',
    offer: 'ica-forsakring-gratis-gravidforsakring',
  },
  {
    day: 19,
    title: 'Fira födelsedagen med gratis fika',
    text: 'Är du OK-medlem får du en kupong i OKQ8-appen på födelsedagen, värd en kopp kaffe och ett fikabröd på stationen. Medlemskapet kräver en insats, som du får tillbaka om du går ur.',
    href: '/gratis/okq8-gratis-fika-fodelsedag/',
    linkText: 'Läs villkoren',
    offer: 'okq8-gratis-fika-fodelsedag',
  },
  {
    day: 20,
    title: 'Ny klädsel till soffan efter jul',
    text: 'Soferia skickar upp till fem tygprover gratis hem till dig, så att du kan känna på färg och struktur innan du väljer överdrag till dina IKEA-möbler. Gratisleveransen tar 6–9 arbetsdagar, så proverna hinner fram till mellandagarna eller nyår.',
    href: '/gratis/soferia-gratis-tygprover/',
    linkText: 'Läs villkoren',
    offer: 'soferia-gratis-tygprover',
  },
  {
    day: 21,
    title: 'En gåva till dig som är gravid',
    text: 'Gravidappen One Million Babies bygger på data från över en miljon svenska graviditeter och är gratis att ladda ner. Via appen kan du också få ett gratis välkomstpaket med produkter till dig och bebisen.',
    href: '/gratis/one-million-babies-gratis-valkomstpaket/',
    linkText: 'Läs villkoren',
    offer: 'one-million-babies-gratis-valkomstpaket',
  },
  {
    day: 22,
    title: 'Ljudböcker till julledigheten',
    text: 'BookBeat har 30 dagars gratis provperiod med 20 timmars lyssning och läsning, lagom för julresan och mellandagarna. Därefter kostar det från 99 kr i månaden, utan bindningstid, så skriv upp när provperioden tar slut.',
    href: '/gratis/bookbeat-ljudbocker-30-dagar-gratis/',
    linkText: 'Läs villkoren',
    offer: 'bookbeat-ljudbocker-30-dagar-gratis',
  },
  {
    day: 23,
    title: 'Ett babypaket att hämta i butik',
    text: 'Väntar du barn eller har nyss fått barn kan du boka BabySams gratis babypaket med produkter och prover från kända märken. Du blir medlem i Klubb BabySam, som är gratis, och hämtar paketet i butik inom tre månader.',
    href: '/gratis/babysam-gratis-babypaket/',
    linkText: 'Läs villkoren',
    offer: 'babysam-gratis-babypaket',
  },
  {
    day: 24,
    title: 'Läsning till julhelgen',
    text: 'God jul! Som ny prenumerant läser du Expressen Premium gratis i tre månader, med nyheter, reportage och poddar. Därefter kostar det 99 kr i månaden tills vidare, utan bindningstid, så skriv upp när de tre månaderna tar slut.',
    href: '/gratis/expressen-premium-3-manader-gratis/',
    linkText: 'Läs villkoren',
    offer: 'expressen-premium-3-manader-gratis',
  },
];
