/* =========================================================
   Boxing Club Ladorishti - main.js
   Handles: language switching, nav highlighting, mobile menu,
            gallery lightbox
   ========================================================= */

(function () {
  'use strict';

  /* -- Inlined translations (avoids dynamic script loading on GitHub Pages) -- */
  const TRANSLATIONS = {
    de: {
      nav_home:      'Startseite',
      nav_about:     'Über uns',
      nav_training:  'Training & Preise',
      nav_trainers:  'Trainer',
      nav_gallery:   'Galerie',
      nav_contact:   'Kontakt',
      hero_tag:      'Willkommen in Illnau',
      hero_title:    'Stärke beginnt hier.',
      hero_sub:      'Boxen für Kinder, Jugendliche und Erwachsene – in einer freundlichen und respektvollen Umgebung in Illnau, Zürich.',
      hero_cta1:     'Training & Preise',
      hero_cta2:     'Kontakt aufnehmen',
      fact1_num:  '3+',
      fact1_lbl:  'Trainingsangebote',
      fact2_num:  '2×',
      fact2_lbl:  'Training pro Woche (CH)',
      fact3_num:  '20+',
      fact3_lbl:  'Jahre Erfahrung',
      fact4_num:  '🏆',
      fact4_lbl:  'Turniersiege',
      home_why_title:   'Warum Boxing Club Ladorisht?',
      home_why_sub:     'Mehr als nur Sport – ein Ort für persönliche Entwicklung',
      feat1_title:  'Fitness & Kraft',
      feat1_text:   'Boxen ist eines der effektivsten Ganzkörper-Workouts – du verbrennst Kalorien, baust Muskeln auf und verbesserst deine Ausdauer. Ideal für alle, die fit bleiben oder ihre Körperform verbessern möchten.',
      feat2_title:  'Erfahrene Trainer',
      feat2_text:   'Unsere Trainer sind erfahrene Box-Coaches mit langjähriger Wettkampferfahrung auf internationalem Niveau. Du lernst von den Besten – sicher, motivierend und auf dein Niveau abgestimmt.',
      feat3_title:  'Selbstverteidigung',
      feat3_text:   'Boxen stärkt nicht nur den Körper, sondern auch das Selbstbewusstsein. Du lernst dich zu schützen und entwickelst mentale Stärke – wertvolle Fähigkeiten für den Alltag.',
      feat4_title:  'Wettkampf & Gemeinschaft',
      feat4_text:   'Wer möchte, kann an regionalen und internationalen Turnieren teilnehmen. Wer einfach Sport treiben will, findet bei uns eine starke, unterstützende Gemeinschaft.',
      home_info_days:      'Do & Sa',
      home_info_time:      '18:00 – 19:30 Uhr',
      home_info_loc:       'Illnau-Effretikon',
      home_info_addr:      'Kempttalstrasse 56, 8308',
      home_info_age:       'Ab 8 Jahren',
      home_info_levels:    'Alle Level willkommen',
      home_info_trial:     'Probetraining',
      home_info_trial_sub: 'Kostenlos & unverbindlich',
      home_info_phone_sub: 'Jetzt anrufen',
      home_for_title: 'Für wen ist Boxen?',
      home_for_sub:   'Boxen ist für jeden – unabhängig von Alter, Erfahrung oder Ziel',
      home_for1_title: 'Kinder & Jugendliche',
      home_for1_text:  'Ab 8 Jahren. Koordination, Disziplin und Selbstvertrauen – spielerisch und sicher vermittelt.',
      home_for2_title: 'Fitness-Einsteiger',
      home_for2_text:  'Keine Vorkenntnisse nötig. Boxen als Fitnesstraining – für Ausdauer, Energie und eine bessere Körperform.',
      home_for3_title: 'Ambitionierte Sportler',
      home_for3_text:  'Wettkampftraining auf hohem Niveau. Wir haben die Kontakte und Erfahrung, um dich bis in den Profiboxsport zu begleiten.',
      home_for4_title: 'Stressabbau & mentale Stärke',
      home_for4_text:  'Boxen ist ein effektiver Ausgleich zum Alltag. Du baust Stress ab, tankst neue Energie und stärkst deine mentale Belastbarkeit.',
      home_location_title: 'Wo wir sind',
      home_location_sub:   'Gut erreichbar in Illnau-Effretikon – zwischen Winterthur und Zürich',
      home_location_text:  'Der Boxing Club Ladorisht befindet sich an der Kempttalstrasse 56 in Illnau-Effretikon, Kanton Zürich – gut erreichbar mit dem Auto und öffentlichen Verkehrsmitteln. Wir trainieren jeden Donnerstag und Samstag von 18:00 bis 19:30 Uhr. Das erste Training ist kostenlos und unverbindlich.',
      tournaments_title: 'Turniere & Highlights',
      tournaments_sub:   'Aktuelle Wettkampfergebnisse auf Instagram',
      tournaments_ig_link: '📷 Mehr auf Instagram ansehen',
      sponsors_title: 'Unsere Sponsoren',
      sponsors_sub:   'Herzlichen Dank an die Unternehmen, die unseren Club unterstützen',
      home_cta_title: 'Bereit für dein erstes Training?',
      home_cta_text:  'Komm einfach vorbei – kein Vertrag, kein Druck. Melde dich bei uns und wir zeigen dir alles.',
      home_cta_btn:   'Jetzt Kontakt aufnehmen',
      about_title:    'Über uns',
      about_hero_sub: 'Unsere Geschichte, unsere Trainer, unsere Werte',
      about_h2:       'Boxing Club Ladorisht – Boxen mit Tradition',
      about_p1:       'Der Boxing Club Ladorisht wurde im Jahr 2004 im Dorf Ladorisht in Nordmazedonien gegründet. Der Name des Clubs ist ein Zeichen von Stolz, Tradition und tiefer Verbundenheit mit der Heimat. Seit 2014 ist der Verein auch offiziell in der Schweiz aktiv – mit Sitz in Illnau-Effretikon, Kanton Zürich.',
      about_p2:       'Heute zählt der Club rund 50 aktive Mitglieder in beiden Ländern und wird von 4 erfahrenen Trainern betreut – 2 in der Schweiz, 2 in Nordmazedonien. Wir bieten Boxtraining für Kinder, Jugendliche und Erwachsene ab 8 Jahren an.',
      about_p3:       'Unser Verein nimmt regelmässig an internationalen Turnieren teil, darunter Weltmeisterschaften sowie WKU- und GBA-Wettkämpfe. Disziplin, Respekt und Teamgeist sind die Grundwerte, die wir jedem Mitglied vermitteln.',
      about_affil:    'Weg in den Profiboxsport – Wir verfügen über die richtigen Kontakte und Möglichkeiten, um talentierte Sportler auf dem Weg in den Profiboxsport zu unterstützen.',
      about_affil_note: '',
      about_stat1: 'Gründungsjahr',
      about_stat2: 'Aktive Mitglieder',
      about_stat3: 'Erfahrene Trainer',
      about_stat4: '2 Länder',
      about_stat5: 'WM & WKU Teilnahmen',
      about_history_title: 'Unsere Geschichte',
      about_history_sub:   'Von Nordmazedonien in die Schweiz – eine Reise voller Leidenschaft',
      about_history_p1: 'Alles begann im Jahr 2004 im kleinen Dorf Ladorisht in Nordmazedonien. Mit einer Gruppe begeisterter Boxer, einem klaren Ziel und viel Herzblut entstand ein Verein, der heute weit über die Landesgrenzen hinaus bekannt ist. Der Name «Ladorisht» trägt die Wurzeln und die Identität des Clubs – er steht für Zusammenhalt, Disziplin und die Liebe zum Boxsport.',
      about_history_p2: 'Im Jahr 2014 brachten die Gründer diesen Geist in die Schweiz. Seither ist der Boxing Club Ladorisht offiziell in Illnau-Effretikon aktiv und hat sich zu einem festen Bestandteil der lokalen Sportgemeinschaft im Kanton Zürich entwickelt.',
      about_success_title: 'Erfolge & Highlights',
      about_success_sub:   'Wettkampfgeist auf höchstem Niveau',
      about_ath1_name: 'Arsim Etemi',
      about_ath1_desc: 'Aktiver Profiboxer – Aushängeschild des Clubs auf internationalem Niveau.',
      about_ath2_name: 'Shpendi Etemi',
      about_ath2_desc: 'Boxte auf höchstem Niveau in der deutschen Föderation – heute Trainer und Präsident des Clubs.',
      about_ath3_name: 'Enes Hoxha & Florian Pazaj',
      about_ath3_desc: 'Junge Talente mit starken Leistungen – Enes bereits mit 11 Jahren auf internationalem Parkett aktiv.',
      about_success_note: 'Der Club nahm an Weltmeisterschaften sowie an WKU- und GBA-Wettkämpfen teil.',
      about_training_title: 'Training für alle',
      about_training_sub:   'Wettkampf, Fitness oder Selbstverteidigung – wir haben das Richtige für dich',
      about_tr1_title: 'Ab 8 Jahren',
      about_tr1_text:  'Boxen für Kinder und Jugendliche – spielerisch, sicher und mit Spass.',
      about_tr2_title: 'Erwachsene',
      about_tr2_text:  'Fitness, Stressabbau und Selbstverteidigung – oder der nächste Wettkampf.',
      about_tr3_title: 'Wettkampf',
      about_tr3_text:  'Regelmässige Turnierteilnahmen auf nationaler und internationaler Ebene.',
      about_tr4_title: 'Probetraining gratis',
      about_tr4_text:  'Komm einfach vorbei – das erste Training ist kostenlos.',
      val1: 'Disziplin',
      val2: 'Respekt',
      val3: 'Teamgeist',
      val4: 'Wettkampfgeist',
      val5: 'Fairness',
      val6: 'Gemeinschaft',
      about_values_title: 'Unsere Werte',
      training_title:   'Training & Preise',
      training_hero_sub: 'Trainingszeiten und Mitgliedschaftsbeiträge',
      training_sched_title: 'Trainingsangebote',
      training_sched_sub:   'Wähle das passende Programm – alle Level willkommen',
      cat_adults:   'Erwachsene',
      cat_women:    'Frauen',
      cat_youth:    'Jugendliche (bis 12 J.)',
      cat_boxing:   'Boxtraining',
      lbl_mo: 'Mo & Mi',
      lbl_fr: 'Freitag',
      lbl_di: 'Dienstag',
      lbl_th: 'Donnerstag',
      lbl_sa: 'Samstag',
      lbl_monthly:   'Monatlich',
      lbl_halfyear:  '½ Jährlich',
      lbl_yearly:    'Jährlich',
      price_note:    '* Preise gemäss letzter bekannter Preisliste. Bitte beim Trainer bestätigen.',
      price_tbc:     'Preis auf Anfrage',
      training_info_title: 'Gut zu wissen',
      training_info1: 'Keine Vorkenntnisse erforderlich – alle Level sind herzlich willkommen.',
      training_info2: 'Beim ersten Training einfach vorbeikommen und reinschnuppern.',
      training_info3: 'Passende Ausrüstung kann über unseren Partner kampfsport-shop.ch bezogen werden.',
      training_info4: 'Mitgliedschaft monatlich kündbar (bei Monatsbeitrag).',
      trainers_title:   'Unsere Trainer',
      trainers_hero_sub: 'Erfahren, leidenschaftlich, motivierend',
      trainer1_name:  'Shpendi Etemi',
      trainer1_role:  'Trainer & Präsident',
      trainer1_bio:   'Shpendi Etemi ist Trainer und Präsident des Boxing Club Ladorisht. Er boxte auf hohem Niveau in der deutschen Föderation und gibt heute sein Wissen als Coach und Vereinsleiter weiter.',
      trainer2_name:  'Shëndrit Dauti',
      trainer2_role:  'Manager des Klubs und der Turniere',
      trainer2_bio:   'Shëndrit Dauti verantwortet die Organisation des Boxing Club Ladorisht sowie die Durchführung aller Turniere und Wettkampfveranstaltungen.',
      badge_wku:    'WKU Swiss',
      badge_youth:  'Jugendtraining',
      badge_comp:   'Wettkampf',
      badge_fitness: 'Fitness',
      trainers_note: '* Vollständige Biografien und aktuelle Fotos werden nach Bestätigung durch die Trainer ergänzt.',
      gallery_title:    'Galerie',
      gallery_hero_sub: 'Einblicke in Training und Wettkampf',
      gallery_note:     'Aktuelle Fotos folgen nach Eingang von den Trainern.',
      contact_title:    'Kontakt',
      contact_hero_sub: 'Wir freuen uns von dir zu hören',
      contact_phone_lbl:   'Telefon',
      contact_email_lbl:   'E-Mail',
      contact_address_lbl: 'Adresse',
      contact_phone:   '+41 79 544 67 28',
      contact_email:   'boxingclubladorisht@hotmail.com',
      contact_address: 'Kempttalstrasse 56, 8308 Illnau, Schweiz',
      contact_social_lbl: 'Folge uns',
      contact_note: '',
      contact_map_title: 'Anfahrt',
      footer_tagline:  'Boxen für alle – Kinder, Jugendliche und Erwachsene in Illnau, Zürich.',
      footer_links:    'Schnelllinks',
      footer_contact:  'Kontakt',
      footer_copy:     '© 2025 Boxing Club Ladorisht. Alle Rechte vorbehalten.',
    },
    en: {
      nav_home:      'Home',
      nav_about:     'About',
      nav_training:  'Training & Prices',
      nav_trainers:  'Trainers',
      nav_gallery:   'Gallery',
      nav_contact:   'Contact',
      hero_tag:      'Welcome to Illnau',
      hero_title:    'Strength starts here.',
      hero_sub:      'Boxing for kids, teenagers and adults – in a friendly and respectful environment in Illnau, Zurich.',
      hero_cta1:     'Training & Prices',
      hero_cta2:     'Get in touch',
      fact1_num:  '3+',
      fact1_lbl:  'Training programmes',
      fact2_num:  '2×',
      fact2_lbl:  'Sessions per week (CH)',
      fact3_num:  '20+',
      fact3_lbl:  'Years of experience',
      fact4_num:  '🏆',
      fact4_lbl:  'Tournament wins',
      home_why_title:   'Why Boxing Club Ladorisht?',
      home_why_sub:     'More than sport – a place for personal growth',
      feat1_title:  'Fitness & strength',
      feat1_text:   'Boxing is one of the most effective full-body workouts – burn calories, build muscle and improve endurance. Perfect for anyone who wants to stay fit or improve their body shape.',
      feat2_title:  'Experienced coaches',
      feat2_text:   'Our coaches are experienced boxing trainers with years of international competition background. You learn from the best – safely, motivationally and tailored to your level.',
      feat3_title:  'Self-defence',
      feat3_text:   'Boxing strengthens not only your body but also your confidence. You learn to protect yourself and develop mental strength – valuable skills for everyday life.',
      feat4_title:  'Competition & community',
      feat4_text:   'Those who want to compete can participate in regional and international tournaments. Those who just want to train will find a strong, supportive community here.',
      home_info_days:      'Thu & Sat',
      home_info_time:      '18:00 – 19:30',
      home_info_loc:       'Illnau-Effretikon',
      home_info_addr:      'Kempttalstrasse 56, 8308',
      home_info_age:       'From age 8',
      home_info_levels:    'All levels welcome',
      home_info_trial:     'Trial session',
      home_info_trial_sub: 'Free & no commitment',
      home_info_phone_sub: 'Call us now',
      home_for_title: 'Who is boxing for?',
      home_for_sub:   'Boxing is for everyone – regardless of age, experience or goal',
      home_for1_title: 'Children & teenagers',
      home_for1_text:  'From age 8. Coordination, discipline and self-confidence – taught in a playful and safe environment.',
      home_for2_title: 'Fitness beginners',
      home_for2_text:  'No experience needed. Boxing as fitness training – for endurance, energy and a better body shape.',
      home_for3_title: 'Ambitious athletes',
      home_for3_text:  'High-level competition training. We have the contacts and experience to guide you all the way to professional boxing.',
      home_for4_title: 'Stress relief & mental strength',
      home_for4_text:  'Boxing is an effective counterbalance to daily life. Reduce stress, recharge your energy and build mental resilience.',
      home_location_title: 'Where we are',
      home_location_sub:   'Conveniently located in Illnau-Effretikon – between Winterthur and Zurich',
      home_location_text:  'Boxing Club Ladorisht is located at Kempttalstrasse 56 in Illnau-Effretikon, Canton of Zurich – easily accessible by car and public transport. We train every Thursday and Saturday from 18:00 to 19:30. The first session is free and non-binding.',
      tournaments_title: 'Tournaments & highlights',
      tournaments_sub:   'Latest competition results on Instagram',
      tournaments_ig_link: '📷 View more on Instagram',
      sponsors_title: 'Our Sponsors',
      sponsors_sub:   'A big thank you to the companies that support our club',
      home_cta_title: 'Ready for your first session?',
      home_cta_text:  'Just show up – no contract, no pressure. Get in touch and we\'ll show you everything.',
      home_cta_btn:   'Contact us now',
      about_title:    'About us',
      about_hero_sub: 'Our history, our trainers, our values',
      about_h2:       'Boxing Club Ladorisht – Boxing with Tradition',
      about_p1:       'Boxing Club Ladorisht was founded in 2004 in the village of Ladorisht, North Macedonia. The club name is a symbol of pride, tradition and deep connection to its roots. Since 2014, the club has been officially active in Switzerland, based in Illnau-Effretikon, Canton of Zurich.',
      about_p2:       'Today the club has around 50 active members across both countries, supported by 4 experienced trainers – 2 in Switzerland and 2 in North Macedonia. We offer boxing training for children, teenagers and adults from age 8.',
      about_p3:       'Our club regularly competes in international tournaments, including World Championships and WKU and GBA events. Discipline, respect and team spirit are the core values we instil in every member.',
      about_affil:    'Pathway to professional boxing – We have the right contacts and opportunities to support talented athletes on their journey into professional boxing.',
      about_affil_note: '',
      about_stat1: 'Founded',
      about_stat2: 'Active members',
      about_stat3: 'Experienced trainers',
      about_stat4: '2 countries',
      about_stat5: 'World & WKU events',
      about_history_title: 'Our history',
      about_history_sub:   'From North Macedonia to Switzerland – a journey full of passion',
      about_history_p1: 'It all began in 2004 in the small village of Ladorisht, North Macedonia. A group of passionate boxers, a clear vision and a great deal of dedication gave rise to a club that today is known far beyond its borders. The name «Ladorisht» carries the roots and identity of the club – standing for solidarity, discipline and a love of boxing.',
      about_history_p2: 'In 2014, the founders brought this spirit to Switzerland. Since then, Boxing Club Ladorisht has been officially active in Illnau-Effretikon and has become an established part of the local sports community in the Canton of Zurich.',
      about_success_title: 'Achievements & highlights',
      about_success_sub:   'Competitive spirit at the highest level',
      about_ath1_name: 'Arsim Etemi',
      about_ath1_desc: 'Active professional boxer – the club\'s flagship athlete on the international stage.',
      about_ath2_name: 'Shpendi Etemi',
      about_ath2_desc: 'Competed at the highest level in the German boxing federation – now head trainer and club president.',
      about_ath3_name: 'Enes Hoxha & Florian Pazaj',
      about_ath3_desc: 'Young talents with outstanding performances – Enes already active on the international stage at age 11.',
      about_success_note: 'The club has competed in World Championships and in WKU and GBA tournaments.',
      about_training_title: 'Training for everyone',
      about_training_sub:   'Competition, fitness or self-defence – we have the right programme for you',
      about_tr1_title: 'From age 8',
      about_tr1_text:  'Boxing for children and teenagers – playful, safe and fun.',
      about_tr2_title: 'Adults',
      about_tr2_text:  'Fitness, stress relief and self-defence – or your next competition.',
      about_tr3_title: 'Competition',
      about_tr3_text:  'Regular tournament participation at national and international level.',
      about_tr4_title: 'Free trial session',
      about_tr4_text:  'Just come by – your first session is free of charge.',
      val1: 'Discipline',
      val2: 'Respect',
      val3: 'Team spirit',
      val4: 'Competitive spirit',
      val5: 'Fairness',
      val6: 'Community',
      about_values_title: 'Our values',
      training_title:   'Training & Prices',
      training_hero_sub: 'Schedule and membership fees',
      training_sched_title: 'Training programmes',
      training_sched_sub:   'Choose the right programme – all levels welcome',
      cat_adults:   'Adults',
      cat_women:    'Women',
      cat_youth:    'Youth (up to 12 yrs)',
      cat_boxing:   'Boxing training',
      lbl_mo: 'Mon & Wed',
      lbl_fr: 'Friday',
      lbl_di: 'Tuesday',
      lbl_th: 'Thursday',
      lbl_sa: 'Saturday',
      lbl_monthly:   'Monthly',
      lbl_halfyear:  '½ Yearly',
      lbl_yearly:    'Yearly',
      price_note:    '* Prices based on last known price list. Please confirm with the trainer.',
      price_tbc:     'Price on request',
      training_info_title: 'Good to know',
      training_info1: 'No prior experience required – all levels are warmly welcome.',
      training_info2: 'For your first session, just come along and try it out.',
      training_info3: 'Suitable equipment is available through our partner kampfsport-shop.ch.',
      training_info4: 'Monthly membership can be cancelled at any time.',
      trainers_title:   'Our Trainers',
      trainers_hero_sub: 'Experienced, passionate, motivating',
      trainer1_name:  'Shpendi Etemi',
      trainer1_role:  'Trainer & President',
      trainer1_bio:   'Shpendi Etemi is the head trainer and president of Boxing Club Ladorisht. He competed at a high level in the German boxing federation and now passes on his expertise as coach and club leader.',
      trainer2_name:  'Shëndrit Dauti',
      trainer2_role:  'Club & Tournament Manager',
      trainer2_bio:   'Shëndrit Dauti manages the club\'s operations and oversees all tournament and competition activities.',
      badge_wku:    'WKU Swiss',
      badge_youth:  'Youth training',
      badge_comp:   'Competition',
      badge_fitness: 'Fitness',
      trainers_note: '* Full biographies and updated photos will be added once confirmed by the trainers.',
      gallery_title:    'Gallery',
      gallery_hero_sub: 'Impressions from training and competition',
      gallery_note:     'Current photos will follow once received from the trainers.',
      contact_title:    'Contact',
      contact_hero_sub: 'We look forward to hearing from you',
      contact_phone_lbl:   'Phone',
      contact_email_lbl:   'Email',
      contact_address_lbl: 'Address',
      contact_phone:   '+41 79 544 67 28',
      contact_email:   'boxingclubladorisht@hotmail.com',
      contact_address: 'Kempttalstrasse 56, 8308 Illnau, Switzerland',
      contact_social_lbl: 'Follow us',
      contact_note: '',
      contact_map_title: 'How to find us',
      footer_tagline:  'Boxing for everyone – children, teenagers and adults in Illnau, Zurich.',
      footer_links:    'Quick links',
      footer_contact:  'Contact',
      footer_copy:     '© 2025 Boxing Club Ladorisht. All rights reserved.',
    }
  }

  /* -- Language system -- */
  const SUPPORTED = ['de', 'en'];
  let currentLang = localStorage.getItem('bcl_lang') || 'de';

  function applyLang(lang) {
    const LANG = TRANSLATIONS[lang];
    if (!LANG) return;

    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      const key = el.getAttribute('data-i18n');
      if (LANG[key] !== undefined) el.textContent = LANG[key];
    });
    document.querySelectorAll('[data-i18n-href]').forEach(function(el) {
      const key = el.getAttribute('data-i18n-href');
      if (LANG[key] !== undefined) el.setAttribute('href', LANG[key]);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (LANG[key] !== undefined) el.setAttribute('placeholder', LANG[key]);
    });
    document.querySelectorAll('.lang-btn').forEach(function(btn) {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    document.documentElement.lang = lang;
  }

  function switchLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    currentLang = lang;
    localStorage.setItem('bcl_lang', lang);
    applyLang(lang);
  }

  // Attach lang buttons
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.lang-btn');
    if (btn && btn.dataset.lang) switchLang(btn.dataset.lang);
  });

  // Apply on load
  applyLang(currentLang);

  /* -- Mobile nav -- */
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  /* -- Active nav link -- */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(function(a) {
    const href = a.getAttribute('href');
    if (href && (href === currentPath || (currentPath === '' && href === 'index.html'))) {
      a.classList.add('active');
    }
  });

  /* -- Gallery lightbox -- */
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('img');
    document.querySelectorAll('.gallery-item[data-src]').forEach(function(item) {
      item.addEventListener('click', function () {
        lbImg.src = this.dataset.src;
        lightbox.classList.add('open');
      });
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
        lightbox.classList.remove('open');
        lbImg.src = '';
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        lightbox.classList.remove('open');
        lbImg.src = '';
      }
    });
  }

})();
