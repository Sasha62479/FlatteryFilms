// =====================================================================
//  FLATTERY FILMS — whole-site prototype
//  Every "page" of the site lives in this one pen. The menu switches
//  between them. On the real site each page is its own folder
//  (see sitemap.md); the content lists below move over unchanged.
//
//    #/                       HOME — film-strip logo
//    #/what/thin-space/scotland   PROJECT I — scroll story (chapter address)
//    #/who/dani               WHO — scroll through the team
//    #/where  #/mood  #/contact  #/stories   single-screen pages
// =====================================================================

const PEN = "https://assets.codepen.io/14693322/";
const WP  = "https://flatteryfilms.com/wp-content/uploads/";

// ---------------------------------------------------------------------
// 1) PROJECTS — each chapter is one still + the story behind it.
//    id:    the chapter's address (#/what/thin-space/<id>)
//    audio: an mp3 of Will telling the story ("" shows LISTEN · SOON)
//    Wrap a name in <mark>…</mark> for the red hand-drawn stroke.
// ---------------------------------------------------------------------
const PROJECTS = [
  { id: "thin-space", num: "I", title: "THIN SPACE", year: "2026", youtube: "https://www.youtube.com/watch?v=9JPWCEjn4EE",
    cover: PEN + "Thin-Space-Scotland-Sean-Murphy-D2-052537900.jpg",
    chapters: [
      { id: "intro", img: PEN + "Thin-Space-Scotland-Sean-Murphy-D2-052537900.jpg",
        kicker: "PROJECT I · 2026", title: "THIN SPACE",
        text: "An upcoming documentary. Will's introduction to the film goes here. Stills by <mark>Sean Murphy</mark>." },
      { id: "costa-rica", img: PEN + "Thin-Space-Eric-Pall300077adino-Sean-Murphy-D5-CostaRica-1124.jpg",
        kicker: "I · COSTA RICA", title: "COSTA RICA", audio: "",
        text: "With guest star <mark>Erik Palladino</mark>. The story behind this still goes here: where it was, who was there, what happened just before the shutter." },
      { id: "abandoned-plane", img: PEN + "Thin-Space-abandoned+plabe.jpg",
        kicker: "II", title: "ABACO", audio: "",
        text: "The Abaco episode, with guest star <mark>Pat Muldoon</mark>. The story behind this still goes here." },
      { id: "mexico", img: PEN + "Thin_Space_Sean_Murphy_Mexico_0924_D12262651.jpg",
        kicker: "III · MEXICO", title: "MEXICO", audio: "",
        text: "Our first guest, <mark>Steve Silver</mark>, joined us in Mexico, and that’s how he became part of the show. The story behind this still goes here." },
      { id: "boat", img: PEN + "Thin-Space-Eric-Pall292295adino-Sean-Murphy-D3-CostaRica-1124.jpg?format=auto",
        kicker: "IV · COSTA RICA", title: "THE BOAT", audio: "",
        text: "The story behind this still goes here." },
      { id: "scotland", img: PEN + "Thin-Space-Scotland-Sean-Murphy-D5-052547463.jpg",
        kicker: "V · SCOTLAND", title: "SCOTLAND", audio: "",
        text: "With guest star <mark>Tommy Flanagan</mark>. The story behind this still goes here." },
      { id: "end", img: PEN + "Thin-Space-Scotland-Sean-Murphy-D1Leica-052536906.jpg",
        kicker: "THIN SPACE", title: "END OF THE REEL", end: true,
        text: "Thank you for watching. More of the story is coming in 2026." },
    ]},
  { id: "shelter",        num: "II",  title: "SHELTER" },          // add cover + chapters when ready
  // III · SHORT FILMS — Wil's independent films, most with Sean Murphy. Placeholder clips for now:
  //   clip = a silent looping video behind the panel (assets/video), img = its still (assets/img/posters)
  { id: "short-films", num: "III", title: "SHORT FILMS", year: "WIL BEAUCHER", cover: "assets/img/posters/short-films-intro.jpg",
    chapters: [
      { id: "intro", img: "assets/img/posters/short-films-intro.jpg",
        kicker: "PROJECT III", title: "SHORT FILMS",
        text: "Wil wrote, directed and produced short films for BOTE, all of them with photographer <mark>Sean Murphy</mark>, from Alaska to Belize, Costa Rica and Mexico, alongside the brand’s spokespeople." },
      { id: "devils-of-the-deep", clip: "assets/video/short-devils-of-the-deep.mp4", img: "assets/img/posters/short-devils-of-the-deep.jpg",
        kicker: "SHORT FILM · BOTE", title: "DEVILS OF THE DEEP",
        text: "A parody of <i>River Monsters</i> with Jeremy Wade, written, produced and directed by Wil. One of the funniest things he’s made." },
      { id: "beneath-the-surface", clip: "assets/video/short-beneath-the-surface.mp4", img: "assets/img/posters/short-beneath-the-surface.jpg",
        kicker: "SHORT FILM · BOTE", title: "BENEATH THE SURFACE",
        text: "A montage film. A few lines about it go here." },
      { id: "simmer-down", clip: "assets/video/short-simmer-down.mp4", img: "assets/img/posters/short-simmer-down.jpg",
        kicker: "SHORT FILM", title: "SIMMER DOWN",
        text: "A short film with photographer Sean Murphy. A few lines about this film go here." },
      { id: "pura-vida", clip: "assets/video/short-pura-vida.mp4", img: "assets/img/posters/short-pura-vida.jpg",
        kicker: "SHORT FILM", title: "PURA VIDA", text: "A few lines about this film go here." },
      { id: "no-quarter", clip: "assets/video/short-no-quarter.mp4", img: "assets/img/posters/short-no-quarter.jpg",
        kicker: "SHORT FILM", title: "NO QUARTER", text: "A few lines about this film go here." },
      { id: "end", kicker: "SHORT FILMS", title: "MORE FILMS COMING", end: true,
        text: "More of Wil’s films are on their way to this page." },
    ]},
];

// ---------------------------------------------------------------------
// 2) THE TEAM — feeds the WHO menu and the WHO page.
// ---------------------------------------------------------------------
const TEAM = [
  { id: "wil", name: "WIL BEAUCHER", role: "FOUNDING PARTNER · WRITER / DIRECTOR", img: WP + "2024/02/wil-beaucher-400x300-1.jpg", pos: "50% 35%",
    bio: "Wil Beaucher is a passionate writer/director who has shaped narratives on film and paper for over two decades.", credits: "THIN SPACE" },
  { id: "dani", name: "DANI BEHR", role: "FOUNDING PARTNER · EXECUTIVE PRODUCER", img: WP + "2024/05/danni-behr.jpeg", pos: "50% 30%",
    bio: "Dani Behr boasts a remarkable career spanning over 35 years. She has hosted and produced shows for ABC, NBC, FOX, BBC, C4 and more.", credits: "ABC · NBC · FOX · BBC · C4" },
  { id: "steven", name: "STEVEN V. SILVER", role: "CINEMATOGRAPHER", img: WP + "2024/02/steven-silver400x300.jpg", pos: "55% 30%",
    bio: "With 9 Emmy nominations and 3 statues, Steve Silver is a visual juggernaut.", credits: "TWO AND A HALF MEN · THE BIG BANG THEORY" },
  { id: "suzanne", name: "SUZANNE LUNA", role: "DIRECTOR", img: WP + "2024/02/suzanne-luna-2.jpg", pos: "30% 30%",
    bio: "Six Emmy Awards and twelve nominations. Suzanne has directed over 1,000 segments.", credits: "THE ELLEN DEGENERES SHOW" },
  { id: "sean", name: "SEAN MURPHY", role: "PHOTOGRAPHER", img: WP + "2024/02/sean-murphy-400x300-1.jpg", pos: "45% 30%",
    bio: "Bio coming soon.", credits: "THIN SPACE — STILLS" },
  { id: "josh", name: "JOSH MEDAK", role: "DIRECTOR OF PHOTOGRAPHY", img: WP + "2024/02/josh-medak-400x300-1.jpg", pos: "55% 50%", bio: "Bio coming soon." },
  { id: "shane", name: "SHANE REYNOLDS", role: "DIRECTOR OF PHOTOGRAPHY", img: WP + "2024/02/shane-reynolds-400x300-1.jpg", pos: "45% 30%", bio: "Bio coming soon." },
  { id: "paris", name: "PARIS GORHAM", role: "SOCIAL MEDIA SPECIALIST · DIGITAL PRODUCER",
    bio: "Paris understands what it takes to turn compelling content into a cultural conversation." },
];

// ---------------------------------------------------------------------
// 3) HOME — the stills inside the film-strip logo.
//    story: which chapter "read the story" opens (leave out if none yet)
// ---------------------------------------------------------------------
const HOME_STILLS = [
  { src: PEN + "Thin-Space-Eric-Pall292295adino-Sean-Murphy-D3-CostaRica-1124.jpg?format=auto", caption: "Thin Space — the boat, Costa Rica.", story: "what/thin-space/boat" },
  { src: PEN + "Thin_Space_Sean_Murphy_Mexico_0924_D12262651.jpg", caption: "Thin Space — Mexico.", story: "what/thin-space/mexico" },
  { src: PEN + "Thin-Space-Eric-Pall300077adino-Sean-Murphy-D5-CostaRica-1124.jpg", caption: "Thin Space — Costa Rica.", story: "what/thin-space/costa-rica" },
  { src: PEN + "Thin-Space-Scotland-Sean-Murphy-D5-052547463.jpg", caption: "Thin Space — Scotland.", story: "what/thin-space/scotland" },
  { src: PEN + "Thin-Space-Scotland-Sean-Murphy-D1Leica-052536906.jpg", caption: "Thin Space — Scotland.", story: "what/thin-space/end" },
  { src: PEN + "Thin-Space-Scotland-Sean-Murphy-D2-052537900.jpg", caption: "Thin Space — Scotland.", story: "what/thin-space/intro" },
  { src: PEN + "5I9A9838.jpg" },
  { src: PEN + "Image+3-10-24+at+10.40%E2%80%AFAM.jpg" },
  { src: PEN + "Sean+Water+Shot.jpeg?format=auto" },
  { src: PEN + "Thin-Space-Bahamas-crab+under+water.jpg" },
  { src: PEN + "Sean-Bison close up.jpg" },
  { src: PEN + "Thin-Space-Scotland-FoodGrill-Tommy in the background with chefs hands in front.jpg" },
  { src: PEN + "SeanMurphy- Tenatious D Boxing Shot.jpg" },
  { src: PEN + "6.jpg" },
  { src: PEN + "20161018-Blog_newwork113056.JPG" },
  { src: PEN + "Image 3-12-24 at 12.35 PM.jpg" },
  { src: PEN + "IMG_4175.jpeg" },
  { src: PEN + "Image 3-21-24 at 12.51 PM.jpg" },
];

// ---------------------------------------------------------------------
// 4) FILM — clips from the current site (swap for new edits any time)
// ---------------------------------------------------------------------
const WHERE = [
  { word: "AIR",    clip: WP + "2024/02/ff-above-web.mp4",                       line: "Drone and aerial — the view from above." },
  { word: "SEA",    clip: WP + "2024/02/ff-below-web.mp4",                       line: "Deep-sea capabilities — the view from below." },
  { word: "LAND",   clip: WP + "2024/03/Flattery-Films-on-the-Ground-FINALRECUT.mp4", line: "On the ground, wherever the story is." },
  { word: "STUDIO", clip: WP + "2024/02/FlatteryFilms-STUDIO-NETWORK.mp4",       line: "Studio, network, product and marketing." },
];
const REEL = WP + "2024/03/Flattery-Films-on-the-Ground-FINALRECUT.mp4";   // stand-in until the new reel is cut

// ---------------------------------------------------------------------
// OPTION 2 — every section opens with a write-up screen before the
// full-screen scroll begins. Photos live in the repo (assets/img/stills).
//   paras: paragraphs · lede: the big opening line · list: a list in columns
//   links: buttons at the bottom of that screen · clip: a video behind it
// ---------------------------------------------------------------------
const IMG = "assets/img/stills/";
// Bigger team photos kept in the repo (assets/img/team/<id>.jpg).
//   pos: which part of the photo stays in frame · pin: where the name tag sits on screen [left %, top %]
const TEAM_PHOTOS = {
  wil:     { img: "assets/img/team/wil.jpg?v=colour",     pos: "50% 40%", pin: [62, 40] },
  dani:    { img: "assets/img/team/dani.jpg",    pos: "50% 25%", pin: [57, 24] },
  steven:  { img: "assets/img/team/steven.jpg",  pos: "58% 30%", pin: [68, 24],
             reels: [["WATCH THE MULTI-CAMERA REEL", "assets/video/steven-multi-camera-reel.mp4"],
                     ["TWO AND A HALF MEN · DANCE SCENE", "assets/video/steven-two-and-a-half-men-dance.mp4"]] },
  suzanne: { img: "assets/img/team/suzanne.jpg", pos: "35% 35%", pin: [48, 20] },
  sean:    { img: "assets/img/team/sean.jpg",    pos: "55% 40%", pin: [66, 22] },
  josh:    { img: "assets/img/team/josh.jpg",    pos: "62% 40%", pin: [74, 38] },
  shane:   { img: "assets/img/team/shane.jpg",   pos: "50% 30%", pin: [52, 30] },
  paris:   { img: "assets/img/team/paris.jpg?v=2", pos: "50% 30%", pin: [74, 16] },
};
TEAM.forEach(t => Object.assign(t, TEAM_PHOTOS[t.id] || {}));
// Full bios (as supplied 24 Nov 2026). Each person's screen scrolls inside if the bio is long.
const BIOS = {
  wil: { role: "FOUNDING PARTNER · WRITER / DIRECTOR", paras: [
    "Wil Beaucher is a passionate writer/director who has shaped narratives for over two decades. With a rich tapestry of experience, Wil is a seasoned architect of both rewriting existing projects and creating original film and television scripts. His storytelling prowess goes beyond fiction, extending into the dynamic realm of docu-style advertising where he crafts and directs compelling ad campaigns through personal connection.",
    "Wil’s ability to weave captivating stories, whether on the big screen or in the succinct moments of a commercial, reflects his deep understanding of the human experience and a commitment to storytelling that resonates to a myriad of target audiences. In the hands of this seasoned creator, narratives come alive, leaving an enduring impact on audiences, and establishing Wil Beaucher as a luminary in the art of visual storytelling." ] },
  dani: { role: "FOUNDING PARTNER · EXECUTIVE PRODUCER", paras: [   // shortened 7 Dec 2026 — the full version is in the repo history
    "Dani Behr is an entertainment veteran with a career spanning more than 35 years. She began in theatre with Cameron Mackintosh, signed with WEA in an all-girl pop group, and became a household name in the UK as a live TV host, winning ‘Best TV Presenter’ for her cult late-night show.",
    "Since then she has worked as a TV host, drive-time radio host on KISS FM, producer and the ‘Voice Over Queen’ for the BBC, Virgin Atlantic and Lara Croft, with networks including ABC, NBCU, FOX, BBC, C4 and ITV.",
    "Dani is Founder &amp; Executive Producer of <a href=\"https://www.dbi-ent.com\" target=\"_blank\" rel=\"noopener\">DBI Entertainment</a> and a co-founder of Flattery Films. <a href=\"https://www.danibehr.com\" target=\"_blank\" rel=\"noopener\">danibehr.com</a>" ] },
  steven: { role: "DIRECTOR OF PHOTOGRAPHY · CINEMATOGRAPHER", paras: [
    "Meet the visionary behind the lens, Steven V. Silver, a seasoned Director of Photography with an illustrious career adorned by 9 Emmy nominations and 3 Emmy wins. With an extraordinary eye for cinematography, Steven has left an indelible mark on the television landscape. His unparalleled talent has graced hit shows such as <i>2 1/2 Men</i>, <i>Big Bang Theory</i>, <i>Moms</i>, <i>Dharma and Greg</i>, and <i>Murphy Brown</i>.",
    "Steven’s commitment to capturing the essence of each moment has not only earned him critical acclaim but has also played an integral role in defining the visual identity of some of the most beloved sitcoms in television history. With a legacy of excellence, Steven V. Silver continues to illuminate screens and inspire audiences with his unique skill and creativity." ] },
  suzanne: { role: "DIRECTOR", paras: [
    "With six Daytime Emmy Awards and 12 Nominations, Suzanne Luna is a Latina director/producer recognized for diverse storytelling in comedy, documentary, branded content, and fiction. Notably, Suzanne directed over 1,000 segments on <i>The Ellen DeGeneres Show</i>, accumulating 500M+ views in 15 years. Her work on <i>Momsplaining with Kristen Bell</i> earned 3 Webby Awards and has over 285M+ views." ] },
  sean: { role: "PHOTOGRAPHER", paras: [
    "Sean Murphy is an iconic photographer who has been capturing award winning shots for over three decades. He has a passion for capturing gritty Americana, but is also a master at capturing spontaneous moments and delivering visually stunning, high concept marketing projects.",
    "Sean has directed national commercials, shot hundreds of music icons and Hollywood celebrities, and been visually behind award-winning ad campaigns for some of the biggest corporations on the planet." ] },
  josh: { role: "DIRECTOR OF PHOTOGRAPHY · CINEMATOGRAPHER", paras: [
    "Meet Josh Medak, a prodigious talent in the world of show business, who literally took his first steps around the camera. Raised in a show business family, Josh’s journey with the lens began practically before he could walk.",
    "His grand-scale talent is unmistakable, evident in a resume that reads like a blockbuster anthology. From contributing to tentpole movies like <i>The Hunger Games</i> Franchise, <i>Barbie</i>, <i>Ant-Man</i>, <i>Black Panther</i>, <i>Spider-Man</i>, to the epic scale of <i>Mulan</i>, Josh has seamlessly navigated the spectrum of cinematic endeavors. Whether it’s a small-scale project or a colossal undertaking, Josh brings an unparalleled arsenal of skills, showcasing his mastery in capturing moments that resonate across the silver screen." ] },
  shane: { role: "DIRECTOR OF PHOTOGRAPHY · CINEMATOGRAPHER", paras: [
    "Shane is a veteran at producing long and shortform material in the most adventurous destinations around the world. Whether he’s hosting, shooting, or editing… his musical background, adventurous spirit, and laid-back humor are evident in his unique style.",
    "Whether he’s part of the team or a one-man-show, Shane’s creativity and adaptability have made him a force within the world of TV and video production. Creating, hosting, and shooting television shows for Nat Geo, Animal Planet, and the Travel Channel, Shane has shot in over 30 countries and accumulated over 32 major awards." ] },
  paris: { role: "SOCIAL MEDIA SPECIALIST · DIGITAL PRODUCER", paras: [
    "Paris understands what it takes to turn compelling content into a cultural conversation. With seven years of experience across sports, entertainment, and digital media, he brings together creative storytelling, audience intelligence, and digital strategy to build engaged communities and extend the reach of the stories they connect with.",
    "His professional credits include work with Blue Wire, SGG Media, Live Drive, and NFL Hall of Famer Cris Carter. As lead producer of <i>The Splash Sisters</i> podcast, Paris helped generate more than two million organic views within 48 hours of its debut, without a dollar spent on advertising.",
    "A graduate of New York University’s Sports Management program, Paris has generated more than 100 million content views, managed over 20 social media channels with a combined following exceeding eight million, and helped drive six-figure campaign revenues.",
    "At Flattery Films, Paris bridges the worlds of cinematic storytelling and digital media, developing strategies that expand audience reach, strengthen brand relationships, and give the stories we tell a life well beyond the screen." ] },
};
TEAM.forEach(t => { if (BIOS[t.id]) { t.role = BIOS[t.id].role; t.paras = BIOS[t.id].paras; t.intro = true; } });
// MENU LABELS — change any wording here and it updates everywhere
// (menu, the small location labels at the top of pages, and the "next" links).
const LABELS = {
  about: "ABOUT US", what: "WHAT WE DO", go: "WE GO EVERYWHERE", team: "BEHIND THE LENS", projects: "IN THE CAN",
  stories: "OUR STORIES", mood: "WE ARE SUCH A MOOD", contact: "CONTACT",
};
const NEXT = (label, path) => ({ label: "NEXT &nbsp;·&nbsp; " + label, href: "#/" + path });   // same as link() below

// PAGE ORDER — every page ends with PREVIOUS · NEXT in this order (same as the menu).
// The ends wrap round to HOME. A project joins the line as soon as it has chapters.
const ORDER = [["about", LABELS.about], ["what", LABELS.what], ["where", LABELS.go], ["mood", LABELS.mood], ["who", LABELS.team],
  ...PROJECTS.filter(p => p.chapters).map(p => ["what/" + p.id, p.title]),
  /* ["stories", LABELS.stories], — after launch */ ["contact", LABELS.contact]];
const HOME_PAGE = ["", "HOME"];
const pager = path => {
  const i = ORDER.findIndex(([p]) => p === path), prev = ORDER[i - 1] || HOME_PAGE, next = ORDER[i + 1] || HOME_PAGE;
  return [{ label: "PREVIOUS &nbsp;·&nbsp; " + prev[1], href: "#/" + prev[0] }, { label: "NEXT &nbsp;·&nbsp; " + next[1], href: "#/" + next[0] }];
};
// which ORDER page an address belongs to ("what/thin-space/scotland" → "what/thin-space")
const orderKey = path => ORDER.map(([p]) => p).filter(p => path === p || path.startsWith(p + "/")).sort((a, b) => b.length - a.length)[0] || null;

const WHAT_INTRO = [
  { id: "what-we-do", intro: true, img: IMG + "thin-space-scotland-dinner-shoot.jpg", kicker: "WHAT", title: "WHAT WE DO",
    paras: [
      "Flattery Films is a collective of award-winning directors, cinematographers, and producers united by a shared commitment to meaningful storytelling.",
      "We create cinematic documentaries and docuseries that explore the honesty, complexity, and beauty of the human experience.",
      "We bring that same storytelling sensibility to branded content, creating films that help brands connect with audiences on a deeper, more meaningful level.",
      "Whether following extraordinary individuals around the world or partnering with a global brand, our purpose remains the same: to tell stories with integrity, depth, and lasting resonance.",
      "We believe great storytelling begins with trust. It’s what allows us to look deeper, connect more honestly, and capture the moments that make a story worth telling." ] },
  { id: "services", intro: true, img: IMG + "sean-murphy-bison.jpg", kicker: "WHAT", title: "SERVICES",
    list: ["Docuseries", "Full-length docs", "Full-length features", "Scripting", "Original scripting", "Script rewrites", "Talent acquisition",
           "Location procurement", "Voice-over", "Original scoring", "Show development", "Studio and on location", "Drone",
           "Deep sea capabilities", "BTS", "Product & marketing stills", "In-house editing", "Color correction", "Sound design", "Edit direction"] },
];
// WHAT WE DO — three squares. Hover (or tap) one and its list rolls out over black.
//   img = the square's picture · clip = optional silent video that plays in the square
const V = "assets/video/", POST = "assets/img/posters/";
const PHASES = [
  { id: "pre-production", title: "PRE-PRODUCTION", img: IMG + "pre-production-bote-collage-wide.jpg", sq: IMG + "pre-production-bote-collage.jpg",
    list: ["Permitting", "Show Development", "Original Scripting", "Script Rewrites", "Talent Acquisition",
           "Location Scouting &amp; Procurement", "Local Hires"] },
  { id: "production", title: "PRODUCTION", img: IMG + "thin-space-scotland-dinner-crew.jpg", sq: IMG + "sean-murphy-water-softbox.jpg",
    list: ["Studio &amp; On-Location Production", "Cinematic Drone Cinematography", "Deep-Sea Filming",
           "Behind-the-Scenes (BTS)", "World-Class Still Photography"] },
  { id: "post-production", title: "POST-PRODUCTION", img: POST + "short-beneath-the-surface.jpg", clip: V + "what-we-do-beneath-the-surface.mp4",
    list: ["Editing", "Editorial Direction", "Color Correction", "Sound Design", "Original Scoring", "Voiceover"] },   // "Fast-Channel Creation" left out of the 8 Dec copy
];
const WHAT_STORY = [
  { id: "what-we-do", intro: true, img: IMG + "sean-murphy-bison.jpg", kicker: LABELS.what, title: "GREAT STORYTELLING<br>BEGINS WITH TRUST.",
    paras: [   // copy from Sasha, 8 Dec 2026
      "Flattery Films creates cinematic documentaries and docuseries that explore the honesty, complexity, and beauty of the human experience.",
      "We bring that same documentary sensibility to branded content, uncovering the human stories behind brands and creating films that connect with audiences on a deeper, more meaningful level.",
      "Whether following extraordinary individuals around the world or partnering with a global brand, our purpose remains the same: to tell stories with integrity, depth, and lasting resonance." ] },
  ...PHASES.map((c, i) => ({ id: c.id, kicker: LABELS.what + " · " + String(i + 1).padStart(2, "0"), title: c.title,
    img: c.img, clip: c.clip, list: c.list })),
];
const ABOUT_INTRO = [   // copy from Sasha, 8 Dec 2026
  { id: "about-us", intro: true, img: IMG + "thin-space-scotland-bagpiper.jpg", kicker: "ABOUT US", title: "REAL CONNECTION<br>HAS TO BE EARNED.",
    paras: [
      "Documentary storytelling is at the heart of Flattery Films. From original documentaries and docuseries to cinematic branded content, we bring an instinct for authentic human storytelling to everything we create.",
      "Our collective brings decades of experience across filmmaking and television, with a track record that includes:",
      `<span class="stats"><span><b>20</b>EMMY NOMINATIONS</span><span><b>9</b>EMMY WINS</span><span><b>1B+</b>VIEWS WORLDWIDE</span></span>`,
      "Beyond our documentary work, our filmmakers have contributed to some of television’s most recognizable series, including <i>The Big Bang Theory</i>, <i>Two and a Half Men</i>, and <i>The Ellen DeGeneres Show</i>, as well as major motion pictures such as <i>The Hunger Games</i>, <i>Barbie</i>, <i>Ant-Man</i>, <i>Black Panther</i>, and <i>Spider-Man</i>.",
      "Our experience spans genres and formats, united by a shared belief that extraordinary filmmaking begins with a story worth telling." ],
    },
];
const WHERE_INTRO = { id: "everywhere", intro: true, img: IMG + "alaska-helicopter-glacier.jpg", kicker: LABELS.go, title: "EVERYWHERE!",
  lede: "Air · Sea · Land · Studio.", paras: ["Flattery will get you everywhere!"] };
// placeholder clips (assets/video) — swap for the real ones when they're cut
const WHERE_CLIPS = { AIR: ["assets/video/where-air-flight.mp4", "assets/img/posters/where-air-flight.jpg"],
                      LAND: ["assets/video/where-land-car-rollover.mp4", "assets/img/posters/where-land-car-rollover.jpg"] };
const WHERE_STILLS = { AIR: IMG + "wild-response-helicopter.jpg", SEA: IMG + "thin-space-mexico-underwater.jpg",
                       STUDIO: IMG + "sean-murphy-boxing.jpg", LAND: IMG + "thin-space-scotland-kilts-street.jpg" };
const WHO_INTRO = { id: "who-we-are", intro: true, img: IMG + "sean-murphy-water-softbox.jpg", pos: "50% 55%", kicker: LABELS.team, title: "WHO WE ARE",
  lede: "Experience is important, but it’s only the beginning.",
  paras: [
    "The Flattery Films team brings decades of experience across documentary filmmaking, television, and cinematic branded storytelling, collectively earning more than 20 Emmy nominations, 9 wins, and over a billion views worldwide.",
    "Our filmmakers have contributed to some of television’s most recognizable productions, including <i>The Big Bang Theory</i>, <i>Two and a Half Men</i>, and <i>The Ellen DeGeneres Show</i>, while also creating original docuseries such as <i>Wild Response</i> and <i>Thin Space</i>.",
    "From feature-length documentaries to short-form branded content, we bring the same creative vision and technical expertise to every project.",
    "Our experience may span genres and formats, but what unites us is a shared belief that extraordinary filmmaking begins with a story worth telling." ] };

// ---------------------------------------------------------------------
// 5) CONTACT
// ---------------------------------------------------------------------
const EMAIL  = "info@flatteryfilms.com";
const SOCIAL = [
  { label: "INSTAGRAM", href: "https://www.instagram.com/flatteryfilm/" },
  { label: "FACEBOOK",  href: "https://www.facebook.com/profile.php?id=61555957708445" },
  { label: "YOUTUBE",   href: "https://www.youtube.com/channel/UC7BpuoFglPkq3mGoRgTgWfw" },
];

// =====================================================================
//  PAGE · HOME — the film-strip logo (same code as index.html)
// =====================================================================
// HOME_MONTAGE = the film you peek at through the logo (and that opens full screen on PLAY).
//   Placeholder cut from clips already on the site — swap in Wil's montage (with sound) when it's ready.
const HOME_MONTAGE = { src: "assets/video/home-montage-placeholder.mp4", poster: "assets/img/posters/home-montage-placeholder.jpg" };
function mountHome(app) {
  // ?home=strip shows the earlier version (photos running through the logo like film)
  const PLAYMODE = new URLSearchParams(location.search).get("home") !== "strip";
  app.innerHTML = `<main class="hero"><div class="hero-in"><div class="logo-wrap"><canvas id="logo" aria-label="Flattery Films logo"></canvas>
      ${PLAYMODE ? `<button class="peep-btn" aria-label="Play the Flattery Films montage"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48"/></svg><span>PLAY</span></button>` : ""}</div>
    <p class="tagline">FLATTERY WILL GET YOU EVERYWHERE!</p></div></main>
    ${PLAYMODE ? `<div class="peep"><video muted loop playsinline autoplay preload="auto" src="${HOME_MONTAGE.src}" poster="${HOME_MONTAGE.poster}"></video>
      <button class="peep-x" aria-label="Close the film">CLOSE</button></div>` : ""}
    <div class="lightbox" id="lightbox"><figure><img alt=""><p></p><a class="story-link" hidden>READ THE STORY</a></figure></div>`;
  let alive = true;
  const STILLS = HOME_STILLS;

  // 2) LOOK & FEEL
  const SPEED       = 14;   // film speed, px per second (0 = still)
  const HOVER_SPEED = 4;    // speed while the cursor is on the logo (slows so you can pick a frame)
  const IDLE_ALPHA  = 0.75;  // brightness of the black-and-white frames at rest (0–1)
  const COLOR_REACH = 1.3;  // how far the colour spreads from the cursor, in frame-widths

  // 3) OUTLINE — the film-strip outline around the logo (sizes are px at a 520px-wide logo; they scale with it)
  const GAP    = 8;     // px from one dot to the next
  const DOT    = 1.7;   // dot radius, px — little round dots, like the PLAY ring
  const DOTS   = new URLSearchParams(location.search).get("home") !== "strip";   // ?home=strip keeps the old film perforations
  const HOLE_W = 3;   // (strip version) perforation length (along the outline), px
  const HOLE_H = 5;     // (strip version) perforation height (across the outline), px
  const ROUND  = 0.9;   // (strip version) corner rounding of each perforation, px
  const OUTLINE_SPEED       = 6;   // how fast the outline runs, px per second
  const OUTLINE_HOVER_SPEED = 20;  // outline speed while the cursor is on the logo
  const REACH  = 80;    // cursor influence radius, px
  const PUSH   = 10;    // how far perforations lift away from the cursor, px
  const BAND   = DOTS ? 0 : 12;    // width of the faint film strip under the holes, px (0 = none)

  // Logo outline from Sasha's vector (assets/img/brand/ff-logo-engraved.svg), centred on 0,0, scaled so the width is 1.
  // [0] = the bottom/right F, [1] = the top/left F; the gap between them is the diagonal arrow.
  const SHAPES = [[[-0.217,0.2906], [-0.0371,0.2906], [-0.037,0.1235], [0.0861,0.0093], [0.0862,0.2922], [0.3392,0.2923], [0.3392,-0.2254], [0.4999,-0.3736], [0.4999,0.3722], [0.4973,0.3896], [0.4898,0.409], [0.4802,0.4236], [0.4657,0.4386], [0.452,0.4482], [0.4339,0.4565], [0.4177,0.4607], [0.3947,0.463], [-0.403,0.4639]], [[-0.0537,-0.039], [-0.1333,0.0347], [-0.3136,0.0348], [-0.3133,0.2017], [-0.4997,0.3746], [-0.4993,-0.3727], [-0.4966,-0.3899], [-0.489,-0.4092], [-0.4773,-0.4265], [-0.4625,-0.4409], [-0.4483,-0.4504], [-0.4327,-0.4575], [-0.4163,-0.462], [-0.3991,-0.4639], [0.404,-0.4631], [0.2433,-0.3145], [-0.3153,-0.3148], [-0.3154,-0.0797], [-0.0106,-0.0793]]];
  // The film's path through each bar of the logo (centre line + bar width), same units.
  // piece = which half of the logo the film stays inside (0 = right/bottom half, 1 = top/left half).
  const ROUTES = [
    { w: 0.114, pts: [[-0.407, -0.0225], [0.08, -0.0225]], piece: 1, clip: [-0.3145, -1, 1, 1] },  // F middle arm (starts at the left bar's inner edge)
    { w: 0.123, pts: [[0.0246, 0.3775], [0.0246, -0.12]], piece: 0, clip: [-1, -1, 1, 0.2906] },   // inner stem (starts at the bottom bar's top edge)
    { w: 0.167, pts: [[0.55, -0.3893], [-0.4069, -0.3893], [-0.4069, 0.55]], piece: 1 },  // top bar → left bar
    { w: 0.167, pts: [[0.4196, -0.55], [0.4196, 0.3775], [-0.55, 0.3775]], piece: 0 },    // right bar → bottom bar
  ];

  const cv = app.querySelector("#logo"), ctx = cv.getContext("2d");
  let W = 0, L = 0, routes = [], outline = null, pieces = [], mouse = { x: -1e4, y: -1e4 }, over = false;
  let speed = SPEED, oSpeed = OUTLINE_SPEED, last = 0, hits = [], glow = {}, rims = [], K = 1; let DPR = 1;

  // ---- stills: a colour version and a black-and-white version of each ----
  function greyOf(img) {
    const o = document.createElement("canvas"); o.width = img.naturalWidth || img.width; o.height = img.naturalHeight || img.height;
    const g = o.getContext("2d");
    if ("filter" in g) { g.filter = "grayscale(1) contrast(1.1) brightness(1.12)"; g.drawImage(img, 0, 0); return o; }
    g.drawImage(img, 0, 0);
    try { const d = g.getImageData(0, 0, o.width, o.height), p = d.data;
      for (let i = 0; i < p.length; i += 4) { const y = p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11; p[i] = p[i + 1] = p[i + 2] = y; }
      g.putImageData(d, 0, 0); } catch (e) {}
    return o;
  }
  const PH = [["#c9834f", "#3b2a4d"], ["#5d8fa8", "#1d2b33"], ["#d9b26a", "#5a3a22"], ["#7e9b6a", "#22301f"], ["#b0606a", "#2a1a2e"], ["#6f7fb8", "#1a1c33"]];
  const frames = (STILLS.length ? STILLS : PH.map((c, i) => ({ ph: c, caption: "Placeholder still " + (i + 1) + " — add your own images in STILLS." })))
    .map((s, i) => {
      const f = { caption: s.caption || "", story: s.story || "", color: null, grey: null };
      if (s.ph) {
        const o = document.createElement("canvas"); o.width = 400; o.height = 300; const g = o.getContext("2d");
        const gr = g.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, s.ph[0]); gr.addColorStop(1, s.ph[1]);
        g.fillStyle = gr; g.fillRect(0, 0, 400, 300);
        g.fillStyle = "rgba(255,240,220,.35)"; g.beginPath(); g.arc(120 + i * 30, 110, 46, 0, 7); g.fill();
        const v = g.createRadialGradient(200, 150, 60, 200, 150, 260); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.55)");
        g.fillStyle = v; g.fillRect(0, 0, 400, 300);
        g.fillStyle = "rgba(255,255,255,.8)"; g.font = "300 26px Jost, sans-serif"; g.textAlign = "center";
        g.fillText("STILL " + String(i + 1).padStart(2, "0"), 200, 220);
        f.color = o; f.grey = greyOf(o); f.src = o.toDataURL("image/jpeg", .85);
      } else {
        // load the still, then keep a small working copy (max 900px) so the animation stays smooth;
        // the full-size original is what opens in the lightbox
        const img = new Image();
        img.onload = () => {
          const max = 900, k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
          const c = document.createElement("canvas");
          c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          f.color = c; f.grey = greyOf(c);
        };
        img.onerror = () => console.warn("Couldn't load still:", s.src);
        img.src = s.src; f.src = s.src;
      }
      return f;
    });

  // ---- geometry ----
  // Turn a polyline into dense samples, rounding each corner with radius r so frames swing round smoothly.
  function sample(pts, r) {
    const out = []; let s = 0;
    const push = (x, y, ang, k) => { if (out.length) { const p = out[out.length - 1]; s += Math.hypot(x - p.x, y - p.y); } out.push({ x, y, ang, k, s }); };
    const line = (a, b, k) => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      for (let d = 0; d <= len; d += 1) push(a[0] + Math.cos(ang) * d, a[1] + Math.sin(ang) * d, ang, k); };
    let start = pts[0];
    for (let i = 1; i < pts.length; i++) {
      const b = pts[i];
      if (i === pts.length - 1) { line(start, b, 0); break; }
      const c = pts[i + 1];
      const a1 = Math.atan2(b[1] - start[1], b[0] - start[0]), a2 = Math.atan2(c[1] - b[1], c[0] - b[0]);
      let turn = a2 - a1; while (turn > Math.PI) turn -= 2 * Math.PI; while (turn < -Math.PI) turn += 2 * Math.PI;
      const trim = r * Math.tan(Math.abs(turn) / 2);
      const p1 = [b[0] - Math.cos(a1) * trim, b[1] - Math.sin(a1) * trim];
      line(start, p1, 0);
      const side = Math.sign(turn), cx = p1[0] + Math.cos(a1 + side * Math.PI / 2) * r, cy = p1[1] + Math.sin(a1 + side * Math.PI / 2) * r;
      const steps = Math.max(4, Math.ceil(Math.abs(turn) * r));
      for (let j = 1; j <= steps; j++) {
        const ang = a1 + turn * j / steps, rad = ang - side * Math.PI / 2;
        push(cx + Math.cos(rad) * r, cy + Math.sin(rad) * r, ang, side);
      }
      start = [b[0] + Math.cos(a2) * trim, b[1] + Math.sin(a2) * trim];
    }
    return out;
  }
  function at(R, s) {                       // position/direction at distance s (extends past the ends)
    const S = R.S, n = S.length;
    if (s <= 0) { const p = S[0]; return { x: p.x + Math.cos(p.ang) * s, y: p.y + Math.sin(p.ang) * s, ang: p.ang, k: 0 }; }
    if (s >= R.len) { const p = S[n - 1], d = s - R.len; return { x: p.x + Math.cos(p.ang) * d, y: p.y + Math.sin(p.ang) * d, ang: p.ang, k: 0 }; }
    let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m].s <= s) lo = m; else hi = m; }
    return S[lo];
  }

  function build() {
    const dpr = devicePixelRatio || 1, r = cv.getBoundingClientRect();
    W = r.width; cv.width = W * dpr; cv.height = W * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); DPR = dpr;
    L = W * 0.84; const c = W / 2, P = ([x, y]) => [c + x * L, c + y * L];
    outline = new Path2D(); pieces = [];
    for (const poly of SHAPES) {
      const pc = new Path2D();
      poly.forEach((q, i) => { const [x, y] = P(q); if (i) { outline.lineTo(x, y); pc.lineTo(x, y); } else { outline.moveTo(x, y); pc.moveTo(x, y); } });
      outline.closePath(); pc.closePath(); pieces.push(pc);
    }
    K = L / 447;                                       // scale the outline sizes with the logo
    rims = SHAPES.map(poly => {
      const Q = poly.map(P), segs = []; let total = 0;
      for (let i = 0; i < Q.length; i++) {
        const a = Q[i], b = Q[(i + 1) % Q.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        segs.push({ a, b, len, start: total, ang: Math.atan2(b[1] - a[1], b[0] - a[0]) }); total += len;
      }
      const n = Math.round(total / (GAP * K));
      return { segs, total, n, step: total / n, offset: 0, holes: Array.from({ length: n }, () => ({ glow: 0, lx: 0, ly: 0 })) };
    });
    routes = ROUTES.map((rt, ri) => {
      const w = rt.w * L, S = sample(rt.pts.map(P), w / 2);
      const m = w * 0.13;                              // dark margin each side of the pictures
      const fh = w - 2 * m, fl = fh * 1.3, gap = fh * 0.1; // frame across / along / gap
      const cl = rt.clip && [P([rt.clip[0], rt.clip[1]]), P([rt.clip[2], rt.clip[3]])];
      return { ri, w, r: w / 2, S, cl, piece: rt.piece, len: S[S.length - 1].s, offset: 0, m, fh, fl, pitch: fl + gap,
               hole: { along: w * 0.05, across: w * 0.075, pitch: w * 0.14 } };
    });
    // give each strip its own run of photos, so no two strips show the same ones
    // (nothing repeats on screen once HOME_STILLS has about 40 photos)
    let first = 0;
    for (const R of routes) { R.first = first; first += Math.ceil((R.len + R.pitch * 2) / R.pitch); }
  }

  function frame(t) {
    if (!alive) return;                       // stop when you leave the home page
    const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    speed += ((over ? HOVER_SPEED : SPEED) - speed) * 0.06;
    ctx.clearRect(0, 0, W, W); hits = [];
    ctx.save(); ctx.clip(outline, "nonzero");
    ctx.fillStyle = "#101113"; ctx.fill(outline);
    if (PLAYMODE) { peekThrough(); if (peep && !peep.classList.contains("open")) placePeep(); }

    for (const R of (PLAYMODE ? [] : routes)) {
      R.offset -= speed * dt;
      ctx.save();
      ctx.clip(pieces[R.piece]);                  // keep this film inside its own half of the logo
      if (R.cl) { ctx.beginPath(); ctx.rect(R.cl[0][0], R.cl[0][1], R.cl[1][0] - R.cl[0][0], R.cl[1][1] - R.cl[0][1]); ctx.clip(); }
      const span = R.len + R.pitch * 2, n = Math.ceil(span / R.pitch), loop = n * R.pitch;
      // frames
      for (let i = 0; i < n; i++) {
        const s = ((((R.offset + i * R.pitch) % loop) + loop) % loop) - R.pitch;
        if (s < -R.fl || s > R.len + R.fl) continue;
        const p = at(R, s), f = frames[(R.first + i) % frames.length], key = R.ri + ":" + i;
        const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        const target = Math.max(0, Math.min(1, 1.25 - d / (R.fh * COLOR_REACH)));
        glow[key] = (glow[key] || 0) + (target - (glow[key] || 0)) * 0.1;
        hits.push({ x: p.x, y: p.y, f, r: R.fh * 0.8 });
        if (!f.color) continue;
        // the frame's shape is swept along the film's path, so it bends with the corner
        const half = R.fh / 2, a0 = s - R.fl / 2, a1 = s + R.fl / 2, steps = Math.ceil(R.fl / 2);
        const left = [], right = [];
        let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
        for (let j = 0; j <= steps; j++) {
          const q = at(R, a0 + (a1 - a0) * j / steps), nx = Math.cos(q.ang + Math.PI / 2), ny = Math.sin(q.ang + Math.PI / 2);
          for (const side of [-1, 1]) {
            const o = (q.k && side === q.k) ? Math.min(half, R.r * 0.97) : half;  // inner side of a bend can't go past its centre
            const x = q.x + nx * o * side, y = q.y + ny * o * side;
            (side < 0 ? left : right).push([x, y]);
            bx0 = Math.min(bx0, x); by0 = Math.min(by0, y); bx1 = Math.max(bx1, x); by1 = Math.max(by1, y);
          }
        }
        ctx.beginPath(); left.forEach(([x, y], j) => j ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
        for (let j = right.length - 1; j >= 0; j--) ctx.lineTo(...right[j]); ctx.closePath();
        ctx.save(); ctx.clip();
        // keep the picture upright, cropped to cover the frame
        const img = f.color, iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
        const bw = bx1 - bx0, bh = by1 - by0, sc = Math.max(bw / iw, bh / ih);
        const dw = iw * sc, dh = ih * sc, dx = (bx0 + bx1) / 2 - dw / 2, dy = (by0 + by1) / 2 - dh / 2;
        ctx.globalAlpha = IDLE_ALPHA * (1 - glow[key]) + 0.15 * glow[key]; ctx.drawImage(f.grey, dx, dy, dw, dh);
        if (glow[key] > 0.01) { ctx.globalAlpha = glow[key]; ctx.drawImage(img, dx, dy, dw, dh); }
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
    drawRims(dt);
    cv.style.cursor = PLAYMODE || nearest() ? "pointer" : "default";
    requestAnimationFrame(frame);
  }

  // ---- the film-strip outline: one row of perforations running round the logo's edge ----
  function rimAt(p, s) {
    s = ((s % p.total) + p.total) % p.total;
    let seg = p.segs[0];
    for (const g of p.segs) if (s >= g.start) seg = g; else break;
    const t = (s - seg.start) / seg.len;
    return [seg.a[0] + (seg.b[0] - seg.a[0]) * t, seg.a[1] + (seg.b[1] - seg.a[1]) * t, seg.ang];
  }
  function drawRims(dt) {
    oSpeed += ((over ? OUTLINE_HOVER_SPEED : OUTLINE_SPEED) - oSpeed) * 0.05;
    if (BAND) {                                   // faint strip with hairline edges
      ctx.globalAlpha = 1; ctx.lineJoin = "round";
      for (const p of rims) {
        ctx.beginPath(); p.segs.forEach((g, i) => i ? ctx.lineTo(...g.a) : ctx.moveTo(...g.a)); ctx.closePath();
        ctx.strokeStyle = "rgba(233,230,223,.16)"; ctx.lineWidth = BAND * K; ctx.stroke();
        ctx.strokeStyle = "#08090a"; ctx.lineWidth = BAND * K - 1.4; ctx.stroke();
        ctx.strokeStyle = "rgba(233,230,223,.035)"; ctx.stroke();
      }
    }
    for (const p of rims) {
      p.offset += oSpeed * dt;
      p.holes.forEach((hd, i) => {
        const [hx, hy, ang] = rimAt(p, p.offset + i * p.step);
        const dx = hx - mouse.x, dy = hy - mouse.y, dist = Math.hypot(dx, dy);
        const f = Math.max(0, 1 - dist / REACH), e = f * f;
        hd.lx += ((dist ? dx / dist : 0) * e * PUSH - hd.lx) * 0.12;
        hd.ly += ((dist ? dy / dist : 0) * e * PUSH - hd.ly) * 0.12;
        hd.glow += (f - hd.glow) * 0.1;
        ctx.globalAlpha = Math.min(1, 0.9 + hd.glow * 0.5);
        ctx.fillStyle = hd.glow > 0.05 ? "#fff" : "#A30101";
        const grow = 1 + hd.glow * 0.35;
        if (DOTS) { ctx.beginPath(); ctx.arc(hx + hd.lx, hy + hd.ly, DOT * K * grow, 0, Math.PI * 2); ctx.fill(); return; }
        const w = HOLE_W * K * grow, hh = HOLE_H * K * grow;
        ctx.save(); ctx.translate(hx + hd.lx, hy + hd.ly); ctx.rotate(ang);
        ctx.beginPath(); ctx.roundRect(-w / 2, -hh / 2, w, hh, ROUND * K); ctx.fill();
        ctx.restore();
      });
    }
  }

  // ---- PLAY: the montage, drawn where it would sit if it filled the screen — so the letters and the circle
  //      are windows onto the same film. Through the letters it's black-and-white; through the circle, in colour ----
  const peep = $(".peep", app), vid = peep && $("video", peep), btn = $(".peep-btn", app);
  const GREY = "filter" in ctx;
  function peekThrough() {
    if (!vid || vid.readyState < 2) return;
    const r = cv.getBoundingClientRect(), iw = vid.videoWidth, ih = vid.videoHeight, sc = Math.max(innerWidth / iw, innerHeight / ih);
    const dw = iw * sc, dh = ih * sc;
    ctx.globalAlpha = IDLE_ALPHA; if (GREY) ctx.filter = "grayscale(1) contrast(1.15) brightness(.95)";
    ctx.drawImage(vid, (innerWidth - dw) / 2 - r.left, (innerHeight - dh) / 2 - r.top, dw, dh);
    if (GREY) ctx.filter = "none"; ctx.globalAlpha = 1;
  }
  const placePeep = () => {                       // the full-screen film is clipped to the circle in the middle of the logo
    if (!btn) return;
    const b = btn.getBoundingClientRect();
    peep.style.setProperty("--cx", (b.left + b.width / 2) + "px"); peep.style.setProperty("--cy", (b.top + b.height / 2) + "px");
    peep.style.setProperty("--pr", (b.width / 2 - 3) + "px");
  };
  const openFilm = () => {
    if (!peep || peep.classList.contains("open")) return;
    placePeep(); peep.classList.add("open"); document.body.classList.add("film-open");
    vid.currentTime = 0; vid.muted = false; vid.loop = false; vid.controls = true; vid.play().catch(() => {});
  };
  const closeFilm = () => {
    if (!peep || !peep.classList.contains("open")) return;
    peep.classList.remove("open"); document.body.classList.remove("film-open");
    vid.controls = false; vid.muted = true; vid.loop = true; vid.play().catch(() => {});
  };
  if (peep) {
    btn.addEventListener("click", openFilm);
    $(".peep-x", peep).addEventListener("click", closeFilm);
    vid.addEventListener("ended", closeFilm);
    addEventListener("keydown", e => e.key === "Escape" && closeFilm());
    addEventListener("resize", placePeep);
    vid.muted = true;                                 // muted so browsers let it start on its own
    const go = () => alive && vid.paused && !peep.classList.contains("open") && vid.play().catch(() => {});
    go(); vid.addEventListener("canplay", go, { once: true });
    document.addEventListener("visibilitychange", go); addEventListener("pointerdown", go, { once: true });
  }

  function nearest() {
    let best = null, bd = Infinity;
    for (const h of hits) { const d = Math.hypot(h.x - mouse.x, h.y - mouse.y); if (d < h.r && d < bd) { bd = d; best = h; } }
    return best && ctx.isPointInPath(outline, mouse.x * (devicePixelRatio || 1), mouse.y * (devicePixelRatio || 1)) ? best : null;
  }

  // click a frame → open that still large, in colour, with its story
  const lb = app.querySelector("#lightbox");
  cv.addEventListener("click", () => {
    if (PLAYMODE) return openFilm();               // the whole logo is a play button too
    const h = nearest(); if (!h) return;
    lb.querySelector("img").src = h.f.src; lb.querySelector("p").textContent = h.f.caption;
    const sl = lb.querySelector(".story-link"); sl.hidden = !h.f.story; if (h.f.story) sl.href = link(h.f.story);
    lb.classList.add("show");
  });
  lb.addEventListener("click", () => lb.classList.remove("show"));

  const move = e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; over = true; };
  cv.addEventListener("pointermove", move);
  cv.addEventListener("pointerdown", move);
  cv.addEventListener("pointerleave", () => { mouse = { x: -1e4, y: -1e4 }; over = false; });

  addEventListener("resize", build);
  build(); requestAnimationFrame(frame);
  return () => { alive = false; removeEventListener("resize", build); removeEventListener("resize", placePeep);
    document.body.classList.remove("film-open"); vid && vid.pause(); };
}

// Safari draws the "iris" (photo opening as a circle) unreliably — it showed the last bio's photo everywhere.
// There, the photos crossfade instead.
if (/^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent)) document.documentElement.classList.add("no-iris");

// =====================================================================
//  SHARED · links, menu, page switching
// =====================================================================
// In this pen every page is "#/path". On the real site it's a folder: "/path/".
const link = path => "#/" + path;
// in the menu, a small red dash marks the picture for the screen you're on
const markHere = (menu, id) => document.querySelectorAll(`[data-menu="${menu}"] a`).forEach(a => a.classList.toggle("here", a.dataset.id === id));
const $ = (sel, root = document) => root.querySelector(sel);

// ---- FOOTER — small social icons, bottom left on every page ----
(() => {
  const ICON = {
    INSTAGRAM: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none"/>',
    FACEBOOK:  '<path d="M14 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5H17V4.4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.1H8v3h2.6V21"/>',
    YOUTUBE:   '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none"/>',
  };
  document.body.insertAdjacentHTML("beforeend", `<footer class="foot">${SOCIAL.map(s => `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}" title="${s.label}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round">${ICON[s.label] || ""}</svg></a>`).join("")}</footer>`);
})();

// ---- MENU (assets/site.js on the real site) ----
(() => {
  // href = goes straight to its page · tiles = opens like an accordion of pictures (first one = the section's intro)
  //   cols = pictures per row · wide = landscape pictures instead of portraits
  const MENU = [
    { label: LABELS.about,    href: link("about") },
    { label: LABELS.what,     key: "what", cols: 2, wide: true, tiles: [
        { id: "what-we-do", href: link("what/what-we-do"), img: WHAT_STORY[0].img, label: LABELS.what },
        ...PHASES.map(p => ({ id: p.id, href: link("what/" + p.id), img: p.img, label: p.title }))] },
    { label: LABELS.go,       key: "where", cols: 3, wide: true, tiles: [
        { id: "everywhere", href: link("where/everywhere"), img: WHERE_INTRO.img, label: "EVERYWHERE" },
        ...WHERE.map(w => ({ id: w.word.toLowerCase(), href: link("where/" + w.word.toLowerCase()), img: WHERE_STILLS[w.word], label: w.word }))] },
    { label: LABELS.mood,     href: link("mood") },
    { label: LABELS.team,     key: "who", cols: 3, tiles: [
        { id: "who-we-are", href: link("who/who-we-are"), img: WHO_INTRO.img, pos: WHO_INTRO.pos, label: "WHO WE ARE" },
        ...TEAM.map(p => ({ id: p.id, href: link("who/" + p.id), img: p.img, pos: p.pos, label: p.name.replace(" ", "<br>") }))] },
    { label: LABELS.projects, key: "projects", cols: 3, tiles:
        PROJECTS.map(p => ({ id: p.id, href: p.chapters ? link("what/" + p.id) : "", img: p.cover, label: `${p.num} · ${p.title}` })) },  // no page yet = greyed out
  ];
  const LINKS = [
    // { label: LABELS.stories, href: link("stories") },        // OUR STORIES — after launch
    { label: LABELS.contact, href: link("contact") },
  ];

  const tile = t => `<${t.href ? `a href="${t.href}"` : `span class="soon"`} data-id="${t.id}">
      <i style="${t.img ? `background-image:url('${t.img}');` : ""}background-position:${t.pos || "center"}"></i><b>${t.label}</b></${t.href ? "a" : "span"}>`;
  const item = m => m.href ? `
    <div class="item" data-label="${m.label}"><a class="head" href="${m.href}">${m.label}</a></div>` : `
    <div class="item" data-label="${m.label}">
      <div class="head-row"><a class="head" href="${m.tiles.find(t => t.href).href}">${m.label}</a>
        <button class="unfold" aria-expanded="false" aria-label="Show the ${m.label.toLowerCase()} pages"><span class="chev"></span></button></div>
      <div class="body"><div><div class="inner">
        <div class="tiles${m.wide ? " wide" : ""}" data-menu="${m.key}" style="--cols:${m.cols}">${m.tiles.map(tile).join("")}</div>
      </div></div></div>
    </div>`;

  document.body.insertAdjacentHTML("afterbegin", `
    <a class="wordmark" href="${link("")}" aria-label="Flattery Films — home">FLATTERY FILMS</a>
    <button class="burger" id="openBtn" aria-label="Open menu">MENU <i></i></button>
    <div class="scrim" id="scrim"></div>
    <nav class="nav" aria-label="Main">
      <a class="nav-home" href="${link("")}"><img class="nav-mark" src="assets/img/brand/ff-mark-engraved.png" alt="">HOME</a>
      <button class="close" id="closeBtn" aria-label="Close menu"></button>
      <div class="list">${MENU.map(item).join("")}</div>
      <ul class="plain">${LINKS.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}</ul>
    </nav>`);
  { const f = document.querySelector(".foot");            // the social icons again, at the foot of the menu (on phones they live only here)
    if (f) document.querySelector(".nav").insertAdjacentHTML("beforeend", `<div class="nav-social">${f.innerHTML}</div>`); }

  const body = document.body;
  const open = () => body.classList.add("open"), close = () => body.classList.remove("open");
  const openAt = label => {                                   // open the menu with one section unfolded
    open();
    const it = [...document.querySelectorAll(".item")].find(i => i.dataset.label === label);
    if (it && !it.classList.contains("is-open")) it.querySelector(".unfold")?.click();
  };
  $("#openBtn").onclick = open; $("#closeBtn").onclick = close; $("#scrim").onclick = close;
  addEventListener("keydown", e => e.key === "Escape" && close());
  document.querySelectorAll(".item .unfold").forEach(btn => btn.onclick = () => {
    const it = btn.closest(".item"), was = it.classList.contains("is-open");
    document.querySelectorAll(".item").forEach(i => { i.classList.remove("is-open"); i.querySelector(".unfold")?.setAttribute("aria-expanded", "false"); });
    if (!was) { it.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
  });
  document.querySelectorAll(".item").forEach(it => it.addEventListener("pointerenter", e => {
    const btn = it.querySelector(".unfold");
    if (e.pointerType === "mouse" && btn && !it.classList.contains("is-open")) btn.click();
  }));
  $(".nav").addEventListener("click", e => { if (e.target.closest("a")) close(); });   // any link closes the menu
  window.FFMenu = { open, close, openAt };
})();

// =====================================================================
//  SCROLL STORY — one engine for projects and WHO
//  (on the real site: the script in what/thin-space/index.html and who/index.html)
// =====================================================================
function mountStory(app, { list, total, base, crumb, onShow, endLinks, iris, tiled }, startId) {
  const stroke = '<svg viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M1 6 C 20 2, 45 9, 70 4 S 95 5, 99 3"/></svg>';
  app.innerHTML = `
    <div class="bgs"></div><div class="shade"></div><div class="pins"></div>
    <div class="crumb">${crumb}</div>
    <div class="copy"></div>
    <div class="count"><span class="num">01</span><i><b class="bar"></b></i><span>${String(total).padStart(2, "0")}</span></div>
    <button class="next"><span class="nextLabel"></span><span class="pill"></span></button>
    <main class="steps"></main>
    <div class="player" hidden><video controls playsinline></video><button class="player-x">CLOSE</button></div>`;
  const bgs = $(".bgs", app), copy = $(".copy", app), steps = $(".steps", app), pins = $(".pins", app);
  app.classList.toggle("iris", !!iris);
  app.classList.toggle("tiled", !!tiled);   // TRIAL: the words sit on white tiles, so the photos can run at full brightness      // WHO: each person opens out of the dark in a soft circle (like DARK)

  list.forEach((c, i) => {
    bgs.insertAdjacentHTML("beforeend", c.clip
      ? `<video class="bg" muted loop playsinline preload="none" data-src="${c.clip}" ${c.img ? `poster="${c.img}"` : ""}></video>`
      : `<div class="bg" style="${c.img ? `background-image:url('${c.img}');background-position:${c.pos || "center"}` : ""}"></div>`);
    const text = (c.text || "").replace(/<mark>(.*?)<\/mark>/g, `<span class="mark">$1${stroke}</span>`);
    const listen = "audio" in c ? (c.audio ? `<button class="listen" data-audio="${c.audio}">LISTEN</button>` : `<span class="listen soon">LISTEN · SOON</span>`) : "";
    const body = (c.lede ? `<p class="lede">${c.lede}</p>` : "")
      + (c.paras ? c.paras.map(t => `<p>${t}</p>`).join("") : (text ? `<p>${text}</p>` : ""))
      + (c.list ? `<ul class="svc">${c.list.map(t => `<li>${t}</li>`).join("")}</ul>` : "");
    copy.insertAdjacentHTML("beforeend", `<article class="chap${c.intro ? " intro" : ""}">
      ${c.bignum ? `<div class="bignum">${c.bignum}</div>` : ""}<div class="kicker">${c.kicker}</div><h2>${c.title}</h2>${body}
      ${c.links ? `<div class="end-links">${c.links.map(l => `<a href="${l.href}">${l.label}</a>`).join("")}</div>` : ""}
      ${c.credits ? `<div class="credits">CREDITS &nbsp;<b>${c.credits}</b></div>` : ""}
      ${c.reels ? `<div class="reels">${c.reels.map(([l, s]) => `<button class="reel" data-src="${s}"><span></span>${l}</button>`).join("")}</div>` : ""}
      ${listen}
      ${c.end ? `<div class="end-links">${endLinks}</div>` : ""}
    </article>`);
    if (c.pin) pins.insertAdjacentHTML("beforeend", `<div class="pin" data-i="${i}" style="left:${c.pin[0]}%;top:${c.pin[1]}%">
      <b>${c.pinLabel || ""}</b><i></i><em></em><span>${c.pinNote || ""}</span></div>`);
    steps.insertAdjacentHTML("beforeend", `<section class="step" data-i="${i}" aria-label="${c.title}"></section>`);
  });
  const B = [...bgs.children], C = [...copy.children], S = [...steps.children];

  let cur = -1, audio = null;
  function show(i) {
    if (i === cur) return;
    B.forEach((b, j) => {
      b.classList.toggle("on", j === i);
      if (b.tagName === "VIDEO") { if (j === i) { if (!b.src) b.src = b.dataset.src; b.play().catch(() => {}); } else b.pause(); }
    });
    pins.querySelectorAll(".pin").forEach(p => p.classList.toggle("on", +p.dataset.i === i));
    C.forEach((c, j) => { c.classList.toggle("on", j === i); c.classList.toggle("gone", j < i); });
    const n = Math.min(i + 1, total);
    $(".num", app).textContent = String(n).padStart(2, "0");
    $(".bar", app).style.height = (n / total * 100) + "%";
    const nx = list[i + 1];
    $(".nextLabel", app).textContent = nx ? nx.title : "";
    document.body.classList.toggle("last", !nx);
    history.replaceState(null, "", link(base + "/" + list[i].id));   // the address follows the story
    stopAudio();
    onShow && onShow(list[i]);
    cur = i;
  }
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && show(+e.target.dataset.i)), { threshold: 0.55 });
  S.forEach(s => io.observe(s));

  const idx = id => list.findIndex(c => c.id === id);
  function jump(id) {
    const i = idx(id); if (i < 0 || i === cur) return;
    if (Math.abs(i - cur) === 1) return S[i].scrollIntoView({ behavior: "smooth" });
    cut(() => { S[i].scrollIntoView({ behavior: "auto" }); show(i); });
  }
  const start = Math.max(0, idx(startId));
  document.documentElement.classList.add("snap");
  S[start].scrollIntoView({ behavior: "auto" }); show(start);

  // LISTEN — Will telling the story behind the still
  function stopAudio() { if (audio) { audio.pause(); audio = null; } app.querySelectorAll(".listen.playing").forEach(b => b.classList.remove("playing")); }
  // reels: open full screen with sound
  const player = $(".player", app), pv = $(".player video", app);
  const closePlayer = () => { pv.pause(); pv.removeAttribute("src"); pv.load(); player.hidden = true; };
  app.addEventListener("click", e => {
    const r = e.target.closest("button.reel");
    if (r) { stopAudio(); pv.src = r.dataset.src; player.hidden = false; pv.play().catch(() => {}); return; }
    if (e.target.closest(".player-x") || e.target === player) return closePlayer();
  });
  addEventListener("keydown", e => e.key === "Escape" && !player.hidden && closePlayer());
  app.addEventListener("click", e => {
    const b = e.target.closest("button.listen"); if (!b) return;
    if (b.classList.contains("playing")) return stopAudio();
    stopAudio(); audio = new Audio(b.dataset.audio); audio.play(); b.classList.add("playing");
    audio.onended = stopAudio;
  });

  $(".next", app).onclick = () => S[cur + 1] && S[cur + 1].scrollIntoView({ behavior: "smooth" });
  app.querySelectorAll("[data-top]").forEach(b => b.onclick = () => S[0].scrollIntoView({ behavior: "smooth" }));   // glide back to the top
  const keys = e => {
    if (document.body.classList.contains("open")) return;
    if (["ArrowDown", "PageDown", " "].includes(e.key) && S[cur + 1]) { e.preventDefault(); S[cur + 1].scrollIntoView({ behavior: "smooth" }); }
    if (["ArrowUp", "PageUp"].includes(e.key) && S[cur - 1]) { e.preventDefault(); S[cur - 1].scrollIntoView({ behavior: "smooth" }); }
  };
  addEventListener("keydown", keys);

  // long write-ups and bios scroll inside their panel: fade the bottom edge while there's more to read
  C.forEach(el => { const upd = () => el.classList.toggle("more", el.scrollTop + el.clientHeight < el.scrollHeight - 4);
    el.addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); requestAnimationFrame(upd); });
  // …and once you reach the end (or the top) of that panel, the next scroll moves on to the next screen,
  // so nobody has to move the mouse off the text to keep going
  let lastStep = 0;
  C.forEach(el => el.addEventListener("wheel", e => {
    if (el.scrollHeight <= el.clientHeight + 4) return;                       // short text: the page scrolls as normal
    const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 4, atTop = el.scrollTop <= 2;
    if ((e.deltaY > 0 && atEnd) || (e.deltaY < 0 && atTop)) {
      e.preventDefault();
      const now = performance.now(); if (now - lastStep < 900) return; lastStep = now;
      const to = S[cur + (e.deltaY > 0 ? 1 : -1)]; to && to.scrollIntoView({ behavior: "smooth" });
    }
  }, { passive: false }));
  return { jump, cleanup() { io.disconnect(); stopAudio(); B.forEach(b => b.tagName === "VIDEO" && b.pause()); app.classList.remove("iris"); removeEventListener("keydown", keys);
    document.documentElement.classList.remove("snap"); document.body.classList.remove("last"); } };
}

// ---- PAGE · PROJECT (what/thin-space/) ----
function mountProject(app, p, chapterId) {
  return mountStory(app, {
    list: p.chapters.map((c, i) => i === 0 ? { ...c, bignum: p.num } : c), total: p.chapters.length, base: "what/" + p.id,
    crumb: `<button data-mark>${LABELS.projects}</button> &nbsp;/&nbsp; ${p.title}`,
    endLinks: p.youtube ? `<a href="${p.youtube}" target="_blank" rel="noopener">WATCH ON YOUTUBE</a>` : "",
  }, chapterId);
}

// ---- PAGE · WHO (who/) ----
function mountWho(app, personId) {
  // top sign: BEHIND THE LENS / THE COLLECTIVE on the intro, then the name of whoever is on screen
  const sign = c => `<a href="${link("who/who-we-are")}">${LABELS.team}</a> &nbsp;/&nbsp; ${c.id === WHO_INTRO.id ? "THE COLLECTIVE" : c.title}`;
  return mountStory(app, {
    list: [WHO_INTRO, ...TEAM.map((t, i) => ({ ...t, kicker: t.role, title: t.name, text: t.bio,
             pinLabel: t.name.split(" ")[0], pinNote: String(i + 1).padStart(2, "0") }))],
    iris: true,
    total: TEAM.length + 1, base: "who",
    crumb: `<a href="${link("who/who-we-are")}">${LABELS.team}</a> &nbsp;/&nbsp; THE COLLECTIVE`,
    endLinks: "",
    onShow: c => { markHere("who", c.id); const el = $(".crumb", app); if (el) el.innerHTML = sign(c); },
  }, personId);
}

// ---- PAGE · WHAT (what/) — like DREAM TEAM: the intro, then PRE-PRODUCTION / PRODUCTION / POST-PRODUCTION ----
function mountWhat(app, phaseId) {
  return mountStory(app, {
    list: WHAT_STORY, total: WHAT_STORY.length, base: "what",
    crumb: `<a href="${link("what/what-we-do")}">${LABELS.what}</a> &nbsp;/&nbsp; PRE · PRODUCTION · POST`,
    onShow: c => markHere("what", c.id),
  }, phaseId);
}

// ---- BACK POCKET · the squares version of WHAT WE DO (not linked; open #/what-squares to see it) ----
function mountWhatSquares(app) {
  const [lede, ...rest] = WHAT_INTRO[0].paras;
  const phase = (c, i) => `<div class="phase" tabindex="0" aria-expanded="false">
      <div class="sq" style="background-image:url('${c.sq || c.img}')">
        ${c.clip ? `<video muted loop playsinline autoplay preload="metadata" src="${c.clip}"></video>` : ""}
        <div class="roll"><ul>${c.list.map((t, j) => `<li style="--d:${j * 60}ms">${t}</li>`).join("")}</ul></div>
      </div>
      <b><i>${String(i + 1).padStart(2, "0")}</i>${c.title}</b><span class="hint">${c.list.length} SERVICES</span>
    </div>`;
  app.innerHTML = `<main class="wwd">
    <header><div class="kicker">${LABELS.what}</div><h2>GREAT STORYTELLING<br>BEGINS WITH TRUST.</h2>
      <p class="lede">${lede}</p><div class="cols">${rest.map(t => `<p>${t}</p>`).join("")}</div></header>
    <section class="phases">${PHASES.map(phase).join("")}</section>

  </main>`;
  // mouse: the list rolls out while the cursor is on the square · touch / keyboard: tap or Enter to open and close
  app.querySelectorAll(".phase").forEach(el => {
    const set = on => { el.classList.toggle("open", on); el.setAttribute("aria-expanded", on); };
    let mouse = false;
    el.addEventListener("pointerenter", e => { mouse = e.pointerType === "mouse"; if (mouse) set(true); });
    el.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") set(false); });
    el.addEventListener("click", () => { if (!mouse) set(!el.classList.contains("open")); });
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); set(!el.classList.contains("open")); } });
  });
}

// ---- PAGE · LISTEN (about/) ----
function mountAbout(app) {
  return mountStory(app, { list: ABOUT_INTRO, total: ABOUT_INTRO.length, base: "about", crumb: `${LABELS.about}` }, null);
}

// ---- PAGE · WHERE (where/) — the write-up, then one full screen per world ----
// ---- PAGE · WE GO EVERYWHERE (where/) — one map: four red pins joined by a dotted route.
//      Scrolling opens each world out of its pin into the whole screen, holds while its words come in,
//      then closes it back into the dot while the route draws itself, dot by dot, to the next pin ----
//   The map is Sasha's topography (assets/img/where/topography.svg, 3202 × 1606). Pins and route are in the map's own units,
//   so they stay on the same hills and contour lines at any screen size. The route was traced along the contour lines.
const WHERE_MAP = { w: 3202, h: 1606, keepRight: 150, box: [2100, 333, 2876, 1453] };   // box = the part with the route, fitted in on tall (phone) screens   // keepRight = map units we may crop off the right edge (the left is where the words are)
const WHERE_PINS = { AIR: [2130, 470], SEA: [2800, 560], LAND: [2760, 1120], STUDIO: [2160, 1180] };
const WHERE_ROUTE = { cum: [0, 758.0, 1378.0, 2683.3], total: 2683.3,
  d: "M2130 470 L2229 461 L2247 455 L2265 448 L2303 435 L2331 420 L2360 406 L2387 392 L2412 381 L2434 372 L2453 366 L2471 363 L2490 363 L2510 366 L2531 371 L2553 378 L2577 388 L2603 399 L2630 414 L2658 431 L2686 449 L2712 467 L2736 489 L2758 506 L2777 521 L2800 560 L2805 544 L2816 553 L2825 561 L2831 565 L2837 574 L2841 583 L2844 594 L2846 607 L2846 621 L2844 638 L2841 655 L2837 675 L2832 695 L2827 718 L2822 740 L2818 763 L2815 786 L2813 807 L2812 827 L2812 846 L2812 863 L2812 878 L2811 892 L2809 905 L2806 917 L2802 930 L2797 943 L2791 956 L2785 971 L2779 986 L2774 1003 L2770 1020 L2767 1036 L2765 1053 L2764 1070 L2764 1088 L2766 1106 L2760 1120 L2773 1144 L2779 1166 L2786 1190 L2794 1216 L2801 1242 L2807 1268 L2811 1293 L2814 1317 L2815 1338 L2814 1356 L2810 1372 L2804 1384 L2797 1395 L2787 1403 L2776 1409 L2763 1414 L2748 1418 L2733 1421 L2717 1422 L2700 1423 L2683 1423 L2666 1423 L2648 1422 L2629 1421 L2609 1419 L2588 1417 L2566 1415 L2543 1412 L2520 1409 L2498 1405 L2478 1400 L2460 1393 L2445 1383 L2433 1372 L2424 1357 L2417 1340 L2412 1319 L2408 1296 L2404 1270 L2400 1242 L2395 1211 L2388 1178 L2380 1144 L2368 1110 L2355 1076 L2339 1047 L2322 1024 L2304 1009 L2285 1003 L2266 1007 L2248 1020 L2232 1039 L2218 1062 L2205 1084 L2193 1109 L2187 1122 L2182 1134 L2160 1180" };
function mountWhere(app, chapterId) {
  const worlds = WHERE.map((w, i) => ({ id: w.word.toLowerCase(), n: String(i + 1).padStart(2, "0"), word: w.word, line: w.line,
    pin: WHERE_PINS[w.word] || [2400, 800],
    img: (WHERE_CLIPS[w.word] || [])[1] || WHERE_STILLS[w.word],
    clip: w.word === "STUDIO" ? null : (WHERE_CLIPS[w.word] || [w.clip])[0] }));
  const N = worlds.length, START = .03, SPAN = (1 - START) / N;    // the first world starts opening on the first scroll
  const M = WHERE_MAP;
  app.classList.remove("iris");
  app.innerHTML = `<main class="we">
    <div class="crumb">${LABELS.go} &nbsp;/&nbsp; AIR · SEA · LAND · STUDIO</div>
    <section class="we-map" style="height:${100 + N * 300}vh">
      <div class="we-stage">
        <div class="we-geo under" aria-hidden="true"><img class="we-topo" src="assets/img/where/topography.svg" alt=""></div>
        ${worlds.map(w => `<div class="we-media" data-id="${w.id}">${w.clip ? `<video muted loop playsinline preload="none" data-src="${w.clip}" poster="${w.img}"></video>` : `<img src="${w.img}" alt="" loading="lazy">`}</div>`).join("")}
        <div class="we-shade"></div>
        <div class="we-geo over">
          <svg class="we-route" viewBox="0 0 ${M.w} ${M.h}" aria-hidden="true"><defs><mask id="we-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${M.w}" height="${M.h}"><path class="r-mask" d="${WHERE_ROUTE.d}"/></mask></defs>
            <path class="r-faint" d="${WHERE_ROUTE.d}"/><path class="r-lit" d="${WHERE_ROUTE.d}" mask="url(#we-mask)"/></svg>
          ${worlds.map((w, i) => `<a class="we-pin${w.pin[0] > M.w * .8 ? " left" : ""}" data-id="${w.id}" href="${link("where/" + w.id)}" style="left:${w.pin[0] / M.w * 100}%;top:${w.pin[1] / M.h * 100}%;--k:${i}"><i></i><b>${w.n} · ${w.word}</b></a>`).join("")}
        </div>
        <div class="we-copy"><div class="kicker">${LABELS.go}</div>
          <h1 class="we-title"><span class="out">EVERY</span><span class="fill">WHERE!</span></h1>
          <p class="we-sub">AIR · SEA · LAND · STUDIO</p></div>
        ${worlds.map(w => `<div class="we-text" data-id="${w.id}"><div class="kicker">${LABELS.go} · ${w.n}</div><h2>${w.word}</h2><p>${w.line}</p></div>`).join("")}
        <div class="mp-scroll"><span>SCROLL</span><i></i><span>DOWN</span></div>
      </div>
    </section>
  </main>`;

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = t => t * t * (3 - 2 * t);
  const map = $(".we-map", app), stage = $(".we-stage", app), svg = $(".we-route", app);
  const media = [...app.querySelectorAll(".we-media")], texts = [...app.querySelectorAll(".we-text")], pins = [...app.querySelectorAll(".we-pin")];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // fit the map to the screen (cover, kept to the right) and work out where each pin lands on screen
  let pts = [];
  const { cum, total } = WHERE_ROUTE;
  const build = () => {
    const W = stage.clientWidth, H = stage.clientHeight, tall = W / H < 1.05;
    lastSize = W + "x" + H;
    let k, ox, oy;
    if (tall) {                                     // phones / upright tablets: words on top, the map with its route underneath
      const [x0, y0, x1, y1] = M.box, rx = 24, ry = H * .38, rw = W - 48, rh = H * .47;
      k = Math.min(rw / (x1 - x0), rh / (y1 - y0));
      ox = rx + (rw - (x1 - x0) * k) / 2 - x0 * k; oy = ry + (rh - (y1 - y0) * k) / 2 - y0 * k;
    } else {
      k = Math.max(W / M.w, H / M.h);
      ox = Math.min(0, W - (M.w - M.keepRight) * k); oy = (H - M.h * k) / 2;
    }
    stage.classList.toggle("tall", tall);
    app.querySelectorAll(".we-geo").forEach(g => Object.assign(g.style, { left: ox + "px", top: oy + "px", width: M.w * k + "px", height: M.h * k + "px" }));
    pts = worlds.map(w => [ox + w.pin[0] * k, oy + w.pin[1] * k]);
    $(".r-mask", svg).setAttribute("stroke-dasharray", `${total} ${total}`);
  };
  let here = "", ticking = false;
  const tick = () => {
    ticking = false;
    const r = map.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight));
    stage.style.setProperty("--intro", clamp(1 - (p - START * .3) / (SPAN * .2)).toFixed(3));   // the title fades as AIR opens
    let lit = 0, open = 0, best = p < START + SPAN * .15 ? "everywhere" : "";
    worlds.forEach((w, i) => {
      const q = clamp((p - START - i * SPAN) / SPAN);                       // 0 → 1 across this world's stretch of scroll
      const e = still ? (q > .05 && q < .95 ? 1 : 0) : q < .45 ? ease(q / .45) : q < .72 ? 1 : ease(1 - (q - .72) / .28);
      const [cx, cy] = pts.at(i), far = Math.hypot(Math.max(cx, stage.clientWidth - cx), Math.max(cy, stage.clientHeight - cy)) + 40;
      const m = media.at(i), t = texts.at(i), pin = pins.at(i);
      m.style.clipPath = `circle(${(e * far).toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;
      m.style.setProperty("--z", (1.15 - .15 * e).toFixed(4));
      m.style.zIndex = e > 0 ? 2 : 1;
      t.style.setProperty("--t", clamp((e - .75) / .25).toFixed(3));
      pin.style.setProperty("--d", clamp(1 - e * 4).toFixed(3));
      pin.classList.toggle("now", p >= START + i * SPAN - SPAN * .25 && p < START + (i + 1) * SPAN - SPAN * .3);
      pin.classList.toggle("seen", q >= .72);
      open = Math.max(open, e); if (e > .5) best = w.id;
      if (q > .72) lit = i < N - 1 ? cum.at(i) + (cum.at(i + 1) - cum.at(i)) * ease((q - .72) / .28) : cum.at(i); else if (q > 0) lit = Math.max(lit, cum.at(i));
      const v = $("video", m);
      if (v) { if (e > .02) { if (!v.src) v.src = v.dataset.src; v.paused && v.play().catch(() => {}); } else if (!v.paused) v.pause(); }
    });
    $(".r-mask", svg).setAttribute("stroke-dashoffset", (total - lit).toFixed(1));
    stage.style.setProperty("--open", open.toFixed(3));
    stage.style.setProperty("--shade", Math.max(...texts.map(t => +t.style.getPropertyValue("--t") || 0)).toFixed(3));
    if (best && best !== here) { here = best; history.replaceState(null, "", link("where/" + best)); markHere("where", best); }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
  let lastSize = "";
  const onResize = () => { if (stage.clientWidth + "x" + stage.clientHeight === lastSize) return; build(); onScroll(); };   // the phone's address bar sliding doesn't count
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onResize);
  build();

  // a pin (on the map or in the menu) takes you to the moment its world is fully open
  const jump = id => {
    const i = worlds.findIndex(w => w.id === id);
    const y = map.offsetTop + (i < 0 ? 0 : (START + (i + .52) * SPAN) * (map.offsetHeight - innerHeight));
    scrollTo({ top: y, behavior: Math.abs(y - scrollY) > innerHeight * 3 ? "auto" : "smooth" });
  };
  pins.forEach(a => a.addEventListener("click", e => { e.preventDefault(); jump(a.dataset.id); }));
  if (chapterId && chapterId !== "everywhere") requestAnimationFrame(() => { jump(chapterId); onScroll(); }); else { scrollTo(0, 0); onScroll(); }
  return { jump, cleanup: () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onResize);
    app.querySelectorAll(".we video").forEach(v => v.pause()); } };
}

// the previous We Go Everywhere (full-screen chapters) — kept as a fallback, open #/where-classic to see it
function mountWhereStory(app, chapterId) {
  const worlds = WHERE.map((w, i) => ({ id: w.word.toLowerCase(), kicker: LABELS.go + " · " + String(i + 1).padStart(2, "0"), title: w.word, text: w.line,
    img: (WHERE_CLIPS[w.word] || [])[1] || WHERE_STILLS[w.word],
    clip: w.word === "STUDIO" ? null : (WHERE_CLIPS[w.word] || [w.clip])[0] }));
    const list = [WHERE_INTRO, ...worlds];
  return mountStory(app, { list, total: list.length, base: "where", crumb: `${LABELS.go} &nbsp;/&nbsp; AIR · SEA · LAND · STUDIO`,
    onShow: c => markHere("where", c.id) }, chapterId);
}

// =====================================================================
//  SINGLE-SCREEN PAGES
// =====================================================================
function screen(app, cls, inner, bg = "") {
  app.innerHTML = `<section class="screen ${cls}">${bg}<div class="shade"></div><div class="screen-copy">${inner}</div></section>`;
  return $(".screen", app);
}
const stopVideo = v => () => { v.pause(); v.removeAttribute("src"); v.load(); };

// ---- PAGE · MOOD (mood/) — the reel ----
function mountMood(app) {
  // ---- what the page is made of — swap pictures and words here ----
  const EYE = "assets/img/mood/portraits-collage.jpg";       // the picture inside the blinking O — shown whole, on white
  // each mood board is laid out like a magazine spread: layout "a" · "a flip" (mirrored) · "c" (full-bleed)
  //   out = the outlined words · fill = the solid word · hero = big picture · side = small picture · strip = three small ones
  const M = "assets/img/mood/";
  const BOARDS = [
    { n: "I", layout: "a", out: "PAINT IT", fill: "LOUD",
      hero: M + "paint-jump.jpg", heroPos: "50% 40%", side: M + "spoonbill.jpg", sidePos: "48% 50%",
      strip: [M + "shapers.jpg", M + "detroit-board.jpg"],
      meta: [["WITH", "BOTE"], ["FEELS LIKE", "PINK WALLS, WET PAINT, NO RULES"]] },
    { n: "II", layout: "a flip", out: "STRIKE A", fill: "POSE",
      hero: M + "portrait-devil.jpg", heroPos: "50% 30%", side: M + "portrait-top-hat.jpg", sidePos: "50% 20%",
      strip: [M + "portrait-beach-band.jpg", M + "portrait-grapes.jpg"],
      meta: [["SUBJECTS", "MUSICIANS, MISFITS"], ["FEELS LIKE", "FLASH, NERVE, A STRAIGHT FACE"]] },
    { n: "III", layout: "c", out: "MADE BY", fill: "HAND",
      hero: M + "artist-studio.jpg", heroPos: "45% 50%", side: M + "artist-painting.jpg", sidePos: "55% 50%",
      strip: [M + "artist-marker.jpg", M + "artist-screen.jpg", M + "artist-wall.jpg"],
      meta: [["SUBJECT", "THE ARTIST AT WORK"], ["FEELS LIKE", "FOAM, INK, LATE NIGHTS"]] },
  ];
  const CREED = ["LOOK CLOSER", "LISTEN", "ROLL CAMERA", "GO ANYWHERE", "TOGETHER", "LEAVE A MARK"];
  const BADGE = "FLATTERY WILL GET YOU EVERYWHERE · ";

  const label = t => `<header class="mp-h"><span>${t}</span></header>`;
  const creedRow = (dir, from) => { const words = [...CREED.slice(from), ...CREED.slice(0, from)];   // each line starts on a different word
    return `<div class="mp-row" data-dir="${dir}">${[...words, ...words, ...words].map(w =>
      `<span class="${w === "LEAVE A MARK" ? "fill" : ""}">${w}</span><i></i>`).join("")}</div>`; };
  const board = (b, k) => `<section class="mb ${b.layout}">
      <div class="mb-in">
        <div class="mb-red" data-speed="-.05"></div><div class="mb-black"></div>
        <figure class="mb-hero" data-speed=".04"><img src="${b.hero}" alt="" loading="lazy" style="object-position:${b.heroPos || "center"}"></figure>
        <figure class="mb-side" data-speed="-.08"><img src="${b.side}" alt="" loading="lazy" style="object-position:${b.sidePos || "center"}"></figure>
        <div class="mb-badge" data-speed=".1"><svg viewBox="0 0 200 200"><defs><path id="mbc${k}" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs>
          <circle cx="100" cy="100" r="99" /><text><textPath href="#mbc${k}">${BADGE + BADGE}</textPath></text></svg><b><i class="mark-outline"></i></b></div>
        <h3 class="mb-title"><span class="out">${b.out}</span><span class="fill">${b.fill}</span></h3>
        <dl class="mb-meta"><dt>MOOD BOARD</dt><dd>→ ${b.n}</dd>${b.meta.map(([t, d]) => `<dt>${t}</dt><dd>→ ${d}</dd>`).join("")}</dl>
        <div class="mb-strip" data-speed="-.03" style="--n:${b.strip.length}">${b.strip.map((src, i) => `<figure><img src="${src}" alt="" loading="lazy"><figcaption>0${i + 1}</figcaption></figure>`).join("")}</div>
      </div>
    </section>`;

  app.classList.remove("iris");
  app.innerHTML = `<main class="mp">
    <div class="crumb">${LABELS.mood} &nbsp;/&nbsp; MOOD BOARDS</div>

    <section class="mp-eye">
      <div class="mp-stage">
        <div class="eye-img"><img src="${EYE}" alt=""></div>
        <div class="eye-red"></div>
        <div class="mp-hero-copy">
          <div class="kicker">${LABELS.mood}</div>
          <h1 class="mp-word" aria-label="MOOD"><span>M</span><span class="o o1"></span><span class="o o2"></span><span>D</span></h1>
          <p class="mp-sub">THE PLACES, THE LIGHT, AND THE FEELING IN BETWEEN.</p>
        </div>
        <div class="mp-scroll"><span>SCROLL</span><i></i><span>DOWN</span></div>
        <div class="mp-eye-cap"><div class="kicker">THREE MOOD BOARDS</div><h2>LOOK<br>CLOSER.</h2></div>
      </div>
    </section>

    ${BOARDS.map(board).join("")}

    <section class="mp-creed">${label("→ THE CREED")}${creedRow(1, 0)}${creedRow(-1, 3)}</section>

    <section class="mp-sec mp-reel">
      ${label("→ THE REEL")}
      <div class="mp-screen"><video src="${REEL}" muted loop playsinline preload="none"></video></div>
      <button class="btn-line mp-sound">PLAY WITH SOUND</button>
    </section>
  </main>`;

  // ---- the eye: the first O blinks; scrolling opens it and its picture grows to fill the page ----
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = t => t * t * (3 - 2 * t);
  const eye = $(".mp-eye", app), stage = $(".mp-stage", app), o1 = $(".o1", app);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cx = 0, cy = 0, r0 = 0, p = 0, lid = 1, alive = true;
  const measure = () => { const s = stage.getBoundingClientRect(), o = o1.getBoundingClientRect();
    cx = o.left - s.left + o.width / 2; cy = o.top - s.top + o.height / 2; r0 = o.width / 2; };
  const paint = () => {
    const e = ease(clamp(p / .8)), far = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
    const r = r0 + e * (far - r0 + 40);
    stage.style.setProperty("--clip", `ellipse(${r.toFixed(1)}px ${(r * lid).toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`);
    stage.style.setProperty("--lidfade", clamp(1 - p / .1).toFixed(3));        // the red lid lifts first…
    stage.style.setProperty("--zoom", (1.35 - .35 * e).toFixed(4));        // …then the picture inflates and settles
    stage.style.setProperty("--copy", clamp(1 - p / .22).toFixed(3));
    stage.style.setProperty("--cap", clamp((p - .78) / .15).toFixed(3));
  };
  // blinking: every few seconds the first O's lid drops to a line and opens again (only while the eye is still closed)
  let next = performance.now() + 1400, t0 = 0;
  const blink = now => {
    if (!alive) return;
    if (p < .02 && !still) {
      if (!t0 && now > next) t0 = now;
      if (t0) { const t = (now - t0) / 260; lid = t >= 1 ? 1 : 1 - .94 * Math.sin(Math.PI * t);
        if (t >= 1) { t0 = 0; next = now + (Math.random() < .25 ? 220 : 2600 + Math.random() * 2200); } }   // sometimes a double blink
    } else lid = 1;
    paint(); requestAnimationFrame(blink);
  };

  // ---- everything else follows the scroll ----
  const rows = [...app.querySelectorAll(".mp-row")], drift = [...app.querySelectorAll("[data-speed]")];
  let ticking = false;
  // over the light boards, the menu button, corner links and icons turn dark so they stay readable
  const paper = (x, y) => document.elementsFromPoint(x, y).some(el => el.classList && el.classList.contains("mb"));
  const tick = () => {
    ticking = false;
    const B = document.body, r = eye.getBoundingClientRect();
    p = clamp(-r.top / (r.height - innerHeight));
    // once the eye is open, the white margins beside the collage count as paper too
    const im = $(".eye-img img", app), open = p > .6 && r.bottom > innerHeight / 2 && im.naturalWidth;
    const shown = open ? Math.min(innerWidth, innerHeight * im.naturalWidth / im.naturalHeight) : innerWidth;
    const margin = x => open && (x < (innerWidth - shown) / 2 || x > (innerWidth + shown) / 2);
    B.classList.toggle("paper-top", paper(innerWidth - 60, 38) || margin(innerWidth - 60));
    B.classList.toggle("paper-br", paper(innerWidth - 80, innerHeight - 26) || margin(innerWidth - 80));
    B.classList.toggle("paper-bl", paper(60, innerHeight - 26) || margin(60));
    if (still) return paint();
    drift.forEach(el => { const b = el.getBoundingClientRect(); el.style.translate = `0 ${((b.top + b.height / 2 - innerHeight / 2) * +el.dataset.speed).toFixed(1)}px`; });
    rows.forEach(row => { const b = row.getBoundingClientRect(); row.style.transform = `translateX(${(-25 + (b.top / innerHeight) * 18 * +row.dataset.dir).toFixed(2)}%)`; });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
  const onResize = () => { measure(); onScroll(); };
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onResize);
  document.fonts.ready.then(onResize); onResize(); requestAnimationFrame(blink);

  // the reel plays (silently) once it's on screen; the button turns the sound on and opens the frame up
  const v = $(".mp-screen video", app), btn = $(".mp-sound", app), reel = $(".mp-reel", app);
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else if (v.muted) v.pause(); }, { threshold: .4 });
  io.observe(v);
  btn.onclick = () => {
    if (v.muted) { v.muted = false; v.currentTime = 0; v.play(); btn.textContent = "SOUND OFF"; reel.classList.add("open-up"); }
    else { v.muted = true; btn.textContent = "PLAY WITH SOUND"; reel.classList.remove("open-up"); }
  };
  return { cleanup: () => { alive = false; removeEventListener("scroll", onScroll); removeEventListener("resize", onResize);
    document.body.classList.remove("paper-top", "paper-br", "paper-bl");
    io.disconnect(); stopVideo(v)(); } };
}

// ---- PAGE · CONTACT (contact/) — a light page, like the mood boards: white paper, red outline type, one bright picture ----
function mountContact(app) {
  const PIC = IMG + "thin-space-mexico-flats.jpg", BADGE = "FLATTERY WILL GET YOU EVERYWHERE · ";
  app.classList.remove("iris");
  app.innerHTML = `<main class="ct">
    <div class="crumb">${LABELS.contact}</div>
    <div class="ct-in">
      <div class="ct-copy">
        <div class="kicker">${LABELS.contact}</div>
        <h1 class="ct-title"><span class="out">SAY</span><span class="fill">HELLO.</span></h1>
        <a class="ct-email" href="mailto:${EMAIL}">${EMAIL.toUpperCase()}</a>
        <dl class="mb-meta ct-meta">
          <dt>WRITE</dt><dd>→ <a href="mailto:${EMAIL}">${EMAIL.toUpperCase()}</a></dd>
          <dt>FOLLOW</dt><dd>${SOCIAL.map(x => `→ <a href="${x.href}" target="_blank" rel="noopener">${x.label}</a>`).join("<br>")}</dd>
        </dl>
      </div>
      <div class="ct-pic">
        <div class="mb-red"></div>
        <figure><img src="${PIC}" alt=""></figure>
        <div class="mb-badge"><svg viewBox="0 0 200 200"><defs><path id="ctc" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs>
          <circle cx="100" cy="100" r="99" /><text><textPath href="#ctc">${BADGE + BADGE}</textPath></text></svg><b><i class="mark-outline"></i></b></div>
      </div>
    </div>
  </main>`;
  document.body.classList.add("paper-top", "paper-br", "paper-bl");       // menu, corner links and icons go dark on the white
  return () => document.body.classList.remove("paper-top", "paper-br", "paper-bl");
}

// ---- PAGE · STORIES (stories/) — an index; every row opens the chapter ----
function mountStories(app) {
  const rows = PROJECTS.flatMap(p => p.chapters
    ? p.chapters.filter(c => !c.end).map(c => `<li><a href="${link("what/" + p.id + "/" + c.id)}" data-img="${c.img}">
        <b>${p.num}</b>${p.title} &nbsp;—&nbsp; ${c.title}</a></li>`)
    : [`<li><span><b>${p.num}</b>${p.title} &nbsp;—&nbsp; SOON</span></li>`]);
  const s = screen(app, "stories", `
    <div class="kicker">STORIES</div><h2>EVERY IMAGE<br>HAS A STORY</h2>
    <ul class="rows">${rows.join("")}</ul>`,
    `<div class="still"></div>`);
  const still = $(".still", s);
  s.querySelectorAll("a[data-img]").forEach(a => a.addEventListener("pointerenter", () => {
    still.style.backgroundImage = `url('${a.dataset.img}')`; still.classList.add("on");
  }));
  $(".rows", s).addEventListener("pointerleave", () => still.classList.remove("on"));
}

// ---- 404 ----
function mountLost(app) {
  screen(app, "lost", `<div class="kicker">404</div><h2>LOST?</h2><a class="btn-line" href="${link("")}">TAKE ME HOME</a>`);
}

// =====================================================================
//  PAGE SWITCHING (the pen's stand-in for real page loads)
// =====================================================================
function cut(fn) {                       // fade to black, change, fade back in
  document.body.classList.add("cutting");
  setTimeout(() => { fn(); setTimeout(() => document.body.classList.remove("cutting"), 120); }, 380);
}
const app = document.getElementById("app");
let page = null;
function route(first) {
  const [a, b, c] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  let key = a || "home", sub = null, mount;
  if (!a) mount = mountHome;
  else if (a === "what" && b && PROJECTS.find(x => x.id === b && x.chapters)) {
    const p = PROJECTS.find(x => x.id === b && x.chapters);
    key = "what/" + b; sub = c; mount = el => mountProject(el, p, c);
  }
  else if (a === "what")    { sub = b; mount = el => mountWhat(el, b); }
  else if (a === "what-squares") mount = mountWhatSquares;
  else if (a === "why")     mount = mountAbout;   // the old How We Connect page now lands on About Us
  else if (a === "about")   mount = mountAbout;
  else if (a === "who")     { sub = b; mount = el => mountWho(el, b); }
  else if (a === "where")   { sub = b; mount = el => mountWhere(el, b); }
  else if (a === "where-classic") { sub = b; mount = el => mountWhereStory(el, b); }
  else if (a === "mood")    mount = mountMood;
  else if (a === "contact") mount = mountContact;
  else if (a === "stories") mount = mountStories;
  if (!mount) { key = "lost"; mount = mountLost; }

  if (page && page.key === key) { if (page.jump && sub) page.jump(sub); return; }   // same page: just move within it
  const go = () => {
    if (page && page.cleanup) page.cleanup();
    scrollTo(0, 0);
    app.classList.remove("iris", "tiled");
    const r = mount(app) || {};
    page = { key, cleanup: typeof r === "function" ? r : r.cleanup, jump: r.jump };
  };
  first ? go() : cut(go);
  updateCorner();
}

// add ?shade=old to the address to see the photos with the previous, darker shading
if (/[?&]shade=old\b/.test(location.search)) document.body.classList.add("shade-old");

// ---- CORNER — two clear buttons, bottom right, on every page but Home:  [← BACK]  [NEXT: TITLE →] ----
const ARROW_L = '<svg viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M23 6H2M7 1 2 6l5 5"/></svg>';
const ARROW_R = '<svg viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 6h21M17 1l5 5-5 5"/></svg>';
document.body.insertAdjacentHTML("beforeend", `<nav class="corner" aria-label="Previous and next page">
  <a class="all" role="button" tabindex="0" hidden><svg viewBox="0 0 16 16" fill="currentColor"><rect x="1.5" y="1.5" width="5" height="5" rx="1"/><rect x="9.5" y="1.5" width="5" height="5" rx="1"/><rect x="1.5" y="9.5" width="5" height="5" rx="1"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/></svg></a>
  <a class="back">${ARROW_L}</a>
  <a class="fwd">${ARROW_R}</a></nav>`);
// the grid button (and Esc): jump out of a long section — opens the menu on that section's pictures
function sectionOf(path) {
  const [a, b] = path.split("/");
  if (a === "who") return [LABELS.team, "See all bios"];
  if (a === "what" && b && PROJECTS.find(x => x.id === b)) return [LABELS.projects, "See all projects"];
  if (a === "what") return [LABELS.what, "See all of " + LABELS.what.toLowerCase()];
  if (a === "where" || a === "where-classic") return [LABELS.go, "See all places"];
  return null;
}
function openSection() {
  const sec = sectionOf(location.hash.replace(/^#\/?/, "")); if (sec) window.FFMenu.openAt(sec[0]);
}
addEventListener("keydown", e => {                      // Esc: close what's open first (menu, film, video); otherwise step out of the section
  if (e.key !== "Escape" || document.body.classList.contains("open") || document.body.classList.contains("film-open")) return;
  if (document.querySelector(".player:not([hidden]), .lightbox.show")) return;
  if (sectionOf(location.hash.replace(/^#\/?/, ""))) { e.preventDefault(); e.stopPropagation(); openSection(); }
}, true);
document.addEventListener("click", e => { if (e.target.closest(".corner .all")) { e.preventDefault(); openSection(); } });
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.closest?.(".corner .all")) { e.preventDefault(); openSection(); } });
function updateCorner() {
  const path = location.hash.replace(/^#\/?/, "").replace(/\/$/, "");
  const key = orderKey(path), i = key ? ORDER.findIndex(([p]) => p === key) : -1;
  const prev = i > 0 ? ORDER[i - 1] : HOME_PAGE, next = ORDER[i + 1] || HOME_PAGE;   // from Home (or a page outside the order) NEXT is About Us
  const back = $(".corner .back"), fwd = $(".corner .fwd");
  back.href = link(prev[0]); back.title = back.ariaLabel = "Back to " + prev[1].toLowerCase(); back.hidden = !path;
  fwd.href = link(next[0]); fwd.title = "Next: " + next[1].toLowerCase(); fwd.ariaLabel = fwd.title;
  $(".corner").hidden = !path;                                                          // Home: just the menu
  const sec = sectionOf(path), all = $(".corner .all");
  all.hidden = !sec; if (sec) { all.title = sec[1] + " (Esc)"; all.ariaLabel = sec[1]; }
}
addEventListener("hashchange", () => route(false));
document.addEventListener("click", e => {          // crumbs + end-card buttons that open the menu
  if (e.target.closest("[data-who]")) window.FFMenu.openAt(LABELS.team);
  if (e.target.closest("[data-what], [data-mark]")) window.FFMenu.openAt(LABELS.projects);
});
route(true);
