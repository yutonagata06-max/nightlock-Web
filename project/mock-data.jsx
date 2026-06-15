// Shared mock data — a month of nights driving the calendar + insights.
// "戻ってきた証" counts nights present (not streak). Gaps are normal.
(function () {
  const MOODS = {
    calm:   { label: '穏やか',   hue: '#7FA98C' },
    foggy:  { label: 'もやもや', hue: '#8390A8' },
    lonely: { label: 'さみしい', hue: '#7E89C0' },
    tired:  { label: '疲れた',   hue: '#B89A6A' },
    restless:{ label: '高ぶり',  hue: '#C08071' },
  };
  const SCREEN = ['短かった', 'ふつう', '長かった'];

  // June 2026, nights 1..15 (today = 15). present:false = 来なかった夜.
  // note present only on some nights.
  const raw = [
    { d: 1,  in: true,  mood: 'lonely', screen: '長かった', bed: '24:00', kept: false, note: '眠れなくても、ここに来られたからよし。' },
    { d: 2,  in: true,  mood: 'foggy',  screen: 'ふつう',   bed: '23:30', kept: true,  note: '' },
    { d: 3,  in: false },
    { d: 4,  in: true,  mood: 'tired',  screen: '長かった', bed: '0:30',  kept: false, note: '仕事が長引いた。明日は早く。' },
    { d: 5,  in: true,  mood: 'calm',   screen: 'ふつう',   bed: '23:30', kept: true,  note: '' },
    { d: 6,  in: true,  mood: 'calm',   screen: '短かった', bed: '23:30', kept: true,  note: 'めずらしく穏やかな夜。' },
    { d: 7,  in: false },
    { d: 8,  in: false },
    { d: 9,  in: true,  mood: 'restless',screen: '長かった', bed: '決めない', kept: false, note: '' },
    { d: 10, in: true,  mood: 'foggy',  screen: 'ふつう',   bed: '24:00', kept: true,  note: '' },
    { d: 11, in: true,  mood: 'lonely', screen: '長かった', bed: '0:30',  kept: false, note: 'なんとなく、人恋しい。' },
    { d: 12, in: true,  mood: 'tired',  screen: 'ふつう',   bed: '24:00', kept: true,  note: '' },
    { d: 13, in: false },
    { d: 14, in: true,  mood: 'calm',   screen: '短かった', bed: '23:30', kept: true,  note: '' },
    { d: 15, in: true,  mood: 'foggy',  screen: 'ふつう',   bed: '24:00', kept: true,  note: '今日もここに来られた。' },
  ];

  const present = raw.filter(n => n.in);
  const moodCounts = {};
  const screenCounts = { '短かった': 0, 'ふつう': 0, '長かった': 0 };
  let keptCount = 0;
  present.forEach(n => {
    moodCounts[n.mood] = (moodCounts[n.mood] || 0) + 1;
    screenCounts[n.screen] = (screenCounts[n.screen] || 0) + 1;
    if (n.kept) keptCount++;
  });

  window.NL_DATA = {
    MOODS, SCREEN,
    nights: raw,
    monthLabel: '2026年 6月',
    firstWeekday: 0, // June 1 2026 is a Monday → grid offset (Sun-start). Mon=1
    stats: {
      total: raw.length,        // days observed so far
      present: present.length,  // 来た夜
      missed: raw.length - present.length,
      keptRate: Math.round((keptCount / present.length) * 100),
      moodCounts, screenCounts,
      topMood: Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0][0],
    },
  };
})();
