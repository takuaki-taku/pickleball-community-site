// 初期データの英語版。data.ts と同じ id をキーに、DB の「〜En」列へ入れる。
// (団体名・クラブ名・連絡先はすべて架空です)

export const clubsEn: Record<
  string,
  {
    nameEn: string
    locationEn: string
    shortDescriptionEn: string
    descriptionEn: string
    activityDaysEn: string
    activityHoursEn: string
    activityLocationEn: string
    feeEn: string
    contactPersonEn: string
  }
> = {
  team1: {
    nameEn: "Sakura Central Club",
    locationEn: "Sakura City",
    shortDescriptionEn:
      "Based in Sakura City, this is the city's largest pickleball club. Players from beginners to advanced levels take part.",
    descriptionEn:
      "Sakura Central Club is the largest pickleball club in Sakura City, founded in 2020. It has about 50 members, ranging in age from their 20s to their 70s, with a roughly even split between men and women.\n\n" +
      "We offer practice menus for every level, from beginner to advanced. Experienced members give beginners one-on-one coaching in the fundamentals.\n\n" +
      "Besides regular practice sessions, we hold a social gathering once a month and take part in several tournaments each year. Pickleball is great for your health, and we also value the connections it builds with people in the community.\n\n" +
      "Visitors and trial participants are welcome at any time, so please feel free to get in touch.",
    activityDaysEn: "Every Wednesday and Saturday",
    activityHoursEn: "Wed 7:00–9:00 PM, Sat 10:00 AM–12:00 PM",
    activityLocationEn: "Sakura City General Gymnasium, Sakura City North Gymnasium",
    feeEn: "Joining fee ¥2,000, monthly fee ¥1,500",
    contactPersonEn: "Taro Yamada",
  },
  team2: {
    nameEn: "Wakaba Pickles",
    locationEn: "Wakaba District, Sakura City",
    shortDescriptionEn:
      "A friendly club based in the Wakaba District of Sakura City. Many families join, and practice is relaxed and fun.",
    descriptionEn:
      "Wakaba Pickles is a pickleball club based in the Wakaba District of Sakura City, formed in 2021. It has about 30 members, and many families take part.\n\n" +
      "The club's greatest appeal is its friendly, welcoming atmosphere. We aim to improve as players, but we value the connections that sport creates just as much. After practice we often hold a get-together to get to know each other better.\n\n" +
      "Every first Sunday of the month we run a free trial session for beginners. Paddles and balls are available to borrow, so you can come empty-handed. If you are curious about pickleball, please come and give it a try.",
    activityDaysEn: "Every Sunday and Thursday",
    activityHoursEn: "Sun 1:00–3:00 PM, Thu 7:00–9:00 PM",
    activityLocationEn: "Wakaba District Gymnasium, Wakaba District General Gymnasium",
    feeEn: "Joining fee ¥1,000, monthly fee ¥1,000",
    contactPersonEn: "Hanako Sato",
  },
  team3: {
    nameEn: "Aozoradai Pickleball Club",
    locationEn: "Aozoradai District, Sakura City",
    shortDescriptionEn:
      "A competition-oriented club centered on the Aozoradai District. Members actively enter tournaments in and outside the city with strong results.",
    descriptionEn:
      "Aozoradai Pickleball Club, founded in 2019, is a competition-oriented club. It has about 25 members and actively takes part in tournaments inside and outside the city.\n\n" +
      "Our goal is to promote pickleball as a sport and raise the level of play. Practice goes beyond repeating the basics and includes tactical drills, and we regularly invite outside coaches for special sessions.\n\n" +
      "We are competitive, but beginners are welcome too. Experienced members coach patiently, so you can expect to improve quickly. If you want to take up pickleball seriously, come and join us.",
    activityDaysEn: "Every Tuesday, Friday, and Sunday",
    activityHoursEn: "Tue & Fri 7:00–9:00 PM, Sun 9:00 AM–12:00 PM",
    activityLocationEn: "Aozoradai Sports Center, Aozoradai Gymnasium",
    feeEn: "Joining fee ¥3,000, monthly fee ¥2,000",
    contactPersonEn: "Ichiro Suzuki",
  },
  team4: {
    nameEn: "Kawabe Picklers",
    locationEn: "Kawabe District, Sakura City",
    shortDescriptionEn:
      "A club for seniors based in the Kawabe District, enjoying pickleball for health and friendship.",
    descriptionEn:
      "Kawabe Picklers is a pickleball club for seniors, formed in 2022. It has about 20 members, most of them in their 60s and older.\n\n" +
      "Our main aims are staying healthy and making friends. We keep movements gentle and design practice so everyone can enjoy it at their own pace. Once a month we also hold a social gathering over light refreshments.\n\n" +
      "Pickleball is easier on the body than tennis, which makes it a good sport to start at any age. If you want to get more exercise or find a new hobby, please stop by and watch a session.",
    activityDaysEn: "Every Monday and Thursday",
    activityHoursEn: "Mon & Thu 10:00 AM–12:00 PM",
    activityLocationEn: "Kawabe District General Gymnasium, Kawabe District Central Gymnasium",
    feeEn: "Joining fee ¥1,000, monthly fee ¥1,000",
    contactPersonEn: "Sachiko Takahashi",
  },
  team5: {
    nameEn: "Kohan Club",
    locationEn: "Kohan District, Sakura City",
    shortDescriptionEn:
      "A community-focused club centered on the Kohan District. It also promotes pickleball at local schools and community centers.",
    descriptionEn:
      "Kohan Club is a community-based pickleball club founded in 2021. It has about 15 members and is active mainly in the Kohan District of Sakura City.\n\n" +
      "What sets us apart is our focus on spreading pickleball in the community, through trial sessions at local schools and community centers and visiting lessons at senior care facilities.\n\n" +
      "We practice twice a week, and members often get together on their own for extra sessions. We work to create a friendly environment where everyone can keep enjoying pickleball.\n\n" +
      "If you value connecting with your neighbors, or want to give back to the community through pickleball, we would love to have you join us.",
    activityDaysEn: "Every Wednesday and Saturday",
    activityHoursEn: "Wed 6:00–8:00 PM, Sat 1:00–3:00 PM",
    activityLocationEn: "Kohan District Gymnasium, Kohan Sports Center",
    feeEn: "Joining fee ¥1,000, monthly fee ¥1,500",
    contactPersonEn: "Makoto Tanaka",
  },
}

export const schedulesEn: Record<string, { locationEn: string; detailsEn: string }> = {
  sched1: {
    locationEn: "Sakura City General Gymnasium",
    detailsEn: "Basic drills and mini games. Beginners welcome!",
  },
  sched2: {
    locationEn: "Wakaba District Gymnasium",
    detailsEn: "A social-style practice. Players from other clubs are welcome to join.",
  },
  sched3: {
    locationEn: "Aozoradai Sports Center",
    detailsEn: "A doubles practice session. You can join even without a partner.",
  },
  sched4: {
    locationEn: "Kawabe District General Gymnasium",
    detailsEn: "A practice session focused on improving technique, for intermediate players and above.",
  },
  sched5: {
    locationEn: "Kohan District Gymnasium",
    detailsEn: "A beginner lesson. Equipment is available to borrow.",
  },
  sched6: {
    locationEn: "Sakura City North Gymnasium",
    detailsEn: "An evening practice at a time that works well after work.",
  },
  sched7: {
    locationEn: "Wakaba District General Gymnasium",
    detailsEn: "A basic practice for beginners. Paddles are available to borrow.",
  },
  sched8: {
    locationEn: "Sakura City South Athletic Park",
    detailsEn: "Practice on outdoor courts. May be cancelled in bad weather.",
  },
  sched9: {
    locationEn: "Aozoradai Gymnasium",
    detailsEn: "Game-style practice with team matches.",
  },
  sched10: {
    locationEn: "Kawabe District Central Gymnasium",
    detailsEn: "A practice session for seniors, for players aged 60 and over.",
  },
}

export const announcementsEn: Record<string, { titleEn: string; summaryEn: string; contentEn: string }> = {
  info1: {
    titleEn: "Announcing the 1st Sakura City Pickleball Tournament",
    summaryEn: "We are holding our first official tournament in Sakura City. Registration is now open!",
    contentEn:
      "The 1st Sakura City Pickleball Tournament will be held on Saturday, February 13, 2027, at the Sakura City General Gymnasium.\n\n" +
      "Date and time: Saturday, February 13, 2027, 9:00 AM – 5:00 PM\n" +
      "Venue: Sakura City General Gymnasium\n" +
      "Entry fee: General ¥3,000, students ¥1,500\n" +
      "Events: Open men's and women's doubles, mixed doubles, and senior (60+) doubles\n\n" +
      "Please register through the web form by January 31. Players of every level can enjoy this tournament, so we hope to see you there.",
  },
  info2: {
    titleEn: "Our website is now open",
    summaryEn: "We have launched the Sakura City pickleball information site!",
    contentEn:
      'We are pleased to announce the launch of the "Sakura City Pickleball Information Site" for pickleball fans in Sakura City.\n\n' +
      "Here you can see practice schedules for local clubs, tournament information, and event announcements all in one place.\n\n" +
      "We will keep the site updated, so please bookmark it. Send any comments or requests through the contact form.",
  },
  info3: {
    titleEn: "Beginner pickleball lesson",
    summaryEn: "A beginner lesson will be held in the Wakaba District, Sakura City. Free to attend!",
    contentEn:
      "Curious about pickleball but not sure how to start? We are holding a lesson just for beginners!\n\n" +
      "Date and time: Monday, December 14, 2026, 6:30 PM – 8:30 PM\n" +
      "Venue: Wakaba District Gymnasium\n" +
      "Fee: Free\n" +
      "Capacity: 20 people (first come, first served)\n" +
      "What to bring: Clothes you can exercise in and indoor shoes\n\n" +
      "Paddles and balls are available to borrow, so you can come empty-handed.\n" +
      "To sign up, please use the Wakaba Pickles LINE official account.",
  },
  info4: {
    titleEn: "Founding of the Sakura City Pickleball Association",
    summaryEn: "We have founded an association to promote pickleball in the city.",
    contentEn:
      'We have founded the "Sakura City Pickleball Association" to promote pickleball in Sakura City and raise the level of play.\n\n' +
      "The association will carry out the following activities:\n" +
      "・Planning and running citywide tournaments\n" +
      "・Coach development programs\n" +
      "・Sending players to national tournaments\n" +
      "・Pickleball promotion events\n\n" +
      "New members are welcome at any time. For details, please contact the association office.",
  },
}
