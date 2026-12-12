/* =========================================================
   GeniusHub — data. Edit this file to add / change apps.
   Icons are loaded from each site's own files; if the browser
   can't load them it falls back to ./icons/, then the favicon.
   ========================================================= */
(() => {
  const IM = 'https://imediagenius.co.uk';
  const PR = 'https://primmcode.co.uk';
  const CF = 'https://classfolio.co.uk';
  const T  = n => `${IM}/tools/img/${n}`;
  const GH = n => `https://jconnolly84.github.io/${n}/`;

  const platforms = {
    classfolio: {
      id: 'classfolio', name: 'ClassFolio', page: 'classfolio.html', url: CF + '/',
      icon: CF + '/logo.svg', light: true, c1: '#0ea5e9', c2: '#6366f1',
      tagline: 'Your classroom, beautifully organised.',
      short: 'The classroom platform for live lessons, assignments, student folios and planning.',
      about: 'ClassFolio brings the day-to-day of teaching into one tidy place — run lessons live, set and mark work, keep digital portfolios for every pupil and plan ahead. It can also use AI to draft resources from a topic brief, which you can edit before sharing.',
      highlights: [
        'Live teaching and live lessons',
        'Assignments and assessments',
        'Student folios — digital pupil portfolios',
        'Teacher planner, class spaces and topic hubs',
        'AI-generated knowledge organisers, worksheets and revision cards',
        'Questionnaires and staff training folios'
      ],
      stats: [['13', 'Feature areas'], ['5', 'AI resource types'], ['1', 'Place for it all']],
      chips: ['Live lessons', 'Assignments', 'Student folios', 'AI resources']
    },
    imedia: {
      id: 'imedia', name: 'iMedia Genius', page: 'imedia.html', url: IM + '/',
      icon: IM + '/assets/img/brand/icon-192.png', c1: '#ec4899', c2: '#f59e0b',
      tagline: 'Creative iMedia. Play it. Know it.',
      short: 'Free OCR Creative iMedia revision, games, mini exams and 12 browser-based creative tools.',
      about: 'iMedia Genius is a free revision site for OCR Cambridge National Creative iMedia (R093) — topic guides, exam-style games, an AI-marked mini exam — plus a whole studio of creative tools that run right in the browser.',
      highlights: [
        'Topic guides covering the whole R093 specification',
        '38 revision games, from flow charts to 9-mark answers',
        'AI-marked 30-minute mini exam',
        '12 browser tools: photo, vector, video, audio, web and more',
        'Free Android app on Google Play'
      ],
      stats: [['38', 'Revision games'], ['12', 'Creative tools'], ['35', 'Topic guides']],
      chips: ['Revision games', 'Mini exam', 'PhotoCraft', 'WaveCraft'],
      android: 'https://play.google.com/store/apps/details?id=uk.co.imediagenius.app'
    },
    primmcode: {
      id: 'primmcode', name: 'PRIMMcode', page: 'primmcode.html', url: PR + '/',
      icon: PR + '/icon.svg', c1: '#10b981', c2: '#06b6d4',
      tagline: 'Learn Python through play, progress and purpose.',
      short: 'A gameified Python adventure for KS3 and KS4 — Predict, Run, Investigate, Modify, Make.',
      about: 'PRIMMcode turns Python into a classroom adventure built around the PRIMM approach. Pupils earn XP and badges across 12 courses, practise with GCSE and extension challenges, and experiment freely in the Python Playground.',
      highlights: [
        '12 Python courses from first print() to multi-file projects',
        '222 missions with XP and badges',
        '24 GCSE and 18 extension challenges',
        'Python Express Journey — a 46-level bonus adventure',
        'Python Playground in Basic and Advanced views',
        'Teacher classes with progress tracking, and a free Android app'
      ],
      stats: [['12', 'Python courses'], ['222', 'Missions'], ['42', 'Challenges']],
      chips: ['Python', 'GCSE challenges', 'Playground', 'Teacher tools'],
      android: 'https://play.google.com/store/apps/details?id=uk.co.primmcode.app'
    }
  };

  const apps = [
    // --- Platforms
    { name: 'ClassFolio',    url: CF + '/', platform: 'classfolio', kind: 'Platform', featured: true, icon: platforms.classfolio.icon, light: true,
      desc: 'The classroom platform: live lessons, assignments, student folios, planning and AI-made resources.' },
    { name: 'iMedia Genius', url: IM + '/', platform: 'imedia', kind: 'Platform', featured: true, icon: platforms.imedia.icon,
      desc: 'Free OCR Creative iMedia revision, games, mini exams and browser-based creative tools.' },
    { name: 'PRIMMcode',     url: PR + '/', platform: 'primmcode', kind: 'Platform', featured: true, icon: platforms.primmcode.icon,
      desc: 'A gameified Python adventure for KS3 and KS4 — Predict, Run, Investigate, Modify, Make.' },
    { name: 'iMedia Genius for Android', url: platforms.imedia.android, platform: 'imedia', kind: 'App', icon: platforms.imedia.icon,
      desc: 'The free iMedia Genius app on Google Play. iPhone and iPad version coming soon.' },

    // --- iMedia Genius creative tools
    { name: 'PhotoCraft',   url: GH('photocraft'),   platform: 'imedia', kind: 'Tool', icon: T('photocraft.png'),   desc: 'Layer-based photo editor for retouching, adverts, posters and web graphics.' },
    { name: 'VectorCraft',  url: GH('vectorcraft'),  platform: 'imedia', kind: 'Tool', icon: T('vectorcraft.png'),  desc: 'Vector drawing for logos and icons that stay sharp at any size.' },
    { name: 'WebCraft',     url: GH('webcraft'),     platform: 'imedia', kind: 'Tool', icon: T('webcraft.png'),     desc: 'Drag-and-drop page builder that shows the HTML and CSS as you work.' },
    { name: 'FilmCraft',    url: GH('filmcraft'),    platform: 'imedia', kind: 'Tool', icon: T('filmcraft.png'),    desc: 'Beta · Timeline video editor that exports MP4 files.' },
    { name: 'AniCraft',     url: GH('anicraft'),     platform: 'imedia', kind: 'Tool', icon: T('anicraft.png'),     desc: 'Beta · 2D keyframe animation for animated logos and banners.' },
    { name: 'KapowCraft',   url: GH('kapowcraft'),   platform: 'imedia', kind: 'Tool', icon: T('kapowcraft.png'),   desc: 'Comic and storyboard maker that turns photos into comic panels.' },
    { name: 'WaveCraft',    url: GH('wavecraft'),    platform: 'imedia', kind: 'Tool', icon: T('wavecraft.png'),    desc: 'Multi-track recorder and editor for voice-overs, podcasts and radio ads.' },
    { name: 'PlanCraft',    url: GH('plancraft'),    platform: 'imedia', kind: 'Tool', icon: T('plancraft.png'),    desc: 'Storyboards, mood boards, mind maps and concept designs.' },
    { name: 'StoryCraft',   url: GH('storycraft'),   platform: 'imedia', kind: 'Tool', icon: T('storycraft.png'),   desc: 'Build choose-your-path interactive stories on a story map.' },
    { name: 'Voice Studio', url: GH('voice-studio'), platform: 'imedia', kind: 'Tool', icon: T('voice-studio.svg'), desc: 'Turn a typed script into a British English voice-over.' },
    { name: 'Converter',    url: GH('convert'),      platform: 'imedia', kind: 'Tool', icon: T('convert.svg'),      desc: 'Convert images, audio, video and PDFs right in your browser.' },
    { name: 'Seamless DJ',  url: 'https://seamlessdj.web.app/', platform: 'imedia', kind: 'Tool', icon: T('seamless.svg'), desc: 'Auto-DJ that matches tempo and key to blend tracks into a mix.' },

    // --- PRIMMcode
    { name: 'Primm Tools',     url: PR + '/tools',          platform: 'primmcode', kind: 'Tool', icon: PR + '/icon.svg', desc: 'NetLab, PathLab, QueryLab, StructureLab, DataLens, CoreLab, TraceRunner, BaseRush and the Python Playground.' },
    { name: 'Student Join',    url: PR + '/student/join',   platform: 'primmcode', kind: 'Page', icon: PR + '/icon.svg', desc: 'Join your class with a class code.' },
    { name: 'Resume Progress', url: PR + '/student/resume', platform: 'primmcode', kind: 'Page', icon: PR + '/icon.svg', desc: 'Pick up where you left off with a save code.' },
    { name: 'Teacher Login',   url: PR + '/teacher/login',  platform: 'primmcode', kind: 'Page', icon: PR + '/icon.svg', desc: 'Create classes and track pupil progress.' },
    { name: 'PRIMMcode Help',  url: PR + '/help',           platform: 'primmcode', kind: 'Page', icon: PR + '/icon.svg', desc: 'Guides and support for teachers and students.' }
  ];

  window.GH = { platforms, apps };
})();
