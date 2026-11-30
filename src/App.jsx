import React, { useEffect, useMemo, useRef, useState } from "react";

const profile = {
  name: "VALENTINA GODOVETS",
  subtitle: "Game Designer · Level Designer",
  email: "godovets.valya@gmail.com",
  socials: [
    { label: "LINKEDIN", href: "https://www.linkedin.com/in/valenandia/" },
    { label: "BACKLOGGERY", href: "https://www.backloggery.com/valenandia" },
    { label: "X / TW", href: "https://x.com/valenandia" },
  ],
};

const navModals = [
  {
    id: "about",
    label: "ABOUT",
    title: "Valentina Godovets",
    accent: "purple",
    body: (
      <>
        <p>Hi! My name is <strong>Valentina</strong>, and I’m a <strong>game designer</strong> focused on <strong>gameplay systems</strong>, <strong>level design</strong>, <strong>combat design</strong>, exploration, encounters, and <strong>player experience</strong>.</p>
        <p>I enjoy building mechanics that create readable goals, <strong>strong gameplay loops</strong>, and memorable player moments.</p>
        <p>Currently, I’m also expanding my expertise in <strong>AI systems in games</strong> and how they can support gameplay architecture and emergent interactions.</p>

        <div className="community-grid">
          <div className="community-card" style={{background:"#fbf9f9"}}>
            <img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202025-06-06%20150254.png" alt="Community membership badge" />
          </div>
          <div className="community-card" style={{background:"#fbf9f9"}}>
            <img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202025-06-30%20212941.png" alt="Community membership badge" />
          </div>
          <div className="community-card" style={{background:"#1c306b"}}>
            <img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202025-08-28%20220716.png" alt="Community membership badge" />
          </div>
          <div className="community-card" style={{background:"#4321aa"}}>
            <img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/images.jpeg" alt="Community membership badge" />
          </div>
        </div>

        <div className="resume-contact-divider" />

        <div className="contact-panel resume-contact-panel">
          <h3>Contact</h3>
          <p>I’m open to collaborations, creative projects, game design work, and professional opportunities.</p>
          <div className="contact-actions">
            <a className="contact-button" href="https://t.me/valenandia" target="_blank" rel="noreferrer">Telegram</a>
            <a className="contact-button" href={`mailto:${profile.email}`}>Email</a>
            <a className="contact-button" href="https://www.linkedin.com/in/valenandia/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <form className="contact-form" action={`mailto:${profile.email}`} method="POST" encType="text/plain">
            <label>Your name<input name="name" type="text" placeholder="Name" /></label>
            <label>Your email<input name="email" type="email" placeholder="email@example.com" /></label>
            <label>Message<textarea name="message" rows="5" placeholder="Write your message..." /></label>
            <button type="submit" className="contact-button contact-submit">Send message</button>
          </form>
        </div>
      </>
    ),
  },
  {
    id: "resume",
    label: "RESUME",
    title: "CV / Resume",
    accent: "purple",
    body: (
      <>
        <div className="resume-list">
          <article className="press-card">
            <span className="press-year">June 2025 – Present</span>
            <strong>Middle Game Designer — NDA</strong>
            <p>NDA</p>
          </article>

          <article className="press-card">
            <span className="press-year">Apr 2025 – Present</span>
            <strong>Game Designer &amp; Level Designer — Drakaura Games</strong>
            <p>Designed and interconnected core and meta systems, balanced mechanics, created UX documentation, and worked on player customization features.</p>
            <div className="chips" style={{marginTop:"8px"}}>
              {["SYSTEM DESIGN","LEVEL DESIGN","ENVIRONMENTAL PUZZLES","UNREAL ENGINE"].map(c=><span className="chip" key={c}>{c}</span>)}
            </div>
          </article>

          <article className="press-card">
            <span className="press-year">Dec 2024 – Present</span>
            <strong>Game Designer — Eriars</strong>
            <p>Prototyped core gameplay systems, designed magic combat and movement mechanics, and collaborated with narrative and art teams.</p>
            <div className="chips" style={{marginTop:"8px"}}>
              {["COMBAT DESIGN","ENCOUNTER DESIGN","GAME AI","UNREAL ENGINE","ARTICY"].map(c=><span className="chip" key={c}>{c}</span>)}
            </div>
          </article>
        </div>

        <p className="resume-experience-note">Nearly 10+ years of experience creating mods for various games and platforms, covering content, cosmetics and NSFW+</p>

        <div className="resume-actions">
          <a className="text-link" href="mailto:godovets.valya@gmail.com?subject=CV%20PDF%20request">Request CV PDF</a>
        </div>
      </>
    ),
  },
  {
    id: "articles",
    label: "ARTICLES",
    title: "Writing",
    accent: "purple",
    body: (
      <div className="articles-list">
        <Article
          title="The Work of the Algorithm A* in 3D Games on Unreal Engine 5"
          text="For my work, I came across the idea of implementing the A* Algorithm and a pathfinding system in 3D generated worlds based on Voronoi maps. Here is my implementation to make all the systems work."
          image="https://raw.githubusercontent.com/valenandia/valen.github.io/main/istockphoto-1224500457-2048x2048.jpg"
        />
        <Article
          title="Let’s Make MAGIC! — How Magic Is Incorporated in Gameplay in ‘The Sims 2: Making Magic’"
          text="I have been a big fan of The Sims for many years of gaming. I didn’t know much about The Sims 2, because I started playing from the 3d games in the series, but I really wanted to see what the second part offered to players. In this article, I researched the most interesting mechanics: magic, and how it helped the gameplay come through."
          image="https://raw.githubusercontent.com/valenandia/valen.github.io/main/hq720.jpg"
        />
        <Article
          title="90s Waifu — What Hypercasual Mechanics Adult Games Use?"
          text="A few years ago, when I browsed the internet for some references, I found a website full of adult games and was intrigued by that. So I went deeper and found out that a lot of these games use the same hypercasual mechanics, and it worked. Of course, it was because of naked ladies, but I wrote an article about what old games use and what we can incorporate into other projects."
          image="https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202026-05-26%20185513.png"
        />
        <Article
          title="Exploring the Mechanics and Level Design of Journey"
          text="For this article, I wanted to show how indie games — for example, the one discussed here — can demonstrate interesting level design using diegetic ways to create a world. It was a fun experience, and I wanted to share my interpretation of that."
          image="https://raw.githubusercontent.com/valenandia/valen.github.io/main/1_hotJOMYOkumqOVsl9Th2jw.jpg"
        />
      </div>
    ),
  },
  {
    id: "press",
    label: "PRESS",
    title: "Press",
    accent: "gold",
    body: (
      <div className="press-list">
        <h3>2025</h3>
        <article className="press-card">
          <span className="press-year">July, 2025 · Women in Games</span>
          <strong>Women in Games Ambassador</strong>
          <p>Became an Individual Ambassador for Women in Games in July 2025.</p>
          <a className="press-link" href="https://www.womeningames.org/a-warm-welcome-to-our-new-individual-ambassadors-of-july-2025/" target="_blank" rel="noopener noreferrer">Read announcement</a>
        </article>

        <article className="press-card">
          <span className="press-year">May, 2025 · Cyber.Sports.ru</span>
          <strong>Featured in the article about the game “The Tale of Mind”</strong>
          <a className="press-link" href="https://cyber.sports.ru/games/blogs/3321384.html" target="_blank" rel="noreferrer">Read Press</a>
        </article>

        <article className="press-card">
          <span className="press-year">March, 2025 · Prototype.Indie</span>
          <strong>Featured at the pitch-session — “The Tale of Mind”</strong>
          <a className="press-link" href="https://vk.com/video-212496568_456245939?to=L3ZpZGVvLTIxMjQ5NjU2OF80NTYyNDU5Mzk/" target="_blank" rel="noreferrer">Watch Press</a>
        </article>

        <h3>2024</h3>

        <article className="press-card">
          <span className="press-year">December, 2024 · Russia, Moscow</span>
          <strong>Finalist of hackathon “Start a Game!” — “Gerasim vs Besi”</strong>
          <a className="press-link" href="https://startgame.rsv.ru/" target="_blank" rel="noreferrer">Contest Page</a>
        </article>

        <article className="press-card">
          <span className="press-year">October, 2024 · Russia, Vologda</span>
          <strong>Finalist of hackathon “Sineus” — “Gerasim vs Besi”</strong>
          <a className="press-link" href="https://drive.google.com/drive/folders/134ZJqQUbmhEh2ZzI4UrpnsukokoDOdwK" target="_blank" rel="noreferrer">View Press</a>
        </article>

        <article className="press-card">
          <span className="press-year">August, 2024 · Astrum Entertainment</span>
          <strong>One of the best works on the course — “Paws and Cards”</strong>
          
          <a className="press-link" href="https://drive.google.com/drive/folders/134ZJqQUbmhEh2ZzI4UrpnsukokoDOdwK" target="_blank" rel="noreferrer">View Press</a>
        </article>
      </div>
    ),
  },
];

const windows = [
  {
    id: "projects",
    title: "PROJECTS",
    accent: "purple",
    items: [
      {
        id: "project-2",
        icon: "🎮",
        image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/photo_2026-09-01_17-46-20.jpg",
        label: "TRACES OF NYPHS",
        modalTitle: "Traces of Nyphs",
        tag: "PROJECT · Drakaura.Games",
        projectImage: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/b13b50_bedf2f82d8af47408f1359c267e8d8e4~mv2.avif",
        description: "Under construction",
      },
      {
        id: "project-1",
        icon: "🎮",
        image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202026-10-28%20135125.png",
        label: "STORE SIMULATOR",
        modalTitle: "Store Simulator",
        tag: "PROJECT · Eriars",
        description: "Store Simulator is a management simulator developed on Unreal Engine 5. My work focuses on game design, location customization, mini-game balance, and feature completion during production.",
        meta: [
          ["Genre", "Management Simulator"],
          ["Role", "Game Designer"],
          ["Involvement", "October 2023 — Present"],
          ["Platforms", "TBA"],
          ["Engine", "Unreal Engine 5"],
        ],
        contributions: [
          "Created and maintained detailed game design documents, including core gameplay systems.",
          "Designed player customization systems and connected them with other gameplay mechanics.",
          "Worked on UX design within my areas of responsibility, including screen flows, screen maps, interface adjustments, and usability improvements.",
          "Researched and conceptualized mini-games to support the game’s design.",
          "Built prototypes of gameplay mechanics using Unreal Engine and GameMaker.",
          "Transferred and structured narrative and gameplay information in Articy, collaborated through GitHub, and implemented iterative corrections.",
        ],
        action: "VIEW PROJECT",
        href: "https://eriars.com/en/store-simulator-en/",
        secondaryAction: "GDD EXAMPLE",
        secondaryHref: "#",
      },
      {
        id: "project-3",
        icon: "🎮",
        image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/images%20(1).jpg",
        projectImage: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/screenshot120.png",
        label: "TAMRIEL REBUILT",
        modalTitle: "Tamriel Rebuilt",
        tag: "PROJECT",
        description: "Tamriel Rebuilt is a large-scale TES III mod project for Morrowind and OpenMW. My work combined game generalist tasks, level design, quest work, narrative design, and testing across Tamriel’s mainland regions.",
        meta: [
          ["Genre", "TES III: Mod"],
          ["Role", "Game Generalist, Level Designer, Narrative Designer"],
          ["Involvement", "Occasional contributions until 2020"],
          ["Platforms", "Nexus Mods"],
          ["Engine", "OpenMW"],
        ],
        contributions: [
          "Developed engaging quests and character narratives to enhance player immersion across Tamriel’s mainland regions.",
          "Utilized Morrowind’s Construction Set to construct detailed exterior landscapes, cities, and interior spaces, ensuring lore consistency and visual quality.",
          "Conducted thorough testing of quests to verify functionality, balance, and a seamless player experience.",
        ],
        awardImage: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/azbsetn.png",
        awardLabel: "Community Project Award",
        awardPlacement: "top",
        awardSize: "large",
        action: "VIEW PROJECT",
        href: "https://www.nexusmods.com/morrowind/mods/42145",
        secondaryAction: "OFFICIAL SITE",
        secondaryHref: "https://www.tamriel-rebuilt.org/",
      },
    ],
  },
  {
    id: "wishlist",
    title: "WISHLIST",
    accent: "violet",
    large: true,
    items: [
      {
        id: "wishlist-1",
        icon: "⭐",
        image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/logo1.png",
        label: "TRACES OF NYPHS",
        modalTitle: "Traces of Nyphs",
        tag: "WISHLIST",
        body: <p className="under-construction">Under construction</p>,
      },
    ],
  },
  {
    id: "encounters",
    title: "ENCOUNTERS",
    accent: "gold",
    items: [
      {
        id: "encounter-1",
        icon: "⚔️",
        image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/thinking...%20(2).png",
        label: "COMBAT PROTOTYPE",
        modalTitle: "Combat Prototype",
        tag: "ENCOUNTER",
        body: <p className="under-construction">Under construction</p>,
      },
      {
        id: "encounter-2",
        icon: "👑",
        image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/thinking...%20(2).png",
        label: "BOSS FIGHT ENCOUNTER",
        modalTitle: "Boss Fight Encounter",
        tag: "ENCOUNTER",
        body: <p className="under-construction">Under construction</p>,
      },
      {
        id: "encounter-3",
        icon: "🌊",
        image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/thinking...%20(2).png",
        label: "WAVE-BASED ENCOUNTER",
        modalTitle: "Wave-Based Encounter",
        tag: "ENCOUNTER",
        body: <p className="under-construction">Under construction</p>,
      },
    ],
  },
  {
    id: "work",
    title: "WORK EXAMPLES",
    accent: "violet",
    items: [
      { id: "work-1", icon: "💼", image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/thinking...%20(1).png", label: "BLOOD & HP FRAMEWORK", modalTitle: "Blood & HP Framework", tag: "WORK", body: <p className="under-construction">Under construction</p> },
      { id: "work-2", icon: "💼", image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/thinking...%20(1).png", label: "ENVIRONMENT PUZZLE FRAMEWORK", modalTitle: "Environment Puzzle Framework", tag: "WORK", body: <p className="under-construction">Under construction</p> },
      { id: "work-3", icon: "💼", image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/thinking...%20(1).png", label: "COMBAT DESIGN FRAMEWORK", modalTitle: "Combat Design Framework", tag: "WORK", body: <p className="under-construction">Under construction</p> },
      { id: "work-4", icon: "💼", image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/thinking...%20(1).png", label: "PITCH DOC: THE TALE OF MIND", modalTitle: "Pitch Doc: The Tale of Mind", tag: "WORK", body: <p className="under-construction">Under construction</p> },
    ],
  },
  {
    id: "games",
    title: "GAME JAMS",
    accent: "red",
    items: [
      {
        id: "game-1",
        icon: "🕹",
        image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/Untitled%20design89.png",
        label: "THE MINOTAUR'S LABYRINTH",
        modalTitle: "The Minotaur's Labyrinth",
        tag: "GAME JAM",
        status: "July, 2023",
        description: "The Minotaur's Labyrinth is a puzzle maze game created during a game jam. I worked as a game generalist and contributed to level design, custom tile assets, brainstorming, and in-engine assembly.",
        meta: [
          ["Genre", "Puzzle, Maze"],
          ["Role", "Game Generalist"],
          ["Involvement", "July 2024"],
          ["Platforms", "Itch.io"],
          ["Engine", "Unity"],
        ],
        contributions: [
          "Developed comprehensive level designs and layouts.",
          "Created and optimized custom tile assets for levels.",
          "Participated in strategic brainstorming and asset curation.",
          "Integrated and assembled all elements within the game engine.",
        ],
        href: "https://owlrazum.itch.io/maze",
        action: "ITCH.IO",
        secondaryAction: "GDD",
        secondaryHref: "https://docs.google.com/document/d/1HkyJHvpvJ54A559XAo-mI5n2L9os1gfZq6uJ7IaByYg/edit?usp=sharing",
        awardImage: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/BcvkIk.png",
        awardLabel: "Community Award",
        awardPlacement: "top",
      },
      {
        id: "game-2",
        icon: "🕹",
        image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/Untitled%20design777.png",
        topImages: [
          "https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202025-06-06%20150006.png",
          "https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202025-06-06%20172547.png",
        ],
        label: "GERAVIM VS DEMONS",
        modalTitle: "Geravim vs Demons",
        tag: "GAME JAM",
        status: "October, 2024",
        description: "Geravim vs Demons is a rogue-lite game jam project built around class mechanics, weapon balance, skill sets, and myth-inspired combat design.",
        meta: [
          ["Genre", "Rogue-lite"],
          ["Role", "Game Designer, Jammer, Generalist"],
          ["Involvement", "October 2024"],
          ["Platforms", "Itch.io"],
          ["Engine", "Unreal Engine 5"],
          ["Awards & Recognition", "Finalist in the ‘Regions and Languages of Russia’ category at the ‘Start a Game’ contest; finalist in the ‘Mythology in Art’ category, with the additional theme ‘O is Not Just a Letter’ / History of Vologda, at the ‘SINEUS’ contest."],
        ],
        contributions: [
          "Developed balance for weapons, skill sets, and class mechanics.",
          "Conducted asset sourcing.",
          "Engaged in strategic brainstorming sessions.",
          "Managed music direction, including asset selection and creation.",
        ],
        href: "https://mikhaile.itch.io/gerasimvsbesi",
        action: "ITCH.IO",
        secondaryAction: "CONCEPT DOC",
        secondaryHref: "https://docs.google.com/document/d/1oPbnDe0Q8RlAx0XEw5MaR6Xi4B6Fk9rtXqiKR9v1Kg0/edit?tab=t.0#heading=h.1fs3h2986tyf",
        extraActions: [
          { label: "PITCH DOC RU", href: "https://docs.google.com/presentation/d/1Bi2XfUUYwEkIC_r1DoHzfHXQJ_QyrjKyO1kpRlRgXVk/edit?slide=id.p#slide=id.p" },
        ],
      },
      {
        id: "game-3",
        icon: "🕹",
        image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202026-05-28%20153217.png",
        label: "TAP A PAW!",
        modalTitle: "Tap a Paw!",
        tag: "GAME JAM",
        status: "2024",
        description: "Tap a Paw: Match-3 is a solo developer match-3 mobile game featuring cute paw mechanics and casual gameplay.",
        meta: [
          ["Role", "Game Designer, Solo Developer"],
          ["Platforms", "Itch.io, Yandex.Games"],
          ["Engine", "Godot"],
        ],
        contributions: [
          "Sourced and curated a variety of assets to enhance the visual and functional elements of the game.",
          "Integrated all game materials into the engine, ensuring a seamless transition from design to implementation.",
          "Utilized ChatGPT to assist in coding, improving efficiency and functionality of game mechanics.",
        ],
        action: "ITCH.IO",
        href: "https://valenandia.itch.io/tapapaw",
        secondaryAction: "WATCH VIDEO",
        secondaryHref: "https://drive.google.com/file/d/1tEBiLoD-LjCUgI_lVaLRp1E9Z2VFTIg3/view?usp=sharing",
      },
    ],
  },
  {
    id: "links",
    title: "ANALYSES",
    accent: "green",
    items: [
      { id: "deconstruct-1", icon: "🔍", image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/zelda.png", label: "OCARINA OF TIME", modalTitle: "How Ocarina of Time Turns Tools into a Language of Exploration", tag: "ANALYSES", body: <p className="under-construction">Under construction</p> },
      { id: "behavioral-economics", icon: "🔍", image: "https://raw.githubusercontent.com/valenandia/valen.github.io/main/thinking...%20(4).png", label: "EXPLORING THE ECONOMICS OF VIRTUAL WORLDS", modalTitle: "Exploring the Economics of Virtual Worlds", tag: "Independent Research · Work in Progress" },
    ],
  },
];

const cases = [
  {id:'combat-design', title:'Mission & Encounter Design', subtitle:'"Sinner Way" — Stealth-Action Mission', category:'Mission & Encounter Design', symbol:'combat', color:'mauve'},
  {id:'npc-ai', title:'AI Systems Design', subtitle:'"Fairy Town" — NPC Behavior & Daily Life Simulation', category:'AI Systems Design', symbol:'ai', color:'mint'},
  {id:'dungeon-design', title:'Level Design', subtitle:'Dungeon Level Design & Gameplay Metrics — PvE Dungeon Space', category:'Level Design', symbol:'dungeon', color:'slate'},
  {id:'magic-performance', title:'Combat Systems Design', subtitle:'Magic Performance — Outfit-Based Builds & Crowd Combat Mechanics', category:'Combat Systems Design', symbol:'magic', color:'lavender'},
  {id:'blood-hp', title:'Resource Systems Design', subtitle:'Village "Bud Luck" — Multi-Resource Economy & Spirit State Systems', category:'Resource Systems Design', symbol:'blood', color:'rose'},
  {id:'environment-puzzles', title:'Puzzle Design', subtitle:'Environment Puzzle Framework — Open-World Adventure Puzzle Design', category:'Puzzle Design', symbol:'puzzle', color:'sage'},
];
const navigation = [
  {id:'projects',label:'Projects',icon:'projects'},
  {id:'case-studies',label:'Featured Case Studies',icon:'cases'},
  {id:'explorations',label:'Research & Creative Work',icon:'research'},
  {id:'about',label:'About',icon:'about'},
];
const extraNavigation = [{id:'awards',label:'Awards',icon:'awards'},{id:'press',label:'Press',icon:'press'}];
function Icon({name, size=22}) {
  const paths={
    cv:<><path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v5h4M9 13h6M9 16h6M9 10h2"/></>,
    home:<><path d="m3 10 9-7 9 7v11H3Z"/><path d="M9 21v-8h6v8"/></>,
    projects:<>
      <path d="M6 4h12a2 2 0 0 1 2 2v2h-4V6a2 2 0 0 1 2-2M6 4v14m0-14a2 2 0 0 0-2 2v2h2m10-2v12"/>
      <path d="M6 18H3v2a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-2H6M9 9h4m-4 3h4m-4 3h2"/>
      <path d="m12 16 2 1.5V21l-2-1-2 1v-3.5Z" fill="currentColor" opacity=".15"/>
    </>,
    cases:<>
      <path d="M12 3c3 2 5 2 8 2v7c0 5-4 8-8 10-4-2-8-5-8-10V5c3 0 5 0 8-2Z"/>
      <path d="M12 6c2 1 4 1 5 1v5c0 3-2 5-5 7-3-2-5-4-5-7V7c1 0 3 0 5-1Z" fill="currentColor" opacity=".1" stroke="none"/>
      <path d="M12 7v10m-4-5h8m-4-5-2 3 2 2 2-2Zm0 10-2-3 2-2 2 2Z"/>
    </>,
    research:<>
      <path d="M12 6C9 3 5 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-1-10 2Zm0 0v15"/>
      <path d="M5 7c1-.2 3 0 4 1m-4 3c1-.2 3 0 4 1m-4 3h3m7-7c1-1 3-1 4-1m-4 5c1-1 3-1 4-1m-4 4h3"/>
      <path d="M2 17h2m16 0h2M10 4V2h4v2"/>
    </>,
    mentoring:<>
      <path d="M5 19C7 10 11 4 21 3c0 8-4 13-12 14L5 21m2-5 10-9"/>
      <path d="m10 12 1-5m2 2 2-4m-2 9 5-1M3 22h11"/>
      <path d="M9 15c2-5 5-8 10-10-1 5-4 8-10 10Z" fill="currentColor" opacity=".12" stroke="none"/>
    </>,
    about:<>
      <ellipse cx="12" cy="12" rx="8" ry="10"/>
      <ellipse cx="12" cy="12" rx="6.2" ry="8.2" opacity=".45"/>
      <path d="M9 17c1-1 2-1 3-2v-2c-1-.5-2-2-2-4a3 3 0 0 1 6 0l1 2-1 1h-1v2l-2 1v1l3 2"/>
      <path d="M8 19c1-3 3-3 4-4 1 1 4 1 5 4" fill="currentColor" opacity=".15" stroke="none"/>
    </>,
    awards:<><path d="M7 3h10v5a5 5 0 0 1-10 0ZM7 5H3v3a4 4 0 0 0 5 4m9-7h4v3a4 4 0 0 1-5 4M12 13v6m-5 2h10"/></>,
    press:<><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M7 7h5v5H7Zm9 0h1m-1 4h1M7 16h10"/></>,
    arrow:<><path d="M4 12h16m-6-6 6 6-6 6"/></>,
    back:<><path d="M20 12H4m6-6-6 6 6 6"/></>,
    linkedin:<><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="7.5" cy="8" r="1" fill="currentColor" stroke="none"/><path d="M7.5 11v6.5M11.5 17.5V11m0 2.5c0-3 5-3 5 0v4" strokeWidth="1.8"/></>,
    x:<><path d="M4 3h4l12 18h-4L4 3ZM20 3 4 21" strokeWidth="1.5"/></>,
    substack:<><path d="M5 3h14M5 7h14M5 11h14v11l-7-4-7 4Z" strokeWidth="1.6"/></>,
    external:<><path d="M14 3h7v7m0-7L10 14M10 3H3v18h18v-7"/></>,
    mail:<><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m2 6 10 7L22 6"/></>,
    photo:<><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m3 17 5-5 4 4 4-7 5 8"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]||paths.cases}</svg>;
}
function CaseArt({type}) {
  return <svg viewBox="0 0 320 180" fill="none" aria-hidden="true" className="case-art">
    <path d="M0 150H320M40 0v180M280 0v180" stroke="currentColor" opacity=".12"/>
    {type==='combat'&&<><circle cx="160" cy="90" r="52" stroke="currentColor" opacity=".35"/><rect x="122" y="43" width="76" height="94" stroke="currentColor" strokeDasharray="4 5"/><path d="m122 123 75-73m-80 66 12 12m57-90 22 22m-10-13 12-12M139 68l43 43" stroke="currentColor" strokeWidth="2"/><circle cx="160" cy="90" r="8" fill="currentColor" opacity=".4"/></>}
    {type==='puzzle'&&<><path d="M95 138V42h59v30h70v66h-69v-35h-31v35Z" stroke="currentColor" strokeWidth="2"/><path d="M80 102h60V88h52v35" stroke="currentColor" strokeDasharray="4 5"/><circle cx="80" cy="102" r="5" fill="currentColor"/><path d="m185 123 7 7 7-7" stroke="currentColor" strokeWidth="2"/></>}
    {type==='blood'&&<><path d="M125 39s-32 40-32 60a32 32 0 0 0 64 0c0-20-32-60-32-60Z" stroke="currentColor" strokeWidth="2"/><path d="M181 66h60m-8-7 8 7-8 7m8 43h-60m8-7-8 7 8 7" stroke="currentColor" strokeWidth="2"/><path d="M105 105c0 10 8 16 16 16" stroke="currentColor"/><path d="M191 91h30m-15-15v30" stroke="currentColor" strokeWidth="2"/></>}
    {type==='magic'&&<><path d="m160 26 14 45 47 3-38 28 12 46-35-29-35 29 12-46-38-28 47-3Z" stroke="currentColor" strokeWidth="1.5"/><circle cx="160" cy="91" r="58" stroke="currentColor" opacity=".35"/><path d="m84 40 4 10 10 4-10 4-4 10-4-10-10-4 10-4Zm154 76 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="currentColor" opacity=".6"/></>}
    {type==='loop'&&<><circle cx="160" cy="90" r="50" stroke="currentColor" strokeDasharray="3 5"/><path d="M112 73a50 50 0 0 1 87-18m-3-15 4 16-16 2M208 107a50 50 0 0 1-87 18m3 15-4-16 16-2" stroke="currentColor" strokeWidth="2"/><circle cx="160" cy="90" r="17" stroke="currentColor"/><path d="m172 102 13 13" stroke="currentColor" strokeWidth="3"/></>}
    {type==='dungeon'&&<><path d="M92 42h42v32h52V42h42v96h-42v-32h-52v32H92Z" stroke="currentColor" strokeWidth="2"/><path d="M113 121V59m0 31h94V59m0 31v32" stroke="currentColor" strokeDasharray="3 5"/><circle cx="113" cy="121" r="5" fill="currentColor"/><path d="m201 116 6-5 6 5v9h-12Z" fill="currentColor"/></>}
    {type==='ai'&&<><path d="M160 53v30m-60 0h120m-120 0v34m60-34v34m60-34v34" stroke="currentColor" strokeWidth="1.5"/><rect x="138" y="29" width="44" height="26" rx="5" stroke="currentColor"/><rect x="79" y="117" width="42" height="28" rx="5" stroke="currentColor"/><rect x="139" y="117" width="42" height="28" rx="5" stroke="currentColor"/><rect x="199" y="117" width="42" height="28" rx="5" stroke="currentColor"/><circle cx="160" cy="83" r="6" fill="currentColor"/></>}
  </svg>;
}
function CastleOrnaments({portrait=false}) {
  return <span className={`castle-ornaments${portrait?' portrait-ornaments':''}`} aria-hidden="true">
    {['tl','tr','br','bl'].map(corner=><svg className={`castle-corner castle-${corner}`} key={corner} viewBox="0 0 40 40" fill="none">
      <path d="M4 35V12a8 8 0 0 1 8-8h23M9 30V16a7 7 0 0 1 7-7h14"/>
      <path d="M4 22c8 0 9-8 18-18M9 22c7 0 8-6 13-13"/>
      <path className="corner-jewel" d="m10 10 4-4 4 4-4 4Z"/>
      <circle cx="4" cy="35" r="1.5"/><circle cx="35" cy="4" r="1.5"/>
    </svg>)}
    
  </span>;
}
function PageTitle({eyebrow='Portfolio',title,children}) {
  return <header className="page-heading"><h1>{title}</h1></header>;
}
function Contact() {
  const links = [
    {label:'LinkedIn',icon:'linkedin',href:profile.socials[0].href},
    {label:'X',icon:'x',href:profile.socials[2].href},
    {label:'Email',icon:'mail',href:`mailto:${profile.email}`},
    {label:'Substack',icon:'substack',href:'https://valenandia.substack.com/?r=2l6vdl'},
  ];
  return <div className="contact-strip"><nav className="social-links" aria-label="Contact and social links">{links.map(link=><a key={link.label} className="social-icon-link" href={link.href} aria-label={link.label} target={link.icon==='mail'?undefined:'_blank'} rel={link.icon==='mail'?undefined:'noopener noreferrer'}><Icon name={link.icon} size={21}/><span className="social-tooltip" aria-hidden="true">{link.label}</span></a>)}</nav></div>;
}

function ContactForm(){
 const submit=e=>{e.preventDefault();const data=new FormData(e.currentTarget);const name=String(data.get('name')||'');const email=String(data.get('email')||'');const message=String(data.get('message')||'');window.location.href=`mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from '+name)}&body=${encodeURIComponent(message+'\n\nFrom: '+name+'\nEmail: '+email)}`;};
 return <section className="contact-form-section" aria-label="Contact form"><h2 className="contact-invitation">For collaboration, work or other projects — feel free to connect! Ty!</h2><p>Leave a message below. The button opens your email app to send it.</p><form className="contact-form" onSubmit={submit}><label>Your name<input name="name" autoComplete="name" required maxLength={120}/></label><label>Email<input type="email" name="email" autoComplete="email" required maxLength={254}/></label><label className="contact-message">Message<textarea name="message" rows={5} required maxLength={5000}/></label><button type="submit" className="cv-button contact-send-text" aria-label="Open email app to send your message" title="Open email app">Send a letter</button></form></section>;
}
function Home() {
 return <><section className="home-hero"><div className="portrait-wrap"><div className="photo-placeholder has-portrait"><img className="home-portrait" src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/Main_photo.jpg" alt="Valentina Godovets" fetchPriority="high"/><CastleOrnaments portrait/></div></div><div className="home-copy"><div className="bio original-about-copy"><p>Hi! I’m <strong>Valentina</strong>, a Game Designer focused on <strong>Systems Design, Combat &amp; Encounter Design, and Puzzle &amp; Exploration Design</strong>.</p><p>I design <strong>interconnected gameplay systems</strong>, from core mechanics and progression to combat, magic, and NPC behavior. I’m particularly interested in how individual systems work together to create <strong>engaging gameplay loops, meaningful player choices, and memorable experiences</strong>.</p></div></div></section><div className="home-continuation original-about-copy"><p>I’m comfortable working across genres, settings, and themes, including projects involving mature and adult-oriented content. I’m always open to new design challenges.</p><p>I’m <strong>detail-oriented, thoughtful, and eager to dig deep into the core of a feature</strong> — breaking down complex problems, exploring possibilities, and finding creative solutions. I’m also familiar with the <strong>full game production cycle</strong>.</p></div><AboutDivider/><section className="home-cv castle-frame" aria-label="CV and detailed portfolio"><CastleOrnaments/><p className="availability-note">Open to full-time roles &amp; collaboration</p><p className="cv-intro">You can check my CV here.</p><button className="cv-button cv-pdf-pending" type="button" disabled title="CV PDF coming soon"><Icon name="cv" size={21}/> View CV</button><p className="portfolio-request">A detailed portfolio with design documentation is available upon request.</p></section><Contact/><ContactForm/></>;
}
const caseCovers = {"combat-design": "thinking...%20(9).png", "magic-performance": "thinking...%20(8).png", "dungeon-design": "thinking...%20(2).png", "npc-ai": "thinking...%20(7).png", "environment-puzzles": "thinking...%20(5).png", "blood-hp": "thinking...%20(6).png"};
function CaseGrid(){return <><PageTitle eyebrow="Selected work" title="Featured Case Studies">Frameworks, mechanics, and spaces — a closer look at my design work.</PageTitle><div className="card-grid case-grid">{cases.map((c,i)=><a className="case-card" key={c.id} href={`#/case-studies/${c.id}`}><div className={`case-cover castle-frame ${c.color} ${['environment-puzzles','blood-hp'].includes(c.id)?'case-cover-compact':''}`}><CastleOrnaments/><span className="cover-index">CASE / {String(i+1).padStart(2,'0')}</span><img className="framework-placeholder" src={'https://raw.githubusercontent.com/valenandia/valen.github.io/main/'+(caseCovers[c.id]||'thinking...%20(1).png')} alt="" loading="lazy"/><span className="cover-arrow"><Icon name="arrow" size={18}/></span></div><div className="card-copy"><h2>{c.title}</h2><p><em>{c.subtitle}</em></p></div></a>)}</div></>}
function CaseProgress(){return <section className="case-progress"><h2>Case Study in Progress</h2><p>I'm currently working on documenting this project. More details coming soon!</p><svg className="case-progress-sword" width="64" height="68" viewBox="0 0 100 106" fill="none" aria-hidden="true"><defs><linearGradient id="case-sword-steel" x1="43" y1="7" x2="58" y2="72" gradientUnits="userSpaceOnUse"><stop stopColor="#faf5ff"/><stop offset=".45" stopColor="#b9acc9"/><stop offset="1" stopColor="#eee6f8"/></linearGradient><clipPath id="case-sword-blade"><path d="M50 7L57 20V65L50 72L43 65V20Z"/></clipPath></defs><g><path d="M50 7L57 20V65L50 72L43 65V20Z" fill="url(#case-sword-steel)" stroke="#a08bb5" strokeLinejoin="round"/><path d="M50 12V66" stroke="#fff" opacity=".65"/><g clipPath="url(#case-sword-blade)"><path className="case-sword-shimmer" d="M35 9L65 0V13L35 22Z" fill="white"/></g><path d="M35 67Q39 73 50 73Q61 73 65 67M47 75V90H53V75" stroke="#a08bb5" strokeWidth="2.4" strokeLinecap="round"/><circle cx="50" cy="93" r="3.5" fill="#d6c5e6" stroke="#a08bb5"/></g><path className="case-sword-spark" d="M78 34v12m-6-6h12M22 34v12m-6-6h12" stroke="#c1a4d8" strokeWidth="1.4" strokeLinecap="round"/></svg></section>}
function CaseHeading({title}){return <div className="case-heading"><PageTitle title={title}/><AboutDivider/></div>}
function DungeonImage({name,alt}){const src='https://raw.githubusercontent.com/valenandia/valen.github.io/main/'+encodeURIComponent(name);return <figure className="dungeon-image castle-frame"><CastleOrnaments/><a href={src} target="_blank" rel="noreferrer" aria-label={'Open full-size image: '+alt}><img src={src} alt={alt} loading="lazy"/></a></figure>}
function DungeonCaseContent(){return <div className="dungeon-case-content about-story about-work-copy"><div className="dungeon-links"><p>Explore the <a href="https://github.com/valenandia/dungeon-level-design-case" target="_blank" rel="noreferrer">project archive on GitHub</a>. Created in collaboration with environment artist <a href="https://www.artstation.com/gunivas" target="_blank" rel="noreferrer">Gunivas</a>.</p></div><section><h2>Overview</h2><p>This project explores how dungeon architecture can support player movement, exploration, and different encounter situations.</p><p>I developed a full dungeon concept, then detailed its opening section through spatial diagrams, encounter placement, gameplay metrics, and an Unreal Engine blockout. The main sequence leads from the entrance to an elite encounter in Room 3. Room 4 demonstrates the transition into the next section.</p><p>The blockout and accompanying lighting diagrams were prepared for further development by an environment artist.</p><DungeonImage name="blockout (6).png" alt="Dungeon blockout overview"/></section><section><h2>Design Brief</h2><p>The player’s overall objective is to clear the dungeon and reach its final encounter. The full-level concept combines combat, basic exploration, NPC interactions, and a puzzle extending across the level.</p><p><u>The narrative establishes three objectives:</u></p><ul><li>Activate a mechanism.</li><li>Revive an ancient creature at the end of the dungeon.</li><li>Rescue an NPC imprisoned near the boss.</li></ul><p>These objectives informed the broader layout. This case examines the spatial design of the opening sequence and the environment prepared for its encounters.</p><p><strong>The design challenge was to create a readable sequence of compact spaces with enough variation to support distinct encounter situations.</strong></p></section><section><h2>Design Goals</h2><ol><li><strong>Readable progression:</strong> Frame entrances and destinations through architecture</li><li><strong>Encounter variety:</strong> Vary elevation, approach direction, platform placement, and available floor space</li><li><strong>Basic exploration:</strong> Provide space to inspect landmarks and move around the primary route</li><li><strong>Recognizable locations:</strong> Give each room a distinct composition and silhouette</li><li><strong>Controlled visual density:</strong> Use a limited set of architectural elements with clear spatial roles</li><li><strong>Encounter escalation:</strong> Lead from introductory chambers toward a larger elite hall</li></ol></section><section><h2>References &amp; Spatial Principles</h2><p><strong>Battlespire’s Caitiff level</strong> informed the arrangement of connected chambers and passages. I used it as a reference for organizing a dungeon through spaces with recognizable functions and encounter locations.</p><p><strong>ICO</strong> informed the treatment of traversal as part of the architecture. Bridges, elevated connections, framed openings, and large landmarks influenced the relationship between enclosed rooms and exposed routes.</p><div className="dungeon-reference-gallery"><DungeonImage name="battlespire.png" alt="Battlespire spatial reference"/><DungeonImage name="ico.jpg" alt="ICO architectural reference"/></div><p>The visual reference boards connect these ideas to individual elements of the layout, including the columned hall, raised focal points, statue positions, and suspended platforms.</p><p>Four principles guided the design:</p><ul><li><strong>Give geometry a purpose.</strong> Platforms, stairs, columns, and openings define movement, frame destinations, or structure encounter space.</li><li><strong>Establish landmarks.</strong> Distinctive silhouettes and changes in scale help players recognize locations.</li><li><strong>Connect spaces visually.</strong> Entrances and approach routes introduce the architecture of the next room.</li><li><strong>Preserve readability.</strong> Repeated forms create rhythm while leaving clear areas for movement and observation.</li></ul></section><section><h2>Full Layout &amp; Encounter Sequence</h2><p>The complete dungeon is planned as a sequence of eight rooms. The detailed opening section establishes its architectural language and leads toward the first major encounter.</p><DungeonImage name="Map (1).png" alt="Full dungeon layout"/><div className="dungeon-table-scroll" role="region" aria-label="Space metrics" tabIndex={0}><table><thead><tr><th scope="col">Space</th><th scope="col">Intended role</th><th scope="col">Defining features</th></tr></thead><tbody><tr><th scope="row">Room 1</th><td>Arrival, orientation, and NPC interaction</td><td>Broad central depression and framed exits</td></tr><tr><th scope="row">Room 2</th><td>Initial combat space</td><td>Three raised enemy positions and an opposing platform</td></tr><tr><th scope="row">Connecting passage</th><td>Transition between encounters</td><td>Exposed walkway and a change in approach direction</td></tr><tr><th scope="row">Room 3</th><td>Elite encounter</td><td>Central platform, side stairs, columns, and a raised rear dais</td></tr><tr><th scope="row">Room 4</th><td>Exploration and onward movement</td><td>Suspended platform and two descending routes</td></tr></tbody></table></div><DungeonImage name="Map (4).png" alt="Opening section encounter layout"/></section><section><h2>Room 1 — Arrival &amp; Orientation</h2><p>Room 1 introduces the dungeon through a simple, open composition. A broad, shallow depression establishes a central axis across the floor.</p><p>The depression adds a recognizable spatial feature while allowing the player to cross it through ordinary movement. The surrounding floor provides space to orient, approach the planned NPC position, and identify the onward passage.</p><p>The side exit changes the direction of travel before the first combat room, allowing the next space to be revealed through its entrance.</p><DungeonImage name="blockout (10).png" alt="Room 1 arrival chamber"/></section><section><h2>Room 2 — Raised Encounter Positions</h2><p>Room 2 introduces three separate raised positions along one side of the chamber. The encounter diagram assigns an enemy to each position, establishing a repeated arrangement that the player can read on approach.</p><p>A larger platform occupies the opposite side, with a short staircase providing access. The central floor connects both sides of the room and the route toward the exit.</p><p>This composition introduces elevation within a compact encounter space. It provides a framework for testing how enemy positions, approach distance, and player movement interact.</p><p>During blockout development, the larger platform was widened and given a staircase to better express its intended role as an accessible surface.</p><DungeonImage name="blockout (8).png" alt="Room 2 raised encounter positions"/></section><section><h2>The Open Passage — Changing the Approach</h2><p>An open, angled walkway connects Room 2 to Room 3. Its exposed edges create a spatial contrast with the enclosed chambers.</p><p>The turn changes the player’s viewing direction and introduces the elite hall through a framed entrance. This transition gives the sequence a distinct traversal interval before the larger encounter space.</p><DungeonImage name="blockout (9).png" alt="Open connecting passage"/></section><section><h2>Room 3 — The Elite Hall</h2><p>Room 3 is the main spatial destination of the detailed sequence.</p><p>A raised central platform runs along the room toward a rear dais, where the elite is positioned in the encounter plan. Side stair connections link this platform to the surrounding floor.</p><p>Six columns create a rhythm around the central route. Their increasing height, together with the rising wall profile, emphasizes the rear of the chamber and strengthens the elite’s focal position.</p><p>Two front passages are represented in the layout, with one designated as closed. The available entrance controls the approach while the additional opening suggests a wider architectural network.</p><p>The hall provides several connected movement surfaces and potential interruptions to visibility. Their relationship to the planned encounter can be evaluated through subsequent gameplay testing.</p><DungeonImage name="blockout (4).png" alt="Room 3 elite hall"/></section><section><h2>Room 4 — Vertical Circulation</h2><p>Room 4 continues the route onto an elevated bridge and a larger suspended platform.</p><p>Two staircases descend from the platform in opposite directions to the lower floor. The open volume beneath the bridge and platform makes the height difference visible and gives the room a distinct silhouette.</p><p>This space explores how a single entrance can lead into a split descent, extending the dungeon’s use of vertical circulation.</p><DungeonImage name="blockout (2).png" alt="Room 4 vertical circulation"/></section><section><h2>Gameplay Metrics</h2><p>The blockout uses the following working dimensions to define room proportions, circulation, and elevation changes. All values are in metres.</p><p>The planning drawings used a scale of <strong>50 pixels per metre</strong>. This established a consistent basis for translating room footprints and architectural elements into the blockout.</p><div className="dungeon-metrics-image"><DungeonImage name="blockout (11).png" alt="Blockout gameplay metrics"/></div><h3>Room Dimensions</h3><div className="dungeon-table-scroll" role="region" aria-label="Space metrics" tabIndex={0}><table><thead><tr><th scope="col">Space</th><th scope="col">Internal dimensions</th></tr></thead><tbody><tr><th scope="row">Room 1 — Entrance chamber</th><td>7 × 8 m</td></tr><tr><th scope="row">Room 2 — Initial combat space</th><td>5 × 9 m</td></tr><tr><th scope="row">Room 3 — Elite hall</th><td>9 × 12 m</td></tr><tr><th scope="row">Room 4 — Split-level chamber</th><td>7 × 11 m</td></tr></tbody></table></div><h3>Circulation & Platforms</h3><div className="dungeon-table-scroll" role="region" aria-label="Element metrics" tabIndex={0}><table><thead><tr><th scope="col">Element</th><th scope="col">Working dimensions</th></tr></thead><tbody><tr><th scope="row">Main connecting passages</th><td>2 m wide</td></tr><tr><th scope="row">Door opening before arch framing</th><td>2 m wide</td></tr><tr><th scope="row">Clear width between arch jambs</th><td>1.64 m</td></tr><tr><th scope="row">Room 1: Central depression</th><td>3 × 7 m; 0.05 m deep</td></tr><tr><th scope="row">Room 1: Floor strips beside depression</th><td>2 m wide each</td></tr><tr><th scope="row">Room 2: Accessible platform</th><td>2 × 4 m; elevation +0.8 m</td></tr><tr><th scope="row">Room 2: Central circulation space</th><td>2 m wide</td></tr><tr><th scope="row">Room 3: Central platform</th><td>2 × 13 m; elevation +0.5 m</td></tr><tr><th scope="row">Room 4: Suspended platform</th><td>3.2 × 4 m</td></tr><tr><th scope="row">Room 4: Lower floor</th><td>Elevation −3.2 m</td></tr></tbody></table></div><h3>Stair Metrics</h3><div className="dungeon-table-scroll" role="region" aria-label="Location metrics" tabIndex={0}><table><thead><tr><th scope="col">Location</th><th scope="col">Width</th><th scope="col">Riser height</th><th scope="col">Tread depth</th></tr></thead><tbody><tr><th scope="row">Room 2: Platform access</th><td>1.2 m</td><td>0.20 m</td><td>0.30 m</td></tr><tr><th scope="row">Room 3: Side stairs</th><td>1 m</td><td>0.15 m</td><td>0.30 m</td></tr><tr><th scope="row">Room 4: Descending stairs</th><td>2 m</td><td>0.30 m</td><td>0.30 m</td></tr></tbody></table></div><p>These working values supported decisions about circulation, usable floor area, and the relationship between platforms and surrounding space. The geometry was iterated as those relationships became visible in three dimensions.</p></section><section><h2>Pacing &amp; Encounter Planning</h2><DungeonImage name="Map (3).png" alt="Encounter pacing plan"/><p>The encounter sequence establishes an initial combat section in Room 2 and an elite encounter in Room 3. NPC interactions and traversal intervals create opportunities to change the pace between combat beats.</p><p>The full-level pacing diagram places this opening sequence within the broader dungeon structure, including later exploration, puzzle activity, and the final encounter.</p><p>The diagram records the intended rhythm of the level. Its intensity values and progression percentages are planning targets for later comparison with traversal and encounter testing.</p><DungeonImage name="Map (2).png" alt="Full-level pacing graph"/><p>The full-level graph places this opening sequence within the broader dungeon progression. Its intensity values represent design targets for later gameplay validation.</p></section><section><h2>Lighting Plan &amp; Environment Art Handoff</h2><p>The lighting plan communicates the intended visual hierarchy to the environment artist. It identifies source positions, directions, and the areas each source should emphasize.</p><DungeonImage name="Map (5).png" alt="Lighting plan"/><ul><li><strong>Room 1:</strong> Establish a central point of attention within the introductory space</li><li><strong>Room 2:</strong> Emphasize raised positions and distinguish key surfaces</li><li><strong>Connecting spaces:</strong> Reinforce entrances and the direction of travel</li><li><strong>Room 3:</strong> Use elongated light areas to reinforce depth and the approach toward the rear</li></ul><p>The handoff combines the blockout, reference boards, encounter placement, and lighting diagrams. Together, these materials communicate the spatial structure and focal relationships to carry into environment development.</p><DungeonImage name="dungeon_references1.png" alt="Dungeon environment reference board 1"/><DungeonImage name="dungeon_references2.png" alt="Dungeon environment reference board 2"/></section><section><h2>Outcome</h2><p>The project produced a full dungeon concept and a detailed four-room blockout prepared for environment art development.</p><p>The case demonstrates the progression from reference selection and spatial planning to encounter placement, working metrics, and three-dimensional iteration.</p></section></div>}
function CasePage({item}){return <article className="case-page"><a className="back-link" href="#/case-studies"><Icon name="back" size={16}/> Featured Case Studies</a><CaseHeading title={`${item.title}: ${item.subtitle}`}/>{item.id==='dungeon-design'?<DungeonCaseContent/>:<CaseProgress/>}<nav className="case-pagination" aria-label="Other case studies">{cases.indexOf(item)>0?<a className="text-link" href={`#/case-studies/${cases[cases.indexOf(item)-1].id}`}><Icon name="back" size={16}/> Previous case</a>:<span/>}{cases.indexOf(item)<cases.length-1&&<a className="text-link" href={`#/case-studies/${cases[cases.indexOf(item)+1].id}`}>Next case <Icon name="arrow" size={16}/></a>}</nav></article>}
function ProjectGrid({items,base}){return <div className="card-grid">{items.map(item=><a className="project-card" key={item.id} href={`#/${base}/${item.id}`}><div className={`project-cover castle-frame ${base==='projects'&&item.id==='project-2'?'nyphs-cover-left':''}`}><CastleOrnaments/><img src={item.image} alt="" loading="lazy" onError={e=>{e.currentTarget.style.display='none';}}/><span className="project-cover-fallback">{item.modalTitle}</span><span className="cover-arrow"><Icon name="arrow" size={18}/></span></div><div className="card-copy"><span className="eyebrow">{item.tag}</span><h2>{item.modalTitle}</h2>{item.status&&<p>{item.status}</p>}</div></a>)}</div>}
function NyphsProject(){
 const sections=[
 {title:'Core Gameplay Loop & Systems',text:'I led the game design work, designing the core gameplay loop and connecting core and meta-systems. My work brought together exploration, puzzles, creature care, progression, and player customization into a coherent gameplay experience.'},
 {title:'Puzzles & Level Design',text:'I worked on level design and puzzle interactions, considering how spaces, mechanics, and progression support exploration and guide the player through the world.',image:'Puzzle & exploration screenshot',src:'https://raw.githubusercontent.com/valenandia/valen.github.io/main/ss_a24cf858f3e2f86478483865b0f2c99fd89d5fe0.1920x1080.jpg'},
 {title:'Creature Care, Mini-games & Progression',text:'I designed pet-care mechanics and the systems supporting the Nyphs, connecting creature interactions with the wider gameplay loop. I designed and iterated on mini-games, including rhythm-based interactions and music design, and worked on state-system balancing, drop mechanics, and player customization features.',image:'Creature care & mini-games screenshot',src:'https://raw.githubusercontent.com/valenandia/valen.github.io/main/photo_2026-09-01_17-46-22.jpg'},
 {title:'UX, Documentation & Collaboration',text:'I wrote and maintained design documents and technical specifications, adapting them to the project’s needs. I handed specifications over to the team for implementation and further refinement, clarifying requirements and updating them as the work evolved. I created UX documentation, curated art and music references, and collaborated with team members across disciplines.'}
 ];
 return <article className="project-detail-page nyphs-case"><a className="back-link" href="#/projects"><Icon name="back" size={16}/>Projects</a><PageTitle title="Traces of Nyphs"/><p className="project-company-label">Drakaura.Games · Game Designer</p><div className="project-hero castle-frame"><CastleOrnaments/><img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/b13b50_bedf2f82d8af47408f1359c267e8d8e4~mv2.avif" alt="Traces of Nyphs"/></div><div className="nyphs-copy"><p><strong>Traces of Nyphs</strong> is a cozy, story-driven exploration adventure. Play as Aiva, a young research assistant, explore a forgotten land, solve magical puzzles, and care for mysterious creatures called Nyphs.</p><div className="nyphs-links"><a className="cv-button" href="https://store.steampowered.com/app/4013130/Traces_of_Nyphs/" target="_blank" rel="noopener noreferrer">Steam<Icon name="external" size={14}/></a><a className="cv-button" href="https://www.drakaura.com/" target="_blank" rel="noopener noreferrer">Official Website<Icon name="external" size={14}/></a></div><dl className="nyphs-facts"><div><dt>Studio</dt><dd>Drakaura.Games</dd></div><div><dt>Role</dt><dd>Game Designer</dd></div><div><dt>Involvement</dt><dd>Apr 2025 – Present</dd></div><div><dt>Focus</dt><dd>Systems Design · Level Design · UX · Balancing</dd></div></dl><AboutDivider/><section><h2>My Role</h2><p>I led the game design work on Traces of Nyphs, shaping its core gameplay loop and connecting exploration, creature care, puzzles, and progression. My work covered systems design, level design, balancing, and design and UX documentation.</p></section>{sections.map((section,index)=><React.Fragment key={section.title}><AboutDivider/><section className={section.image?`nyphs-design-row ${index%2===0?'nyphs-image-left':''}`:''}><div><h2>{section.title}</h2><p>{section.text}</p></div>{section.image&&<div className="other-placeholder castle-frame nyphs-screenshot"><CastleOrnaments/>{section.src?<img className="nyphs-section-image" src={section.src} alt={section.image} loading="lazy"/>:<><Icon name="photo" size={30}/><span>{section.image}</span></>}</div>}</section></React.Fragment>)}<p className="nyphs-confidential">Design documentation and internal workflows are confidential and are not shown in this portfolio.</p></div></article>;
}
function StoreSimulatorProject({item}){
 const sections=[
 {title:'Game Design Documentation & Core Systems',text:'I created and maintained detailed game design documents, including the development of core gameplay systems. I translated design ideas into structured requirements and updated the documentation as the work evolved.'},
 {title:'Player Customization',text:'I designed player customization systems and connected them with other gameplay mechanics, considering how customization fits into the wider player experience.'},
 {title:'UX Design',text:'Within my areas of responsibility, I worked on screen flows, screen maps, interface adjustments, and usability improvements, documenting interactions and refining them through iteration.'},
 {title:'Mini-games & Prototyping',text:'I researched and conceptualized mini-games to support the game’s design. I also built prototypes of different gameplay mechanics using Unreal Engine and GameMaker to explore and iterate on design ideas.',image:'Gameplay prototype screenshot',src:'https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202026-10-28%20135321.png'},
 {title:'Articy & Collaboration',text:'I transferred and structured narrative and gameplay information in Articy. I collaborated through GitHub and implemented iterative corrections, keeping design information aligned with ongoing development.',image:'Articy & Collaboration',src:'https://raw.githubusercontent.com/valenandia/valen.github.io/main/photo_2025-04-09_19-10-03.jpg'}
 ];
 return <article className="project-detail-page nyphs-case"><a className="back-link" href="#/projects"><Icon name="back" size={16}/>Projects</a><PageTitle title="Store Simulator"/><p className="project-company-label">Eriars · Game Designer</p><div className="nyphs-copy"><p>A management simulator project under the working title <strong>Store Simulator</strong>. My work covered game design documentation, core systems, player customization, UX, mini-game concepts, and gameplay prototyping.</p><div className="nyphs-links"><a className="cv-button" href="https://eriars.com/en/store-simulator-en/" target="_blank" rel="noopener noreferrer">Official Website<Icon name="external" size={14}/></a></div><dl className="nyphs-facts"><div><dt>Studio</dt><dd>Eriars</dd></div><div><dt>Role</dt><dd>Game Designer</dd></div><div><dt>Project</dt><dd>Management Simulator</dd></div><div><dt>Tools</dt><dd>Unreal Engine · GameMaker · Articy · GitHub</dd></div></dl><AboutDivider/><section><h2>My Role</h2><p>I contributed to the project’s game design, developing documentation and systems, working on customization and UX, and prototyping gameplay mechanics. I also structured design information in Articy and supported iterative development through GitHub.</p></section>{sections.map((section,index)=><React.Fragment key={section.title}><AboutDivider/><section className={section.image?`nyphs-design-row ${index%2===0?'nyphs-image-left':''}`:''}><div><h2>{section.title}</h2><p>{section.text}</p></div>{section.image&&<div className="other-placeholder castle-frame nyphs-screenshot"><CastleOrnaments/>{section.src?<img className="nyphs-section-image" src={section.src} alt={section.image} loading="lazy"/>:<><Icon name="photo" size={30}/><span>{section.image}</span></>}</div>}</section></React.Fragment>)}<p className="nyphs-confidential">The project is currently in development. Internal documentation and unreleased materials cannot be shared publicly at this stage.</p></div></article>;
}
function TamrielProject(){
 const base='https://raw.githubusercontent.com/valenandia/valen.github.io/main/';
 const sections=[{title:'Level Design & World Building',text:'I contributed to exterior landscapes, settlements, and interior spaces using Morrowind’s Construction Set, working within the project’s established world and lore.',image:'E7YAil0.png',alt:'Tamriel Rebuilt world map'}, {title:'Quests & Narrative',text:'My contributions included quest work and character narratives, supporting exploration and the player’s connection to the world.',image:'TR1609RegionMap.jpg',alt:'Tamriel Rebuilt regional map'}, {title:'Testing & Iteration',text:'I tested quests and gameplay to help identify issues with functionality, balance, and the overall player experience.'}];
 return <article className="project-detail-page nyphs-case"><a className="back-link" href="#/projects"><Icon name="back" size={16}/>Projects</a><PageTitle title="Tamriel Rebuilt"/><p className="project-company-label">Community Mod Project · Game Generalist, Level &amp; Narrative Design</p><div className="nyphs-copy"><p><strong>Tamriel Rebuilt</strong> is a large-scale community mod for <em>The Elder Scrolls III: Morrowind</em>, expanding the game beyond Vvardenfell to the Morrowind mainland. Created by volunteer artists, modders, and writers, the project builds on the world, lore, and atmosphere of the original game.</p><div className="nyphs-links"><a className="cv-button" href="https://www.nexusmods.com/morrowind/mods/42145" target="_blank" rel="noopener noreferrer">Nexus Mods<Icon name="external" size={14}/></a><a className="cv-button" href="https://www.tamriel-rebuilt.org/" target="_blank" rel="noopener noreferrer">Official Website<Icon name="external" size={14}/></a><a className="cv-button" href="https://www.youtube.com/watch?v=UMLOgIC7yrM&t=46s" target="_blank" rel="noopener noreferrer">Update 17.09 · Video<Icon name="external" size={14}/></a></div><dl className="nyphs-facts"><div><dt>Project</dt><dd>Community-developed Morrowind expansion</dd></div><div><dt>Role</dt><dd>Game Generalist · Level Design · Narrative Design</dd></div><div><dt>Involvement</dt><dd>Occasional contributions until 2020</dd></div><div><dt>Tools</dt><dd>Morrowind Construction Set · OpenMW</dd></div></dl><AboutDivider/><section><h2>My Contribution</h2><p>I participated in Tamriel Rebuilt on an occasional basis until 2020. My work combined level design, quest and narrative contributions, world building, and testing within a collaborative modding community.</p></section>{sections.map((section,index)=><React.Fragment key={section.title}><AboutDivider/><section className={section.image?`nyphs-design-row ${index%2===1?'nyphs-image-left':''}`:''}><div><h2>{section.title}</h2><p>{section.text}</p></div>{section.image&&<div className="castle-frame nyphs-screenshot"><CastleOrnaments/><img className="nyphs-section-image" src={base+section.image} alt={section.alt} loading="lazy"/></div>}</section></React.Fragment>)}<div className="tamriel-screenshot-gallery">{['Gallery_OE18.png','Gallery_OE1_0.png','Gallery_OE5.png'].map((name,i)=><div className="castle-frame" key={name}><CastleOrnaments/><img src={base+name} alt={`Tamriel Rebuilt gameplay screenshot ${i+1}`} loading="lazy"/></div>)}</div><p className="nyphs-confidential">Images and maps are sourced from Tamriel Rebuilt materials across different project updates and are shown to illustrate the project. They do not represent individual authorship of the pictured areas. All rights belong to their respective creators.</p></div></article>;
}
function VirtualEconomiesResearch({item}){
 return <article className="case-page project-detail-page virtual-economies">
  <a className="back-link" href="#/explorations/research"><Icon name="back" size={16}/> Research &amp; Creative Work</a>
  <CaseHeading title={item.modalTitle}/>
  <p className="project-company-label research-status"><em>{item.tag}</em></p>
  <div className="about-story about-work-copy">
   <p>I am currently developing an independent research interest at the intersection of economics, game design, and computational social sciences, with a particular focus on <strong>virtual economies in massively multiplayer online games (MMOs)</strong>.</p>
   <figure className="project-title-cover castle-frame"><CastleOrnaments/><img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/pvw2146.png" alt="Illustration for Exploring the Economics of Virtual Worlds" loading="lazy"/></figure>
   <p>I am interested in exploring how economic systems emerge and evolve within persistent virtual worlds, how <strong>monetary mechanisms and player-driven markets</strong> influence economic behaviour, and how different approaches to resource distribution, currency regulation, and market design affect the stability of these ecosystems.</p>
   <p>One of the central questions I want to explore is whether virtual economies can serve as valuable environments for <strong>observing economic processes, testing theoretical assumptions</strong>, and investigating mechanisms that may have applications beyond the gaming industry.</p>
   <p>At this stage, I am reviewing relevant economic theories, studying existing MMO economies, and identifying potential research questions and methodological approaches. I am particularly interested in <strong>computational economics, mechanism design, and agent-based modelling</strong> as possible frameworks for further investigation.</p>
   <p>Over the next 2–3 years, I intend to develop this initial exploration into a more structured academic research project and <strong>pursue PhD studies in Economics</strong>. My long-term goal is to investigate the connections between virtual economic systems and real-world digital markets, contributing to a broader understanding of how complex economic mechanisms can be designed, modelled, and evaluated.</p>
  </div>
 </article>;
}
function OcarinaArticle(){return <div className="ocarina-article dungeon-case-content about-story about-work-copy" dangerouslySetInnerHTML={{__html:"<div class=\"ocarina-credits\"><p>Written in collaboration with <a href=\"https://www.youtube.com/@M4CAR\" target=\"_blank\" rel=\"noreferrer\">Mikhail Shramko (@ShramkoMA)</a>. Special thanks to the <a href=\"https://www.youtube.com/@M4CAR\" target=\"_blank\" rel=\"noreferrer\">M4CAR channel</a> for the screenshots.</p></div><p>For a generation of players, these interactions shaped an early understanding of how exploration games communicate. The game rarely needed to explain every relationship directly. Instead, it taught through repetition, visual consistency and structured discovery. Players learned to recognize patterns, test possibilities, and carry knowledge from one place into another.</p><p>This is one of the reasons <em>Ocarina of Time</em> remains such an important reference point in discussions of exploration design. Its influence is not limited to individual mechanics. It helped establish a model in which exploration emerges from the relationship between the world, the player’s knowledge, and an expanding set of abilities.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image.png\" alt=\"A review of Ocarina of Time in Game Informer by https://zelda.fandom.com/wiki/Advertisements_for_The_Legend_of_Zelda_Series\" loading=\"lazy\"/></a></div><figcaption><em><strong>A review of Ocarina of Time in Game Informer</strong> — <a href=\"https://zelda.fandom.com/wiki/Advertisements_for_The_Legend_of_Zelda_Series\" target=\"_blank\" rel=\"noreferrer\">source</a></em></figcaption></figure><h2>What Is <em>The Legend of Zelda: Ocarina of Time</em>?</h2><p><em>The Legend of Zelda: Ocarina of Time</em> is a 3D action-adventure game originally released for the Nintendo 64 in 1998. It was the first game in the series to present Hyrule as a three-dimensional world and introduced a new combat system alongside its exploration-focused structure.</p><p>The player controls Link, a young hero who travels across Hyrule in an attempt to prevent Ganondorf from obtaining the Triforce and taking control of the kingdom. During the adventure, Link explores fields, forests, settlements, caves, and dungeons; communicates with characters; solves environmental puzzles; and acquires tools that gradually change how the world can be approached.</p><p>The game is structured around two major periods: Young Link and Adult Link. This division is not only narrative. It transforms the player’s available abilities and changes the meaning of previously visited spaces. A location that appears inaccessible during childhood may become readable later through the Hookshot, Fairy Bow, Ocarina, or another newly acquired tool.</p><p>Progression is therefore produced through two simultaneous processes:</p><ul><li>The world gradually reveals additional routes and relationships.</li><li>The player develops a broader vocabulary for interpreting and manipulating space.</li></ul><p>The result is a form of exploration in which progress depends not only on reaching a destination, but also on learning how the game world communicates.</p><h2>Exploration as a Central Part of Progression</h2><p>A substantial part of progressing through <em>Ocarina of Time</em> consists of understanding space.</p><p>The player must identify possible routes, interpret environmental signals, overcome differences in elevation, reveal hidden structures, manipulate objects, and recognize when a previously inaccessible location can be approached with a newly acquired ability.</p><p>Dungeon progression makes this relationship particularly visible. Each dungeon introduces or emphasizes specific interactions, but those interactions are not always abandoned once the dungeon ends. Stronger mechanics return in later areas, combine with other tools, or acquire new meanings through a different spatial context.</p><p>The player’s movement through Hyrule consequently follows a recurring cycle:</p><blockquote><strong>Observe the environment → identify a spatial relationship → select an appropriate tool → change the environment or Link’s position → gain access to a new possibility</strong> </blockquote><p>This cycle connects puzzle-solving with world exploration. A tool does not merely complete an isolated challenge; it changes what the player is capable of noticing and understanding.</p><p>The study focuses on this aspect because the quality of an exploration system cannot be evaluated only through map size, the number of locations, or the quantity of collectible content. Exploration also depends on the rules through which the player reads the world.</p><p>When those rules are clear and reusable, the player can approach unfamiliar spaces with existing knowledge. When an interaction exists only for a single obstacle, it is less likely to become part of a coherent exploration language.</p><h2>Research Focus</h2><p>This study examines how the game’s functional tools contribute to the design of spatial challenges and world exploration.</p><p>The analysis does not attempt to evaluate every inventory item or every possible use of each tool. Instead, it concentrates on the items that directly alter how the player accesses, interprets, or manipulates space.</p><p>The central question is not simply: <strong>How many times is each tool used?</strong></p><p>A tool may appear frequently while providing no meaningful development. Conversely, a tool may appear only a few times but create a distinctive and clearly communicated interaction.</p><p>The analysis therefore considers three connected characteristics:</p><ul><li>The range of spatial challenges solved by each tool.</li><li>The development of the player’s understanding and mastery.</li><li>The continued relevance of the tool throughout the game.</li></ul><p>Together, these characteristics make it possible to evaluate whether an item becomes part of a persistent exploration system or remains a contextual solution.</p><h2><strong>Main Hypothesis</strong></h2><blockquote><strong>Tools that support a broad range of spatial applications, follow a consistent learning curve, and remain relevant through repeated use and combinations with other mechanics contribute to a stable gameplay language — one of the factors underlying timeless world-exploration design.</strong> </blockquote><p>To examine this hypothesis, several key concepts must first be defined.</p><p>The hypothesis connects three qualities of tool design.</p><p>First, a tool must have a meaningful relationship with space. It should allow the player to access, interpret, or transform an element of the world.</p><p>Second, the player’s understanding of the tool should develop. The interaction may begin with a simple introduction, but later situations should reinforce, expand, or recontextualize its underlying rule.</p><p>Third, the tool should retain some degree of relevance after its introductory sequence. Reuse allows an interaction to become familiar, while new contexts prevent that interaction from becoming mechanically static.</p><p>The study does not claim that frequent tool use automatically produces timeless design. Instead, it investigates whether a relationship exists between functional breadth, mastery development, continued relevance, and the formation of a coherent exploration language.</p><h3><strong>Gameplay Language</strong></h3><p><strong>Gameplay language</strong> is a system of recurring patterns through which players learn how the game world operates and how to approach unfamiliar situations without requiring additional explanation.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image1.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image1.png\" alt=\"A visible mechanical target communicates that the Hookshot can trigger the interaction from a distance.\" loading=\"lazy\"/></a></div><figcaption><em>A visible mechanical target communicates that the Hookshot can trigger the interaction from a distance.</em></figcaption></figure><p>For example:</p><blockquote><strong>Visible target → ranged tool → remote activation</strong> </blockquote><p>After this relationship has been demonstrated, the player can recognize a similar target in another environment and understand that it may respond to the Fairy Slingshot, Fairy Bow, or another ranged interaction.</p><h3><strong>Spatial Challenge</strong></h3><p>A <strong>spatial challenge</strong> is a gameplay situation in which the player must understand the structure of the surrounding environment and use available tools or environmental features to reach a new area, open a path, or interact with objects in the game world.</p><p>Spatial challenges can require the player to:</p><ul><li>Cross a gap or overcome a difference in elevation.</li><li>Open access to a new room, route, or region.</li><li>Activate or transform part of the environment.</li><li>Reveal hidden geometry or information.</li><li>Understand the connection between separate locations.</li><li>Reinterpret a previously visited space after acquiring a new ability.</li></ul><p>A spatial challenge is therefore not limited to a traditional puzzle room. It can appear in a dungeon, an overworld location, a settlement, or during the transition between two areas.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image2.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image2.png\" alt=\"A spatial challenge asks the player to interpret the environment before choosing an interaction.\" loading=\"lazy\"/></a></div><figcaption><em>A spatial challenge asks the player to interpret the environment before choosing an interaction.</em></figcaption></figure><p>Unlike a purely combat-oriented encounter, a spatial challenge requires the player to read the environment, recognize possible interactions, and determine how their existing abilities can alter the navigable space.</p><figure><div class=\"ocarina-image-group paired\"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image3.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image3.png\" alt=\"The visible hen establishes the destination, allowing the player to infer the objective from the environment.\" loading=\"lazy\"/></a><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image4.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image4.png\" alt=\"The visible hen establishes the destination, allowing the player to infer the objective from the environment.\" loading=\"lazy\"/></a></div><figcaption><em>The visible hen establishes the destination, allowing the player to infer the objective from the environment.</em></figcaption></figure><h3><strong>Functional Tools and the Spatial Toolkit</strong></h3><p><strong>Functional tools</strong> are items or abilities that change the ways in which the player can interact with space.</p><p>For the purposes of this study, however, the term <strong>Spatial Toolkit</strong> will be used instead. This term more accurately reflects the specific focus of the research: not the complete functionality of each item, but its role in exploration and spatial problem-solving.</p><p>The <strong>Spatial Toolkit</strong> is a set of gameplay tools that alter the ways in which the player interacts with space. These tools allow the player to explore the world, overcome obstacles, access previously unreachable areas, and solve spatial challenges.</p><p>The Spatial Toolkit enables the player to:</p><ul><li>Open new paths;</li><li>Change or expand movement possibilities;</li><li>Interact with environmental elements;</li><li>Solve spatial challenges;</li><li>Gain access to new areas of exploration.</li></ul><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image5.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image5.png\" alt=\"Architecture and elevation cues support spatial orientation and route selection.\" loading=\"lazy\"/></a></div><figcaption><em>Architecture and elevation cues support spatial orientation and route selection.</em></figcaption></figure><h3><strong>Research Scope</strong></h3><p>To keep the analysis focused, the study examines the selected tools only in relation to spatial interaction and world exploration.</p><h4>Scope</h4><ul><li>The analysis is limited to <strong>spatial challenges</strong> and <strong>world exploration</strong>.</li><li>Only tools that change the player’s ways of interacting with space are considered part of the <strong>Spatial Toolkit</strong>.</li><li>Combat scenarios are included only when they function as part of a spatial challenge or directly influence access to an area.</li></ul><h4>Limitations</h4><ul><li>Economic systems, collectible systems, character-stat progression, and resource management are not included in the analysis.</li><li>The narrative significance of an item is not evaluated unless it directly affects world exploration.</li><li>The study does not attempt to establish a causal relationship between frequency of use and timeless design. Instead, it examines whether a meaningful relationship exists between the continued relevance of a tool and its contribution to the game’s exploration design.</li></ul><h3>Selected Spatial Toolkit</h3><p>Applying these criteria produces a relatively small group of tools suitable for further analysis. These items form the <strong>Spatial Toolkit</strong> examined throughout the study.</p><figure class=\"ocarina-chart\"><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%287%29.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%287%29.png\" alt=\"The selected Spatial Toolkit used throughout the analysis.\" loading=\"lazy\"/></a></div><figcaption><em>The selected Spatial Toolkit used throughout the analysis.</em></figcaption></figure><p>All shield variants are treated as a single tool category because their spatial functions are sufficiently similar for the purposes of this research.</p><h2><strong>Research Questions</strong></h2><p>To evaluate the proposed hypothesis, the selected Spatial Toolkit must be examined through a consistent analytical framework. This requires translating the central hypothesis into a set of focused research questions.</p><p>Research questions divide a broad hypothesis into smaller and measurable areas of analysis. Each question isolates a particular characteristic of the Spatial Toolkit, allowing the study to compare tools systematically rather than relying on general impressions of their usefulness.</p><h2><strong>RQ1. What Types of Spatial Challenges Are Solved by Each Tool?</strong></h2><p>The first research question examines the functional range of each tool. For this analysis, spatial challenges are divided into five categories:</p><ul><li><strong>Traversal —</strong>  challenges that require the player to physically move through space by overcoming barriers, gaps, elevation differences, or terrain restrictions.</li><li><strong>Unlock</strong> — challenges in which a tool provides access to a new area, route, or progression path.</li><li><strong>Environmental Interaction</strong> — challenges involving the activation, manipulation, or transformation of elements within the game world.</li><li><strong>Observation</strong> — challenges that require the player to gather spatial information, reveal hidden elements, or reinterpret the surrounding environment.</li><li><strong>Navigation</strong> — challenges involving spatial orientation, route discovery, and understanding the connections between different locations.</li></ul><figure class=\"ocarina-chart\"><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%281%29.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%281%29.png\" alt=\"Spatial challenge coverage across the selected tools.\" loading=\"lazy\"/></a></div><figcaption><em>Spatial challenge coverage across the selected tools.</em></figcaption></figure><h3>RQ1 Findings</h3><p>The results reveal a significant difference between tools that solve a single predefined type of challenge and tools that establish reusable systems of spatial interaction.</p><p>The <strong>Ocarina</strong> has the broadest functional range. It contributes to traversal, unlocking, environmental interaction, and navigation. Rather than performing one isolated action, it functions as an interface between the player and multiple systems of the world. Songs can alter environmental states, open routes, support navigation, and eventually enable rapid travel between major locations.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image6.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image6.png\" alt=\"The Ocarina links a learned song to a repeatable environmental rule.\" loading=\"lazy\"/></a></div><figcaption><em>The Ocarina links a learned song to a repeatable environmental rule.</em></figcaption></figure><p>The <strong>Hookshot</strong> and <strong>Deku Stick</strong> each cover two categories. The <strong>Hookshot</strong> combines traversal with environmental interaction: it can pull Link across space while also activating or retrieving elements in the environment. The Deku Stick combines unlocking with environmental interaction, primarily through fire-related challenges.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image7.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image7.png\" alt=\"The Hookshot converts a visible anchor point into a traversal route.\" loading=\"lazy\"/></a></div><figcaption><em>The Hookshot converts a visible anchor point into a traversal route.</em></figcaption></figure><p>Most of the remaining tools occupy only one category. This does not automatically make them unsuccessful, but it makes their long-term relevance more dependent on how frequently their specific interaction is reused and recontextualized.</p><p>The distribution also shows that some spatial functions are concentrated in individual tools. The <strong>Lens of Truth</strong> is the only tool primarily associated with observation, while the <strong>Ocarina</strong> is the only tool directly associated with navigation. Consequently, these mechanics have fewer opportunities to form relationships with equivalent tools.</p><p>Overall, functional breadth appears to be an important — but not sufficient condition for long-term relevance. A tool may solve several types of spatial challenges, but it must also be introduced clearly, developed over time, and reused in changing contexts.</p><h2><strong>RQ2. How Does the Mastery of Each Tool Evolve Throughout the Game?</strong></h2><p>The second research question examines how the player’s understanding of each tool develops throughout the game.</p><h3><strong>Mastery Curve</strong></h3><p>A <strong>Mastery Curve</strong> describes the progression of the player’s understanding and use of a tool, beginning with its initial introduction and continuing through increasingly advanced applications, new contexts, and eventually fluent use.</p><p>Within this study, the Mastery Curve is divided into six stages:</p><blockquote><strong>Intro → Tutorial Usage → Application → Expansion → Recontextualization → Mastery</strong>  - <strong>Intro</strong> — the tool is presented to the player for the first time. - <strong>Tutorial Usage</strong> — the game provides a controlled situation that demonstrates the tool’s basic function. - <strong>Application</strong> — the tool is used repeatedly in ordinary gameplay and spatial challenges. - <strong>Expansion</strong> — the tool’s functionality is expanded through new abilities, variations, or additional forms of use. - <strong>Recontextualization</strong> — a familiar tool is required in a new situation or is used to solve a different type of problem. - <strong>Mastery</strong> — the player understands the interaction well enough to use the tool fluently, without requiring additional instruction.</blockquote><p>Tool combinations were initially considered as a separate stage. However, they are not applied consistently to every item. Combinations are therefore treated as an optional method of expansion or recontextualization rather than as a mandatory stage of the Mastery Curve.</p><figure class=\"ocarina-chart ocarina-chart-wide\"><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%285%29.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%285%29.png\" alt=\"The six stages used to evaluate how player understanding develops over time.\" loading=\"lazy\"/></a></div><figcaption><em>The six stages used to evaluate how player understanding develops over time.</em></figcaption></figure><p>The curve is not intended to suggest that every tool must receive an upgrade or become mechanically more complex. Instead, it evaluates whether the game develops the player’s relationship with a tool after its initial introduction. A tool can progress through the curve by appearing in new environments, supporting more difficult challenges, or interacting with systems that were introduced later.</p><figure class=\"ocarina-chart\"><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%282%29.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%282%29.png\" alt=\"Mastery Curve coverage across the selected Spatial Toolkit.\" loading=\"lazy\"/></a></div><figcaption><em>Mastery Curve coverage across the selected Spatial Toolkit.</em></figcaption></figure><h3>RQ2 Findings</h3><p>The strongest mastery progression belongs to the <strong>Ocarina</strong>, <strong>Fairy Bow</strong>, <strong>Hookshot</strong>, and <strong>Fairy Slingshot</strong>.</p><p>The <strong>Ocarina</strong> demonstrates the most extensive development. Its functionality expands several times as the player learns new songs. Although the input method remains consistent, the meaning of the interaction changes: the same instrument can communicate with characters, alter environmental conditions, open routes, manipulate time, and support fast travel. This allows the Ocarina to grow without requiring the player to relearn its basic controls.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image8.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image8.png\" alt=\"The same Ocarina input is recontextualized through a different song and environmental result.\" loading=\"lazy\"/></a></div><figcaption><em>The same Ocarina input is recontextualized through a different song and environmental result.</em></figcaption></figure><p>The <strong>Fairy Bow</strong> follows one of the most complete curves. It is introduced through a controlled learning situation, receives repeated applications, gains additional functionality, appears in new contexts, and remains relevant during later challenges.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image9.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image9.png\" alt=\"Elemental arrows expand the Bow without changing its established aiming language.\" loading=\"lazy\"/></a></div><figcaption><em>Elemental arrows expand the Bow without changing its established aiming language.</em></figcaption></figure><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image10.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image10.png\" alt=\"The inventory communicates the Bow’s expanded functionality through selectable arrow variants.\" loading=\"lazy\"/></a></div><figcaption><em>The inventory communicates the Bow’s expanded functionality through selectable arrow variants.</em></figcaption></figure><p>The <strong>Hookshot</strong> also has a strong progression. Its basic interaction is taught clearly and then reused for traversal and environmental manipulation. Its later development into the Longshot expands its range without changing the fundamental rule already understood by the player.</p><p>The <strong>Fairy Slingshot</strong> establishes a clear early-game interaction language. It teaches the player to identify distant targets and understand that ranged tools can affect otherwise inaccessible objects. This knowledge remains useful even when the Slingshot itself becomes less relevant, because the interaction pattern is later inherited by the Fairy Bow.</p><p>The <strong>Bomb</strong> has less visible mechanical expansion, but its basic function is applied frequently enough to reach mastery. Bombable structures become a recognizable part of the game’s environmental language, allowing the player to identify potential passages and interactions without repeated explanation.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image11.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image11.png\" alt=\"Repeated explosive interactions reinforce Bombs as a readable environmental solution.\" loading=\"lazy\"/></a></div><figcaption><em>Repeated explosive interactions reinforce Bombs as a readable environmental solution.</em></figcaption></figure><p>By comparison, the <strong>Bombchu</strong>, <strong>Megaton Hammer</strong>, and <strong>Magic Bean</strong> have incomplete mastery curves. Their functions are understandable, but the game provides too few opportunities for meaningful repetition, expansion, or recontextualization. As a result, they behave more like local solutions than elements of a continuously developing system.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image12.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image12.png\" alt=\"The failed interaction illustrates how narrowly the game communicates valid uses of the Megaton Hammer.\" loading=\"lazy\"/></a></div><figcaption><em>The failed interaction illustrates how narrowly the game communicates valid uses of the Megaton Hammer.</em></figcaption></figure><h2><strong>RQ3. Which Tools Become Long-Term Exploration Systems, and Which Remain Contextual Mechanics?</strong></h2><p>The third research question combines the results of the <strong>spatial coverage</strong> and <strong>Mastery Curve</strong> analyses. The purpose is to determine which tools become persistent exploration systems and which remain useful only in specific situations.</p><p>A long-term exploration system is not defined only by frequency of use. It must remain readable, relevant, and capable of supporting new challenges after its initial introduction. In contrast, a contextual mechanic may function correctly but have a narrow application, a short lifecycle, or limited opportunities for development.</p><h3>Long-Term Exploration Systems</h3><p>The strongest tools identified by the analysis are:</p><ul><li><strong>Fairy Slingshot</strong></li><li><strong>Bomb</strong></li><li><strong>Ocarina</strong></li><li><strong>Fairy Bow</strong></li><li><strong>Hookshot</strong></li></ul><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image13.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image13.png\" alt=\"Quick-access assignment reflects the Bomb’s continued relevance across different parts of the game.\" loading=\"lazy\"/></a></div><figcaption><em>Quick-access assignment reflects the Bomb’s continued relevance across different parts of the game.</em></figcaption></figure><p>These tools establish interaction rules that remain meaningful beyond the moment of acquisition.</p><p>The <strong>Slingshot</strong> introduces the language of ranged spatial interaction. <strong>Bombs</strong> establish a persistent relationship between suspicious environmental structures and destructibility. The <strong>Ocarina</strong> connects multiple world systems through a consistent interface. The <strong>Fairy Bow</strong> expands the established ranged-tool language, while the <strong>Hookshot</strong> creates a reusable relationship between visible anchor points, traversal, and environmental interaction.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image14.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image14.png\" alt=\"A consistent interface supports several distinct world interactions.\" loading=\"lazy\"/></a></div><figcaption><em>A consistent interface supports several distinct world interactions.</em></figcaption></figure><p>These tools are not equally broad, but each contributes to an interaction pattern that remains understandable and reusable.</p><h3>Effective but Limited Tools</h3><p>A second group contains tools that function successfully but have structural limitations:</p><ul><li><strong>Boomerang</strong></li><li><strong>Deku Shield and other shields</strong></li><li><strong>Lens of Truth</strong></li></ul><p>The <strong>Boomerang</strong> is effective during the later part of Young Link’s progression, but its lifecycle is relatively short. Several of its spatial functions are later absorbed by the Hookshot, which gives the Boomerang limited relevance during the adult portion of the game.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image15.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image15.png\" alt=\"The Boomerang supports remote retrieval during the Young Link phase.\" loading=\"lazy\"/></a></div><figcaption><em>The Boomerang supports remote retrieval during the Young Link phase.</em></figcaption></figure><p>The <strong>Deku Shield</strong>, as well as the other shield variants, is mechanically successful but primarily belongs to the combat system. Its spatial applications are limited and often optional. It therefore contributes less directly to the Spatial Toolkit examined in this study.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image16.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image16.png\" alt=\"One of the shield’s few non-combat roles is acting as a progression requirement; nearby guidance also suggests a limited alternative to Deku Sticks.\" loading=\"lazy\"/></a></div><figcaption><em>One of the shield’s few non-combat roles is acting as a progression requirement; nearby guidance also suggests a limited alternative to Deku Sticks.</em></figcaption></figure><p>The <strong>Lens of Truth</strong> introduces a strong observation mechanic by revealing hidden geometry and false environmental information. Its main limitation is not the quality of the mechanic but the timing of its introduction. Because it becomes central relatively late in the game, it has fewer opportunities for expansion and recontextualization.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image17.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image17.png\" alt=\"The Lens transforms hidden geometry into readable traversal information.\" loading=\"lazy\"/></a></div><figcaption><em>The Lens transforms hidden geometry into readable traversal information.</em></figcaption></figure><p>These tools do not necessarily require major redesign. Their limitations are largely caused by scope, timing, or overlap with other mechanics rather than by unclear functionality.</p><h3>Contextual or Underdeveloped Tools</h3><p>The lowest-performing group consists of:</p><ul><li><strong>Deku Stick</strong></li><li><strong>Bombchu</strong></li><li><strong>Megaton Hammer</strong></li><li><strong>Magic Bean</strong></li></ul><p>The <strong>Deku Stick</strong> has several useful early applications, particularly in fire-related environmental challenges, but it does not develop into a lasting exploration system.</p><p>The <strong>Bombchu</strong> demonstrates its basic function in a controlled context, yet it receives very little meaningful application afterward. It overlaps with Bombs without inheriting their broad environmental language.</p><p>The <strong>Megaton Hammer</strong> is readable and effective, but it is tied to a narrow set of explicitly marked interactions. This makes it a specialized key rather than a flexible spatial tool.</p><p>The <strong>Magic Bean</strong> provides a distinctive form of traversal, but its use depends on predetermined planting locations and a delayed payoff. Because these locations are limited, the mechanic remains optional and highly contextual.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image18.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image18.png\" alt=\"The Magic Bean connects a past action to a future traversal opportunity.\" loading=\"lazy\"/></a></div><figcaption><em>The Magic Bean connects a past action to a future traversal opportunity.</em></figcaption></figure><p>The results suggest that the strongest tools are not simply the most powerful. They are the tools whose interaction rules remain reusable across different locations and phases of the game.</p><h2>Spatial Toolkit Evolution</h2><p>Timeless exploration mechanics rarely exist in isolation. Their durability emerges from relationships between tools, environmental rules, progression systems, and the player’s accumulated knowledge.</p><p>A tool becomes part of the game’s lasting language when its meaning extends beyond a single obstacle. The player does not merely remember that one specific wall can be destroyed. They learn that visually suspicious structures may react to explosive force. They do not remember only one isolated target; they learn that targets can be activated from a distance through an appropriate ranged tool.</p><p>The objective of the following analysis is therefore to understand how <em>Ocarina of Time</em> gradually expands the player’s possibilities and develops their understanding of the world through the sequential introduction and reuse of tools.</p><h2>Evolution Across the Main Timeline</h2><p>The Spatial Toolkit develops differently across the two major phases of the game: <strong>Young Link</strong> and <strong>Adult Link</strong>.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image19.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image19.png\" alt=\"The two character phases establish different scales and methods of spatial interaction.\" loading=\"lazy\"/></a></div><figcaption><em>The two character phases establish different scales and methods of spatial interaction.</em></figcaption></figure><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image20.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image20.png\" alt=\"The two character phases establish different scales and methods of spatial interaction.\" loading=\"lazy\"/></a></div><figcaption><em>The two character phases establish different scales and methods of spatial interaction.</em></figcaption></figure><p>During the <strong>Young Link</strong> phase, the game establishes the fundamental vocabulary of spatial interaction. The player learns to activate distant targets, carry fire between locations, destroy environmental barriers, retrieve inaccessible objects, and use music as an interface with the world.</p><p>The transition to <strong>Adult Link</strong> changes more than the available character model. It changes the scale and structure of spatial problems. Previously familiar environments must be interpreted again through a new set of abilities. The <strong>Hookshot</strong> introduces more direct vertical traversal, the <strong>Fairy Bow</strong> extends the established ranged-interaction language, and later tools add more specialized environmental functions.</p><figure class=\"ocarina-chart ocarina-chart-wide ocarina-chart-largest\"><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%286%29.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%286%29.png\" alt=\"Returning to familiar locations with new tools changes how the player reads the same spaces.\" loading=\"lazy\"/></a></div><figcaption><em>Returning to familiar locations with new tools changes how the player reads the same spaces.</em></figcaption></figure><p>This division supports recontextualization. The player returns to a known world, but the meaning of its spaces has changed. Locations that were previously inaccessible, decorative, or incomplete become readable through the expanded Spatial Toolkit.</p><h2>Chapter Distribution Analysis</h2><p>To examine how consistently the Spatial Toolkit is used throughout the game, each tool was mapped across fourteen progression chapters. The chapter boundaries are based on dungeon progression and major gameplay milestones rather than on official chapter titles.</p><p>Within each chapter, tools are divided into three roles:</p><figure class=\"ocarina-chart\"><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%284%29.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%284%29.png\" alt=\"Main, secondary, and optional tool use across the fourteen progression chapters.\" loading=\"lazy\"/></a></div><figcaption><em>Main, secondary, and optional tool use across the fourteen progression chapters.</em></figcaption></figure><ul><li><strong>Main</strong> — required for the chapter’s central spatial challenges or primary progression.</li><li><strong>Secondary</strong> — reused as a supporting mechanic alongside the chapter’s main tool.</li><li><strong>Optional</strong> — available for additional exploration but not required to complete the main progression path.</li></ul><p>Chapters 1–5 establish the core interaction vocabulary through the Slingshot, Deku Stick, Ocarina, Bomb, and Boomerang. Chapter 6 separates the Young Link and Adult Link phases, while Chapters 7–14 shift emphasis toward the persistent reuse of the Hookshot, Fairy Bow, Ocarina, and Bombs. Chapter 9 temporarily centres on the Bottle, which provides pacing variety but remains outside the defined Spatial Toolkit. The distribution shows that the most successful tools continue to move between main and supporting roles instead of disappearing after introduction.</p><figure class=\"ocarina-chart\"><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%283%29.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/chart%20%283%29.png\" alt=\"Weighted Spatial Toolkit activity across the fourteen progression chapters. Scores reflect each tool’s structural role: Main = 3, Secondary = 2, and Optional = 1.\" loading=\"lazy\"/></a></div><figcaption><em>Weighted Spatial Toolkit activity across the fourteen progression chapters. Scores reflect each tool’s structural role: Main = 3, Secondary = 2, and Optional = 1.</em></figcaption></figure><p>Weighted Toolkit Activity by Chapter converts each tool role into a structural score: Main = 3, Secondary = 2, and Optional = 1. Activity peaks in Chapter 8 (12 points), where five tools overlap, and rises again in Chapter 14 (10 points), while Chapter 12 forms a smaller peak (8 points). Chapters 6 and 9 score zero within the selected Spatial Toolkit: Chapter 6 functions as a transition, while Chapter 9 centres on the Bottle, which remains outside the research scope. The pattern shows that the densest chapters combine established tools with newer mechanics, increasing both interaction density and recontextualization. This score represents each tool’s design prominence rather than its exact number of uses.</p><h3>Patterns Revealed by the Timeline</h3><p>The timeline separates persistent systems from contextual mechanics. The Ocarina and Bombs remain useful across both Link phases, while the Hookshot and Fairy Bow dominate the adult chapters. These tools also shift between main and supporting roles, showing reuse and recontextualization rather than one-off application.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image21.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image21.png\" alt=\"Repeated target language allows established ranged interactions to return in new contexts.\" loading=\"lazy\"/></a></div><figcaption><em>Repeated target language allows established ranged interactions to return in new contexts.</em></figcaption></figure><p>The chapter distribution produces three usage groups:</p><ul><li><strong>Persistent systems:</strong> Ocarina, Bomb, Fairy Bow, and Hookshot.</li><li><strong>Contextual but integrated tools:</strong> Fairy Slingshot, Boomerang, Lens of Truth, Megaton Hammer, Deku Stick, Deku Shield, and Magic Bean.</li><li><strong>Absent from the recorded chapter structure:</strong> Bombchu.</li></ul><h3>The Missing Tool</h3><p>The <strong>Bombchu</strong> is the only selected tool absent from all fourteen recorded chapters. Its ability to travel across floors and walls is distinctive, but the main progression rarely requires it. As a result, the player can understand the mechanic without incorporating it into the game’s broader exploration language.</p><figure><div class=\"ocarina-image-group \"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image22.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image22.png\" alt=\"Bombchu has a distinctive movement rule but no sustained role in the recorded chapter structure.\" loading=\"lazy\"/></a></div><figcaption><em>Bombchu has a distinctive movement rule but no sustained role in the recorded chapter structure.</em></figcaption></figure><h3>Overall Findings</h3><p>The timeline supports the central hypothesis: the most sustainable tools return across chapters, shift between main and supporting roles, and apply familiar rules in new contexts. Low frequency is not automatically a weakness, but tools with reusable mechanics become underdeveloped when the game provides no meaningful repetition or expansion.</p><p>The <strong>Deku Stick</strong>, <strong>Bombchu</strong>, <strong>Megaton Hammer</strong>, and <strong>Magic Bean</strong> show the clearest unrealized potential. Each has a readable core idea, but none is integrated as consistently as the Ocarina, Bomb, Fairy Bow, or Hookshot.</p><h2><strong>Design Opportunities</strong></h2><p>The redesign analysis focuses on four tools with clear spatial identities but incomplete lifecycles:</p><ul><li><strong>Deku Stick</strong></li><li><strong>Bombchu</strong></li><li><strong>Megaton Hammer</strong></li><li><strong>Magic Bean</strong></li></ul><h3>Limitations of Analysis</h3><p>Low frequency does not automatically indicate weak design. The <strong>Boomerang</strong>, <strong>Lens of Truth</strong>, and <strong>Deku Shield</strong> remain effective within their intended scope; their limitations come from character phase, late introduction, or a primarily combat-oriented function. The four candidates below were selected because their mechanics could support broader spatial systems but receive little development after introduction.</p><h2>Redesign Candidates</h2><div class=\"dungeon-table-scroll\"><table><thead><tr><th>Tool</th><th>Current Spatial Role</th><th>Identified Problem</th><th>Growth Direction</th></tr></thead><tbody><tr><td>Deku Stick</td><td>Unlock; Environmental Interaction</td><td>Quickly replaced by stronger fire-based tools and loses relevance</td><td>Expand its role as a temporary environmental manipulation tool</td></tr><tr><td>Bombchu</td><td>Unlock</td><td>Ordinary Bombs are more accessible and convenient in most situations</td><td>Create challenges based on remote movement across surfaces</td></tr><tr><td>Megaton Hammer</td><td>Unlock</td><td>Functions mainly as a late-game key for specific obstacles</td><td>Develop it into a force- and physics-based interaction system</td></tr><tr><td>Magic Bean</td><td>Traversal</td><td>Optional, expensive, and limited to one repeated interaction</td><td>Expand it into a time-based environmental transformation system</td></tr></tbody></table></div><h2>Improvement Proposals</h2><h3>Deku Stick: Temporary Environmental Manipulation</h3><p>The Deku Stick is one of the first tools assigned to a C-button. It introduces the player to the idea that an inventory item can directly interact with the environment. Its ability to carry fire temporarily creates a simple but effective relationship:</p><blockquote><strong>Fire source → burning stick → environmental target</strong> </blockquote><p>This interaction contributes to the early gameplay language of <em>Ocarina of Time</em>. However, the Deku Stick quickly becomes less relevant once the player gains access to more reliable fire-based abilities, particularly Din’s Fire and Fire Arrows. Adult Link receives almost no reason to return to it.</p><p>The tool could retain its early-game identity while gaining several additional spatial applications.</p><h3>Possible Applications</h3><ul><li>Use the stick as fuel to sustain campfires, torches, or temporary mechanisms.</li><li>Insert it into simple devices as a temporary lever or handle.</li><li>Push it through grates, holes, or narrow wall openings to activate unreachable switches.</li><li>Use it to knock objects from ceilings, walls, or tree branches.</li><li>Break bushes or resource nodes that cannot be reached directly.</li><li>Exchange bundles of sticks with Business Scrubs or other characters for access, information, or environmental assistance.</li><li>Place sticks across small gaps as disposable supports or temporary platforms.</li></ul><p>The Deku Stick could also function as an early, limited predecessor to the Hookshot or Boomerang. It would not pull Link across large distances, but it could teach the basic principle of affecting objects that are physically separated from the player.</p><p>This would allow the Deku Stick to support a longer mastery curve:</p><blockquote><strong>Fire carrier → temporary environmental tool → remote interaction device → reusable spatial principle</strong> </blockquote><p>Its fragility would remain an important limitation. Because the item is disposable, the player would still need to think carefully about when and where to use it.</p><h3>Bombchu: Remote Surface Navigation</h3><p>The Bombchu has a distinctive visual and mechanical identity. Unlike an ordinary Bomb, it moves independently and can travel along floors and walls before exploding. This creates the foundation for a tool based on trajectory prediction and remote spatial interaction.</p><p>In practice, however, the Bombchu is often optional, less accessible, and less convenient than a regular Bomb. Many situations that appear suitable for it can be solved more easily with the standard explosive tool. As a result, its unique movement rarely becomes an essential part of the game’s exploration language.</p><p>The Bombchu should not compete with the Bomb through explosive power. Its value should come from reaching locations that ordinary Bombs cannot.</p><h3>Possible Applications</h3><ul><li>Reach targets located on ceilings or high walls.</li><li>Travel behind vines, bars, fences, or other obstacles.</li><li>Follow curved surfaces to reach hidden switches.</li><li>Enter narrow recesses that Link cannot access.</li><li>Activate several timed targets along a predefined route.</li><li>Cross dangerous ground that prevents Link from approaching directly.</li><li>Move along walls to reach the opposite side of a blocked room.</li><li>Trigger mechanisms from a distance while Link remains in another part of the puzzle space.</li></ul><p>The Bombchu could also interact with enemies without necessarily destroying them. Its movement and sound could attract attention, allowing the player to redirect an enemy away from a guarded route.</p><p><strong>For example, in a T-shaped corridor, Link could release a Bombchu down one path. The moving object would produce a sound, attract a guard, and temporarily open the alternative route. A non-explosive or low-damage mode could support this function without turning every stealth interaction into a combat solution.</strong></p><p>These changes would establish a more specific gameplay language:</p><blockquote><strong>Bomb destroys nearby obstacles. Bombchu reaches remote or inaccessible targets.</strong> </blockquote><p>The distinction would give both tools a sustainable role. The Bomb would remain immediate and practical, while the Bombchu would become a tool for trajectory planning, indirect interaction, and spatial prediction.</p><h3>Megaton Hammer: Force and Environmental Physics</h3><p>The Megaton Hammer is introduced late in the game and initially appears to be a powerful new way to interact with the environment. It can destroy specific obstacles, activate heavy switches, and communicate physical impact through animation and sound.</p><p>Despite this strong presentation, its spatial role remains narrow. Most of its interactions are binary: the player identifies a hammer-specific object and strikes it. After its introductory chapter, the Hammer is used only occasionally and rarely develops beyond this key-like function.</p><p>The Hammer could become a broader system for applying force to the environment.</p><h3>Possible Applications</h3><ul><li>Break weak walls or damaged structures.</li><li>Destroy obstacles in narrow spaces where a Bomb would also damage Link.</li><li>Activate mechanisms in water or other environments where an explosive fuse would be unreliable.</li><li>Create shockwaves that knock suspended objects from ceilings.</li><li>Transfer force through connected metal platforms or mechanisms.</li><li>Move heavy slabs between predefined positions.</li><li>Stop rotating or sliding structures by striking them at the correct moment.</li><li>Compress roots, spikes, or temporary barriers into the ground.</li><li>Change the direction of environmental traps.</li><li>Produce vibrations that reveal unstable floors or hidden cavities.</li></ul><p>This version of the Hammer would still feel heavy and deliberate. It would not replace the Bomb because the two tools would communicate different forms of environmental interaction:</p><p><strong>Bomb applies explosive force from a distance. Hammer applies controlled physical force at close range.</strong></p><p><strong>This distinction would also create opportunities for combination puzzles. A Hammer strike could reposition a structure, after which a Bomb, Hookshot, or Fairy Bow would complete the sequence.</strong></p><p>By introducing momentum, vibration, and force transfer, the Megaton Hammer could progress from a dungeon-specific key into a reusable spatial system.</p><h3>Magic Bean: Time-Based Environmental Transformation</h3><p>The Magic Bean is conceptually one of the most interesting tools in <em>Ocarina of Time</em>. Young Link plants a Bean, and Adult Link later returns to discover that it has grown into a moving platform. This connects exploration directly to the game’s central time-travel mechanic.</p><p>However, its actual use is limited. Beans are optional, relatively expensive, and provide little immediate feedback when they are first discovered. A new player cannot easily predict their future significance. Most Bean interactions also lead to the same type of result: planting in the past creates a transportation platform in the future.</p><p>The mechanic could become more expressive if different locations produced different forms of growth.</p><h3>Possible Applications</h3><ul><li>Grow a flower that lifts Link vertically.</li><li>Create a natural bridge across a gap.</li><li>Produce roots that stabilize a collapsing structure.</li><li>Form a temporary dam that redirects water.</li><li>Grow climbable vines across a wall.</li><li>Create a disposable leaf or lily-pad platform on water.</li><li>Develop into a support that becomes part of a larger mechanical structure.</li><li>Produce a resource node that changes between the two time periods.</li></ul><p>Adult Link could also interact with previously planted Beans instead of only using the final platform. For example, Adult Link could water an established plant to extend its vines, change its direction, or temporarily create a new branch.</p><p>The first Bean should be introduced through a clearer tutorial. An NPC could demonstrate that planting something in the past changes the future environment. The initial price could also be reduced so that experimentation does not feel like a financial risk.</p><p>This would create a more legible interaction model:</p><p><strong>Plant in the past —  observe growth in the future — modify or use the transformed environment</strong></p><p>The Magic Bean would then become more than an optional transport device. It would become a system for understanding how actions persist across time.</p><h2>Effects on the Mastery Curve</h2><p>The proposed changes are intended to extend each tool’s lifecycle without removing its original identity.</p><div class=\"dungeon-table-scroll\"><table><thead><tr><th>Tool</th><th>Original Core Interaction</th><th>Proposed Development</th><th>Added Mastery Stages</th></tr></thead><tbody><tr><td>Deku Stick</td><td>Carries fire temporarily</td><td>Environmental manipulation and limited remote interaction</td><td>Application; Recontextualization</td></tr><tr><td>Bombchu</td><td>Moves across surfaces and explodes</td><td>Trajectory puzzles, inaccessible targets, and distraction</td><td>Application; Expansion; Recontextualization</td></tr><tr><td>Megaton Hammer</td><td>Breaks specific obstacles</td><td>Force transfer, vibration, and environmental physics</td><td>Application; Expansion; Mastery</td></tr><tr><td>Magic Bean</td><td>Creates a future traversal platform</td><td>Variable growth and time-based world transformation</td><td>Expansion; Recontextualization; Mastery</td></tr></tbody></table></div><p>The goal is not additional repetition by itself. Each new use should reveal another property of the tool or place an established rule in a new context. A sustainable tool therefore needs three qualities:</p><ul><li>Its core rule is easy to understand.</li><li>Its applications become progressively more complex.</li><li>Previously learned interactions remain useful in later environments.</li></ul><h2>Final Output</h2><h3>High-Potential Tools</h3><p>The analysis identifies five tools that already function as strong, long-term exploration systems:</p><ul><li><strong>Fairy Slingshot</strong></li><li><strong>Bomb</strong></li><li><strong>Ocarina</strong></li><li><strong>Fairy Bow</strong></li><li><strong>Hookshot</strong></li></ul><p>These tools establish clear rules and remain relevant across multiple chapters. The Ocarina expands one interface into travel, environmental control, time manipulation, and communication. The Fairy Bow and Hookshot reapply familiar targeting rules under new spatial conditions, while Bombs and the Slingshot reinforce narrower but consistently readable interactions.</p><h3>Low-Impact Tools</h3><p>Four tools were identified as having the greatest unrealized potential:</p><ul><li><strong>Deku Stick</strong></li><li><strong>Bombchu</strong></li><li><strong>Megaton Hammer</strong></li><li><strong>Magic Bean</strong></li></ul><p>Their shared limitations are:</p><ul><li>A short or fragmented lifecycle.</li><li>Little mechanical development after introduction.</li><li>A narrow range of spatial challenge types.</li><li>Limited contribution to the broader gameplay language.</li><li>Replacement by a more convenient tool.</li><li>Weak communication of future value.</li></ul><p>The proposed redesigns address these problems by giving each tool a clearer systemic identity.</p><div class=\"dungeon-table-scroll\"><table><thead><tr><th>Tool</th><th>Sustainable Identity</th></tr></thead><tbody><tr><td>Deku Stick</td><td>Temporary and disposable environmental manipulation</td></tr><tr><td>Bombchu</td><td>Remote navigation across surfaces</td></tr><tr><td>Megaton Hammer</td><td>Controlled force and physical transformation</td></tr><tr><td>Magic Bean</td><td>Persistent environmental change across time</td></tr></tbody></table></div><p>These identities would allow the tools to complement the existing Spatial Toolkit instead of duplicating the functions of stronger items.</p><h2>Conclusion</h2><p><em>Ocarina of Time</em> builds exploration through reusable relationships between tools and space. The analysis supports the hypothesis: tools with clear rules, coherent mastery curves, and repeated use across changing contexts contribute most strongly to a lasting gameplay language.</p><figure><div class=\"ocarina-image-group\"><a class=\"ocarina-image-frame\" href=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image23.png\" target=\"_blank\" rel=\"noreferrer\"><img src=\"https://raw.githubusercontent.com/valenandia/valen.github.io/main/research_ocarina/image23.png\" alt=\"Ocarina of Time exploration screenshot\" loading=\"lazy\"/></a></div></figure><p>The Ocarina, Bomb, Fairy Bow, and Hookshot achieve this continuity. The Deku Stick, Bombchu, Megaton Hammer, and Magic Bean have readable identities but need more varied applications to become equally sustainable exploration systems.</p>"}}/>}
function ProjectPage({item,base}){if(item.id==='behavioral-economics')return <VirtualEconomiesResearch item={item}/>;if(item.id==='deconstruct-1')return <article className="case-page"><a className="back-link" href="#/explorations/research"><Icon name="back" size={16}/> Research &amp; Creative Work</a><CaseHeading title={item.modalTitle}/><OcarinaArticle/></article>;if(base==='projects'&&item.id==='project-3')return <TamrielProject/>;if(base==='projects'&&item.id==='project-1')return <StoreSimulatorProject item={item}/>;if(base==='projects'&&item.id==='project-2')return <NyphsProject/>;return <article className="project-detail-page"><a className="back-link" href={`#/${base}`}><Icon name="back" size={16}/>{base==='projects'?'Projects':'Research & Creative Work'}</a><PageTitle eyebrow={item.tag} title={item.modalTitle}>{item.status}</PageTitle><p className="project-company-label">{item.tag}</p>{item.body?<div className="pending-content">{item.body}</div>:<><div className="project-hero castle-frame"><CastleOrnaments/><img src={item.projectImage||item.image} alt={item.modalTitle}/></div><p className="project-description">{item.description}</p><div className="project-actions">{[{label:item.action,href:item.href},{label:item.secondaryAction,href:item.secondaryHref},...(item.extraActions||[])].filter(a=>a.href&&a.href!=='#').map(a=><a className="text-link" key={a.label} href={a.href} target="_blank" rel="noreferrer">{a.label} <Icon name="external" size={14}/></a>)}</div>{item.meta&&<dl className="project-meta">{item.meta.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}{item.contributions&&<section className="contributions"><h2>My contributions</h2><ul>{item.contributions.map(c=><li key={c}>{c}</li>)}</ul></section>}{item.awardImage&&<div className="project-award castle-frame"><CastleOrnaments/><img src={item.awardImage} alt={item.awardLabel}/></div>}</>}</article>}
function Article({title,text,image,href}){return <article className="article-card editorial-article"><div className="article-media"><div className="article-image castle-frame"><CastleOrnaments/><img src={image} alt={title} loading="lazy"/></div><div className="article-link-buttons">{href?<a className="cv-button article-read-button" href={href} target="_blank" rel="noopener noreferrer">Read article <Icon name="external" size={14}/></a>:<button type="button" className="cv-button article-read-button" disabled title="Link coming soon">Read article <Icon name="external" size={14}/></button>}</div></div><div className="article-information"><span className="eyebrow">Article</span><h3>{title}</h3><p>{text}</p></div></article>}
function GameJamList(){return <div className="articles-list game-jam-list">{windows.find(w=>w.id==='games').items.map(item=><article className="article-card" key={item.id}><div className="jam-media"><div className="article-image castle-frame"><CastleOrnaments/><img src={item.image} alt={item.modalTitle} loading="lazy"/></div><div className="jam-link-buttons">{[{label:item.action,href:item.href},{label:item.secondaryAction,href:item.secondaryHref},...(item.extraActions||[])].filter(link=>link.href&&link.href!=='#').map(link=><a className="cv-button" key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<Icon name="external" size={14}/></a>)}</div><div className="jam-awards jam-media-awards">{[...(item.topImages||[]),...(item.awardImage?[item.awardImage]:[])].map((image,index)=><div className="jam-award castle-frame" key={image}><CastleOrnaments/><img src={image} alt={item.awardLabel||`${item.modalTitle} — recognition ${index+1}`} loading="lazy"/></div>)}</div></div><div className="jam-information"><span className="eyebrow">Game Jam · {item.status}</span><h3>{item.modalTitle}</h3><p>{item.description}</p><dl className="jam-meta">{item.meta?.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>{item.contributions&&<ul className="jam-contributions">{item.contributions.map(text=><li key={text}>{text}</li>)}</ul>}</div></article>)}</div>}
function OtherWork(){
 const placeholder=label=><div className="other-placeholder castle-frame"><CastleOrnaments/><Icon name="photo" size={29}/><span>{label}</span></div>;
 return <div className="other-work-list"><article className="other-work-item"><div className="other-work-copy"><span className="eyebrow">Plugin</span><h3>Obsidian Plugin</h3><p>A personal plugin project for Obsidian. More details coming soon.</p><p className="other-status">Under construction</p></div><div className="other-work-media">{placeholder('Preview coming soon')}</div></article><article className="other-work-item"><div className="other-work-copy"><span className="eyebrow">Modding</span><h3>Modding materials</h3><p>I’ve created mods for different games and communities, starting with cosmetic changes and later moving into gameplay modifications. My work has focused on improving the player experience and introducing mechanics and content that the original games didn’t offer.</p></div><div className="other-work-media">{placeholder('Modding preview')}</div><div className="other-photo-gallery" aria-label="Modding gallery">{[1,2,3,4,5].map(n=><div key={n}>{placeholder('Photo coming soon')}</div>)}</div></article></div>;
}
function Explorations({tab}){const selected=['research','articles','game-jams'].includes(tab)?tab:'research';return <><PageTitle eyebrow="Beyond the frameworks" title="Research & Creative Work"/><nav className="tabs" aria-label="Research sections">{[['research','Research'],['articles','Articles'],['game-jams','Game Jams']].map(([id,label])=><a key={id} className={selected===id?'selected':''} href={`#/explorations/${id}`} aria-current={selected===id?'page':undefined}>{label}</a>)}</nav>{selected==='research'?<ProjectGrid items={windows.find(w=>w.id==='links').items} base="research"/>:selected==='game-jams'?<GameJamList/>:navModals.find(m=>m.id==='articles').body}</>}
function Awards(){return <div className="card-grid awards-grid">{[
['2024','Start a Game!','Gerasim vs Besi','Finalist · Regions and Languages of Russia'],
['2024','SINEUS','Gerasim vs Besi','Finalist · Mythology in Art'],
['2024','Astrum Entertainment','Paws and Cards','One of the best works · Conceptualization Basics: 2nd'],
].map(([year,title,project,detail])=><article className="award-card" key={title}><div className="award-icon"><Icon name="awards" size={34}/></div><span className="year">{year}</span><h2>{title}</h2><p>{project}</p><span className="recognition-detail">{detail}</span></article>)}</div>}
function Press(){
 const groups=[{year:'2026',items:[]},{year:'2025',items:[]},{year:'2024',items:[]}];
 let year='2025';
 React.Children.toArray(navModals.find(m=>m.id==='press').body.props.children).forEach(child=>{if(child.type==='h3')year=String(child.props.children);else if(child.type==='article')groups.find(g=>g.year===year)?.items.push(child)});
 return <div className="press-years">{groups.map(group=><section className="press-year-section" key={group.year}><h2>{group.year}</h2>{group.items.length?<div className="card-grid press-grid">{group.items}</div>:<div className="pending-content"><p>Under construction</p></div>}</section>)}</div>;
}
function AboutDivider(){return <div className="about-flourish about-horizontal-divider" aria-hidden="true"><svg viewBox="0 0 320 40" fill="none"><g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M28 20h112m40-3h98l18 3-18 3h-98M46 13v14m-7-7H25m-5 0h-3m31-3h92m-92 6h92"/><path d="M160 22c-9-7-7-15 0-19 7 4 9 12 0 19Zm-2-2c-11-1-18-7-16-13 9-1 15 3 18 12m2 1c11-1 18-7 16-13-9-1-15 3-18 12M158 21c-10-4-18 0-18 6 6 4 14 2 20-5m2-1c10-4 18 0 18 6-6 4-14 2-20-5m0-6v20m0-2c-7 0-10-4-11-8m11 10c6-2 9-6 10-10"/></g></svg></div>}
function CastlePhotoEmblem(){return <svg className="castle-photo-emblem" viewBox="0 0 160 180" fill="none" aria-hidden="true"><g className="emblem-swords" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m35 25 13 6 64 94-8 6-64-94Z M30 20l5 5M94 128l23-16m-7 14 12 17m-4-2 8-5m-3 7 4 6M125 25l-13 6-64 94 8 6 64-94ZM130 20l-5 5M66 128l-23-16m7 14-12 17m4-2-8-5m3 7-4 6"/><path d="m42 32 64 94m12-94-64 94" opacity=".5"/></g><g className="emblem-rose" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M80 93c-10 14 8 27 0 43-3 7-3 13-1 20M80 119c-15-15-29-9-29-9s2 17 27 18m4 8c10-17 27-17 27-17s-2 18-29 24"/><path d="M74 67c-8-6-18-1-17 9-11 7-6 20 4 21 3 13 18 16 27 8 13 4 24-6 21-17 7-10 0-22-12-21-6-11-19-10-23 0Z"/><path d="M74 67c9-4 18 1 19 9m4-9c2 9-4 16-10 17m22 4c-9-4-17-2-21 5m0 12c-7-7-13-11-23-8m-8-21c9 1 15 7 15 15m4-17c-7 4-9 13-3 18 6 6 17 1 17-7 0-7-9-11-14-6-4 4 0 9 4 7"/><path d="m68 104-8 7 13-1m17-4 10 6-4-12"/></g><g stroke="currentColor" strokeWidth="1" opacity=".6"><path d="m80 16 3 8-3 8-3-8ZM23 84l3 5-3 5-3-5Zm114 0 3 5-3 5-3-5Z"/></g></svg>}
function AboutStory(){
 const photo=(label)=><div className="about-photo castle-frame"><CastleOrnaments/><Icon name="photo" size={30}/><span>{label}</span></div>;
 return <div className="about-story">
 <div className="about-story-row"><div className="about-photo castle-frame has-gallery-photo"><img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/photo_2026-10-26_18-26-00.jpg" alt="Valentina Godovets" loading="lazy"/><CastleOrnaments/></div><div>
 <p>I’ve been a <strong>game girl since I was 11</strong>, when my dad introduced me to <em>The Elder Scrolls III: Morrowind</em>. This franchise helped shape me into someone who loves games and is curious about what makes them tick.</p>
 <p>Through the franchise, <strong>I became a modder</strong>. First, I made <strong>cosmetic mods</strong>, then moved on to <strong>gameplay mods</strong>. This experience shaped me as a professional. I’ve created mods for different games and series — basically, wherever I could — to <strong>make the gameplay better or introduce mechanics</strong> that the original games didn’t offer.</p>
 </div></div>
 <div className="about-story-continuation"> <p>Over the years, I also became an MMO player, with <strong>10+ years</strong> spent exploring online worlds. I think I was a pretty good player and <strong>raid leader</strong>, too!</p>
 <p>My online activities eventually led me to participate in <strong>game jams with fellow modders</strong>, where we gained a lot of real-world experience. Through game jams, I found indie teams and worked with them to <strong>bring our games to completion</strong>.</p>
 <p>And that’s how I became a proud member of the gaming community! I love bringing all of this experience into my work.</p>
</div>
 <AboutDivider/><div className="about-hobbies">
 <p>Outside of work, I really enjoy <strong>reading</strong>. You can check out my StoryGraph profile <a href="https://app.thestorygraph.com/profile/valenandia" target="_blank" rel="noopener noreferrer">here</a>.</p>
 <p>I also love putting together outfits from my own wardrobe. <strong>Fashion is my passion!</strong> I really enjoy organizing my clothes and hunting for cool vintage finds.</p>
 <p>And, of course, <strong>playing games!</strong> I keep a <a href="https://www.backloggery.com/valenandia" target="_blank" rel="noopener noreferrer">Backloggery</a> to track all the games I want to play, including titles that aren’t available digitally. And here’s my <a href="https://steamcommunity.com/id/valenandia/" target="_blank" rel="noopener noreferrer">Steam profile</a>!</p>
 </div><div className="about-photo-gallery">{['photo_2026-10-26_18-16-08 (3).jpg','photo_2026-10-26_18-16-08 (2).jpg','photo_2026-10-26_18-16-08.jpg'].map((name,i)=><div className="about-photo castle-frame has-gallery-photo" key={name}><img src={`https://raw.githubusercontent.com/valenandia/valen.github.io/main/${encodeURIComponent(name)}`} alt={`Valentina Godovets — personal photo ${i+1}`} loading="lazy"/><CastleOrnaments/></div>)}</div>
 <p className="about-bye">Bye!</p></div>;
}
function Education(){
 const entries=[
 {date:'Aug 2024 – Oct 2024',school:'Code Coven: Computer Games and Programming Skills',degree:'Additional education',note:'',text:'Participated in the Code Coven Sparks Accelerator, where I worked with Build a Rocket Boy to improve my game design skills, develop new game concepts, and gain industry insights.',skills:['Game Design','Everywhere']},
 {date:'Sep 2018 – Jun 2020',school:'Higher School of Economics: Digital Economy',degree:'Master’s degree',note:'',text:'Graduated from HSE University with a master’s degree in Digital Economy. The dissertation is dedicated to identifying promising digital technologies of economic agents using the example of blockchain.',skills:['Digital Economy','Statistics']},
 {date:'Sep 2017',school:'Wargaming: Game Design: Beyond the Game',degree:'Course',note:'',text:'Educational course focusing on the fundamentals of video game development and design.',skills:[]},
 {date:'2012 – 2016',school:'Art School',degree:'Art education',note:'',text:'Studied drawing and graphic arts.',skills:[]}
 ];
 const badges=React.Children.toArray(navModals.find(m=>m.id==='about').body.props.children).find(c=>c.props?.className==='community-grid');
 return <div className="education-page"><ol className="education-timeline">{entries.map(entry=><li className="education-milestone" key={entry.school}><span className="education-marker" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 21V7h4V3h3v4h2V3h3v4h4v14ZM4 11h16M9 21v-5a3 3 0 0 1 6 0v5M7 13v2m10-2v2"/></svg></span><article><p className="education-date">{entry.date}</p><h2>{entry.school}</h2><p className="education-degree">{entry.degree}</p>{entry.text&&<p className="education-description">{entry.text}</p>}</article></li>)}</ol></div>;
}
function Recognition(){
 const all=React.Children.toArray(navModals.find(m=>m.id==='press').body.props.children).filter(c=>c.type==='article');
 const title=item=>String(React.Children.toArray(item.props.children).find(c=>c.type==='strong')?.props.children||'');
 const ambassadors=all.filter(item=>title(item).includes('Ambassador'));
 const awards=all.filter(item=>/Finalist|best works/.test(title(item)));
 const press=all.filter(item=>!ambassadors.includes(item)&&!awards.includes(item));
 const badges=React.Children.toArray(navModals.find(m=>m.id==='about').body.props.children).find(c=>c.props?.className==='community-grid');
 const communityCards=React.Children.toArray(badges?.props.children).filter(React.isValidElement);
 const list=(items,icon)=><ol className="education-timeline">{items.map((item,i)=><li className="education-milestone recognition-milestone" key={i}><span className="education-marker" aria-hidden="true"><Icon name={icon} size={22}/></span><div className="recognition-entry-content">{icon==='about'?React.cloneElement(item,{},React.Children.toArray(item.props.children).flatMap((child,index)=>child.type==='strong'?[child,<div className="ambassador-badge community-card castle-frame" key="ambassador-badge">{communityCards[1]?.props.children}<CastleOrnaments/></div>]:[child])):item}</div></li>)}</ol>;
 return <div className="recognition-timeline-page recognition-sections"><section><h2 className="recognition-section-label">Ambassadorship</h2>{list(ambassadors,'about')}<div className="ambassador-event-row"><div className="ambassador-event-photo castle-frame"><img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/photo_2026-10-27_09-14-46.jpg" alt="Women in Games community event" loading="lazy"/><CastleOrnaments/></div><p>I actively take part in online events, especially those focused on making connections, sharing experiences, and staying involved in community life.</p></div><div className="women-tech-entry education-timeline"><article className="education-milestone recognition-milestone"><span className="education-marker" aria-hidden="true"><Icon name="about" size={22}/></span><div className="press-card"><span className="press-year">August, 2026 · Women in Tech® Global</span><strong>Women in Tech® Global</strong><div className="ambassador-badge community-card castle-frame"><img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202026-10-27%20094728.png" alt="Women in Tech Global badge" loading="lazy"/><CastleOrnaments/></div><p>I became part of the Women in Tech® Global community.</p><p>I want to help create a safe, welcoming space in gaming communities for girls like the one I once was — a place to connect, explore their interests, and feel supported as they find their own path in games and technology.</p></div></article></div></section><AboutDivider/><section className="education-community"><h2 className="recognition-section-label">Community Memberships</h2><p className="recognition-community-intro">I’m part of several professional gaming communities and actively take part in their events and conversations. I enjoy connecting with fellow creators, sharing knowledge, and learning from the people who help shape our industry.</p><div className="community-grid">{communityCards.filter((card,index)=>index!==1).map(card=>React.isValidElement(card)?<div className="community-card castle-frame">{card.props.children}<CastleOrnaments/></div>:null)}</div></section><AboutDivider/><section><h2 className="recognition-section-label">Awards &amp; Competitions</h2>{list(awards,'awards')}</section><AboutDivider/><section><h2 className="recognition-section-label">Press &amp; Features</h2>{list(press,'projects')}</section><AboutDivider/><section><h2 className="recognition-section-label">Community &amp; Events</h2><p className="recognition-community-intro">I actively participate in the gaming community, connecting with fellow creators and taking part in community events.</p><div className="community-events-gallery">{['photo_2026-10-27_09-35-30.jpg','photo_2026-10-27_09-35-30 (2).jpg','photo_2026-10-27_09-38-48.jpg'].map((name,i)=><div className="community-event-image castle-frame" key={name}><img src={`https://raw.githubusercontent.com/valenandia/valen.github.io/main/${encodeURIComponent(name)}`} alt={`Community and events photo ${i+1}`} loading="lazy"/><CastleOrnaments/></div>)}</div></section></div>;
}
function Experience(){
 const roles=[
 {title:'Game Designer & Level Designer',company:'Drakaura Games · Full-time',date:'Apr 2025 – Present',location:'Remote',text:'Action-adventure game development, focusing on core and meta systems, player customization, UX design, and level design.'},
 {title:'Game Designer',company:'Eriars · Part-time',date:'Dec 2024 – Present',location:'Remote',text:'Action-adventure roguelite development, focusing on gameplay prototyping, magic-based combat, movement systems, and pathfinding.'},
 {title:'Game Designer',company:'Eriars · Part-time',date:'Oct 2023 – Present',location:'Remote',text:'Management simulator development, focusing on core gameplay systems, player customization, UI/UX flows, and narrative integration.'},
 {title:'Independent Mod Developer',company:'Freelance',date:'Jan 2011 – Present',location:'Remote',text:'Creating cosmetic and gameplay mods for RPGs, simulators, and sandbox games, including The Elder Scrolls series, Stardew Valley, Minecraft, The Sims, and The Witcher.'}
 ];
 return <div className="education-page"><ol className="education-timeline">{roles.map(role=><li className="education-milestone" key={role.date}><span className="education-marker" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 21V7h4V3h3v4h2V3h3v4h4v14ZM4 11h16M9 21v-5a3 3 0 0 1 6 0v5M7 13v2m10-2v2"/></svg></span><article><p className="education-date">{role.date}</p><h2>{role.title}</h2><p className="education-degree"><strong>{role.company}</strong></p><p className="education-date">{role.location}</p><p className="education-description">{role.text}</p></article></li>)}</ol></div>;
}
function About({tab}){
 const selected=['awards','press'].includes(tab)?'recognition':['about','education','experience','recognition'].includes(tab)?tab:'about';
 return <><PageTitle title="About"/><nav className="tabs" aria-label="About sections">{[['about','About'],['education','Education'],['experience','Experience'],['recognition','Recognition']].map(([id,label])=><a key={id} className={selected===id?'selected':''} href={`#/about/${id}`} aria-current={selected===id?'page':undefined}>{label}</a>)}</nav>{selected==='education'?<Education/>:selected==='experience'?<Experience/>:selected==='recognition'?<Recognition/>:<AboutStory/>}</>;
}
function CursorSparkles(){
 const layer=useRef(null);
 useEffect(()=>{
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let previous=0,lastX=null,lastY=null;
  const emit=(x,y,burst=false)=>{
   if(motion.matches||!layer.current)return;
   if(layer.current.childElementCount>=32)layer.current.firstChild.remove();
   const night=document.documentElement.dataset.theme==='night';
   const star=document.createElement('span');star.className='cursor-sparkle';star.textContent='✦';
   star.style.left=`${x+(Math.random()-.5)*12}px`;star.style.top=`${y+(Math.random()-.5)*12}px`;
   star.style.fontSize=`${(burst?9:7)+Math.random()*6}px`;
   star.style.color=Math.random()>.5?(night?'#dfc6fa':'#aa83c4'):(night?'#e1e7f5':'#a9b1c2');
   star.style.setProperty('--spark-x',`${(Math.random()-.5)*(burst?85:26)}px`);
   star.style.setProperty('--spark-y',`${burst?(Math.random()-.5)*75:18}px`);
   star.style.setProperty('--spark-turn',`${(Math.random()-.5)*140}deg`);
   star.addEventListener('animationend',()=>star.remove(),{once:true});layer.current.appendChild(star);
  };
  const move=e=>{
   if(e.pointerType!=='mouse')return;
   const now=performance.now();if(now-previous<48||(lastX!==null&&Math.hypot(e.clientX-lastX,e.clientY-lastY)<9))return;
   previous=now;lastX=e.clientX;lastY=e.clientY;emit(e.clientX,e.clientY);
  };
  const touch=e=>{if(e.pointerType==='touch'||e.pointerType==='pen'){for(let i=0;i<7;i++)emit(e.clientX,e.clientY,true)}};
  window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerdown',touch,{passive:true});
  const container=layer.current;return()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerdown',touch);container?.replaceChildren()};
 },[]);
 return <div className="cursor-sparkles" ref={layer} aria-hidden="true"/>;
}
function currentRoute(){return window.location.hash.replace(/^#\/?/,'').split('/').filter(Boolean)}
export default function App(){
 const [route,setRoute]=useState(currentRoute);
 useEffect(()=>{
  let favicon=document.querySelector('link[rel="icon"]');
  if(!favicon){favicon=document.createElement('link');favicon.rel='icon';document.head.appendChild(favicon)}
  favicon.type='image/png';favicon.href='https://raw.githubusercontent.com/valenandia/valen.github.io/main/Frame%2045.png';
 },[]);
 const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('portfolio-theme-v2')==='day'?'day':'night'}catch{return 'night'}});
 useEffect(()=>{
  const root=document.documentElement;root.dataset.theme=theme;root.style.colorScheme='only light';
  try{localStorage.setItem('portfolio-theme-v2',theme)}catch{}
  let meta=document.querySelector('meta[name="theme-color"]');if(!meta){meta=document.createElement('meta');meta.name='theme-color';document.head.appendChild(meta)}meta.content=theme==='night'?'#191620':'#ffffff';
  let scheme=document.querySelector('meta[name="color-scheme"]');if(!scheme){scheme=document.createElement('meta');scheme.name='color-scheme';document.head.appendChild(scheme)}scheme.content='only light';
 },[theme]);
 const mainRef=useRef(null);
 useEffect(()=>{const handler=()=>{setRoute(currentRoute());window.scrollTo(0,0)};window.addEventListener('hashchange',handler);return()=>window.removeEventListener('hashchange',handler)},[]);
 const [page='home',detail]=route;
 const active=['game-jams','research'].includes(page)?'explorations':['awards','press'].includes(page)?'about':page;
 const item=cases.find(c=>c.id===detail);
 const project=windows.find(w=>w.id===({projects:'projects','game-jams':'games',research:'links'}[page]))?.items.find(i=>i.id===detail);
 const pageName=page==='case-studies'?(item?.title||'Featured Case Studies'):navigation.concat(extraNavigation).find(n=>n.id===active)?.label||'Home';
 useEffect(()=>{document.title=page==='home'?'Game Designer - Valentina Godovets':`${pageName} — Valentina Godovets`;if(mainRef.current)mainRef.current.focus({preventScroll:true})},[page,detail]);
 let content;
 if(page==='home')content=<Home/>;
 else if(page==='case-studies')content=detail?(item?<CasePage item={item}/>:<><PageTitle title="Case not found"/><a href="#/case-studies">Back to case studies</a></>):<CaseGrid/>;
 else if(project)content=<ProjectPage item={project} base={page}/>;
 else if(page==='projects')content=<><PageTitle eyebrow="Selected work" title="Projects">Games and worlds I’ve helped bring to life.</PageTitle><ProjectGrid items={windows.find(w=>w.id==='projects').items} base="projects"/></>;
 else if(page==='explorations')content=<Explorations tab={detail}/>;
 else if(page==='research'||page==='game-jams')content=<Explorations tab={page}/>;
 else if(page==='mentoring')content=<About tab="recognition"/>;
 else if(page==='cv')content=<><PageTitle title="CV"/>{navModals.find(m=>m.id==='resume').body}</>;
 else if(page==='about')content=<About tab={detail}/>;
 else if(page==='awards')content=<About tab="awards"/>;
 else if(page==='press')content=<About tab="press"/>;
 else content=<><PageTitle title="Page not found"/><a className="text-link" href="#/">Return home <Icon name="arrow"/></a></>;
 return <><style>{newStyles}</style><CursorSparkles/><a className="skip-link" href="#main-content" onClick={e=>{e.preventDefault();mainRef.current?.focus()}}>Skip to content</a><div className="site-frame" data-theme={theme}><header className="site-header"><a href="#/" className="wordmark" aria-label="Valentina Godovets — Home"><img className="brand-image" style={{filter:theme==='night'?'brightness(0) invert(1)':'brightness(0)',colorScheme:'only light'}} src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/Valentina%20Godovets.png" alt="Valentina Godovets"/><span className="brand-subtitle">{profile.subtitle}</span></a></header><div className="site-layout"><aside className="sidebar"><nav aria-label="Main navigation"><div className="main-nav">{navigation.map(n=><a href={`#/${n.id}`} key={n.id} className={`nav-link ${active===n.id?'active':''}`} aria-label={n.label} aria-current={active===n.id?'page':undefined}><span className="nav-icon"><span className="nav-glyph"><Icon name={n.icon}/></span></span><span className="nav-tooltip" role="tooltip">{n.label}</span></a>)}</div></nav><div className="sidebar-theme"><button className="theme-toggle" type="button" onClick={()=>setTheme(t=>t==='day'?'night':'day')} aria-label={theme==='day'?'Switch to night mode':'Switch to day mode'} aria-pressed={theme==='night'}><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">{theme==='day'?<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10Z"/>:<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>}</svg></button></div></aside><main id="main-content" ref={mainRef} tabIndex={-1} className={`main-content page-${page}`} key={page+'/'+(detail||'')}>{content}</main></div><footer className="site-footer"><span>All rights reserved © 2027 Valentina Godovets</span></footer></div></>;
}
const newStyles=`
@import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=Cinzel:wght@400;500;600;700&display=swap');
:root{font-family:"Lora", Georgia, serif;color:#322c3b;background:#fff;font-synthesis:none;--ink:#322c3b;--muted:#78717f;--purple:#736081;--line:#ded8e2;--paper:#fff}*{box-sizing:border-box}body{margin:0}a{color:inherit;text-decoration:none}button,input,textarea{font:inherit}a,button{-webkit-tap-highlight-color:transparent}a:focus-visible,button:focus-visible{outline:2px solid #806a95;outline-offset:5px}svg{flex-shrink:0}img{display:block;max-width:100%}h1,h2,h3,p{margin:0}button{cursor:pointer}.site-frame{max-width:1600px;margin:auto;padding:0 48px}.site-header{height:145px;display:flex;align-items:center;justify-content:space-between;border:0;gap:25px}.wordmark{font-family:"Cinzel", Georgia, serif;font-size:clamp(27px,3.1vw,46px);letter-spacing:.025em;display:flex;align-items:center;gap:21px;white-space:nowrap}.wordmark-star{font-family:"Lora", Georgia, serif;font-size:30px;color:#95829e;transition:transform .6s}.wordmark:hover .wordmark-star{transform:rotate(90deg)}.header-note{font-size:10px;letter-spacing:.17em;color:var(--muted);white-space:nowrap}.site-layout{display:grid;grid-template-columns:244px minmax(0,1fr);gap:54px;min-height:calc(100vh - 207px)}.sidebar{border:0;padding:48px 28px 40px 0;display:flex;flex-direction:column;align-self:start;position:sticky;top:0;min-height:640px}.main-nav,.secondary-nav{display:flex;flex-direction:column;gap:13px}.nav-link{display:grid;grid-template-columns:40px 1fr 10px;align-items:center;gap:12px;font-size:12px;font-weight:500;line-height:1.5;color:#6c6473;transition:color .2s}.nav-icon{height:40px;width:40px;border:1px solid #d5ccd9;display:flex;align-items:center;justify-content:center;border-radius:9px;transition:background .2s,border-color .2s}.nav-marker{opacity:0;font-size:14px}.nav-link:hover,.nav-link.active{color:#493451}.nav-link:hover .nav-icon{background:#ece5f0;border-color:#ac97b7}.nav-link.active .nav-icon{background:#e6dce9;border-color:#ad96b7}.nav-link.active .nav-marker{opacity:1}.secondary-nav{border:0;margin-top:29px;padding-top:27px;gap:10px}.secondary-nav .nav-icon{height:33px;width:40px;border-color:transparent}.sidebar-home{font-size:11px;display:flex;align-items:center;gap:9px;margin:30px 0 0 13px;color:var(--muted)}.sidebar-home:hover{color:var(--purple)}.sidebar-signature{font-size:10px;line-height:1.8;color:#9c94a1;margin-top:48px;margin-left:13px}.main-content{padding:48px 0 70px;min-width:0;outline:none;animation:appear .28s ease}.home-hero{display:grid;grid-template-columns:minmax(210px,.92fr) minmax(260px,1.08fr);gap:clamp(30px,4.3vw,68px);align-items:center;padding:16px 0 55px;min-height:535px}.photo-placeholder{aspect-ratio:4/5;background:#e9e1ed;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;border:1px solid #ddd0e2;border-radius:110px 110px 3px 3px;color:#9a86a3}.photo-placeholder:before,.photo-placeholder:after{content:'';position:absolute;border:1px solid #d9cadd;border-radius:50%;width:175%;height:110%;top:42%;left:-35%;transform:rotate(-25deg)}.photo-placeholder:after{top:51%;left:-5%;transform:rotate(25deg)}.portrait-center{display:flex;flex-direction:column;gap:15px;align-items:center;position:relative;z-index:1;color:#887291}.portrait-center span{font-size:11px;letter-spacing:.04em}.portrait-caption{position:absolute;bottom:22px;font-size:8px;letter-spacing:.18em;color:#887291;z-index:1}.portrait-note{display:block;font-family:"Lora", Georgia, serif;font-style:italic;font-size:11px;line-height:1.6;margin-top:14px;color:#9b8fa1;text-align:center}.portrait-corner{display:none}.eyebrow{text-transform:uppercase;letter-spacing:.13em;font-size:9px;line-height:1.7;font-weight:600;color:#8a7696}.home-copy h1{font-family:"Cinzel", Georgia, serif;font-size:clamp(38px,3.9vw,57px);font-weight:400;letter-spacing:-.04em;line-height:1.15;margin:16px 0 22px}.title-dot{color:#9d80ac}.lead{font-size:18px;line-height:1.55;letter-spacing:-.025em;margin-bottom:22px}.bio{max-width:400px;color:#78717f;font-size:12px;line-height:1.95}.bio p+p{margin-top:13px}.text-link{display:inline-flex;align-items:center;gap:14px;font-size:11px;font-weight:500;line-height:1.5;border-bottom:1px solid #b5a1bf;padding-bottom:7px;color:#60466e}.text-link:hover{color:#34203f;border-color:#34203f}.hero-cta{margin-top:26px}.contact-strip{border:0;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:26px 0;margin-top:12px}.contact-strip>div:first-child{display:flex;align-items:center;gap:16px}.small-star{font-size:26px;color:#a98fb5}.contact-strip p{font-family:"Cinzel", Georgia, serif;font-size:23px}.social-links{display:flex;gap:27px}.social-links a{display:flex;gap:8px;align-items:center;font-size:10px;white-space:nowrap;color:#6b5d74}.social-links a:hover{color:#35203f}.site-footer{border:0;padding:22px 0;display:flex;justify-content:space-between;align-items:center;gap:15px;font-size:9px;color:#918797;letter-spacing:.025em}.site-footer a{color:#6c5b77}.page-heading{margin:2px 0 35px;max-width:800px}.page-heading h1{font-family:"Cinzel", Georgia, serif;font-weight:400;font-size:clamp(35px,3.4vw,49px);line-height:1.15;letter-spacing:-.025em;margin-top:13px}.page-intro{font-size:12px;color:var(--muted);line-height:1.8;margin-top:15px;max-width:540px}.card-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px 22px}.case-card,.project-card{min-width:0;display:block}.case-cover{aspect-ratio:1.6;position:relative;overflow:hidden;border-radius:3px;transition:transform .25s,box-shadow .25s}.mauve{background:#e5dce9;color:#83668d}.sage{background:#e0e7df;color:#71856a}.rose{background:#efdddd;color:#ae777d}.lavender{background:#e2def0;color:#8b77a4}.sand{background:#ece4d8;color:#ab9474}.slate{background:#e0e4e9;color:#778597}.mint{background:#dce8e4;color:#6f9989}.case-art{height:100%;width:100%;display:block}.cover-index{position:absolute;top:15px;left:16px;font-size:8px;font-weight:500;letter-spacing:.12em;z-index:1}.cover-arrow{position:absolute;bottom:12px;right:14px;display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;border:1px solid currentColor;opacity:.6;transition:transform .2s}.case-card:hover .case-cover,.project-card:hover .project-cover{transform:translateY(-3px);box-shadow:0 8px 20px #58416012}.case-card:hover .cover-arrow,.project-card:hover .cover-arrow{transform:rotate(-35deg);opacity:1}.card-copy{padding:17px 1px 0}.card-copy .eyebrow{font-size:8px;letter-spacing:.1em}.card-copy h2{font-size:14px;line-height:1.55;font-weight:550;letter-spacing:-.015em;margin-top:7px}.card-copy p{font-size:11px;line-height:1.7;color:#8c8193;margin-top:6px}.back-link{display:inline-flex;align-items:center;gap:9px;color:#8a7b94;font-size:10px;margin-bottom:30px}.back-link:hover{color:#493451}.case-banner{height:250px;border-radius:3px}.case-banner .case-art{width:min(100%,480px);margin:auto}.case-page .page-heading h1{max-width:800px}.pending-content{border:0;padding:35px 0;margin-top:35px;color:var(--muted);font-size:14px}.pending-content p{margin-top:10px}.case-pagination{display:flex;justify-content:space-between;gap:30px;margin-top:45px}.project-cover{aspect-ratio:1.45;background:#e8e1eb;position:relative;border-radius:3px;overflow:hidden;transition:transform .2s,box-shadow .2s;color:#6d5878}.project-cover img{position:relative;width:100%;height:100%;object-fit:cover;z-index:1}.project-cover-fallback{position:absolute;inset:0;display:grid;place-items:center;padding:25px;font-family:"Cinzel", Georgia, serif;font-size:25px;text-align:center}.project-cover .cover-arrow{z-index:2;background:#faf7fc;border-color:#d2c7d8;opacity:1;bottom:10px;right:10px}.project-hero{max-height:420px;overflow:hidden;background:#ebe5ee}.project-hero img{width:100%;height:100%;max-height:420px;object-fit:contain}.project-description{font-size:15px;line-height:1.9;margin:30px 0 24px;max-width:740px;color:#6e6376}.project-actions{display:flex;gap:25px;flex-wrap:wrap;margin:20px 0 35px}.project-meta{border:0;margin:30px 0}.project-meta>div{display:grid;grid-template-columns:130px 1fr;gap:20px;border:0;padding:15px 0;font-size:12px;line-height:1.7}.project-meta dt{color:var(--muted)}.project-meta dd{margin:0}.contributions h2{font-family:"Cinzel", Georgia, serif;font-size:30px;font-weight:400}.contributions ul{padding-left:18px;color:#776a80;font-size:13px;line-height:1.85}.contributions li{margin:12px 0}.project-award{margin-top:30px}.project-award img{max-height:260px;object-fit:contain}.tabs{display:flex;gap:30px;border:0;margin-bottom:32px}.tabs a{font-size:12px;color:var(--muted);padding:0 0 13px;position:relative}.tabs a.selected{color:#513a60}.tabs a.selected:after{content:'';position:absolute;height:2px;background:#8a7099;bottom:-1px;left:0;right:0}.articles-list{display:flex;flex-direction:column;gap:30px}.article-card{display:grid;grid-template-columns:180px 1fr;gap:26px;padding-bottom:30px;border:0}.article-image{aspect-ratio:1.4;background:#e8e2eb;overflow:hidden;border-radius:3px}.article-image img{height:100%;width:100%;object-fit:cover}.article-card h3{font-size:16px;font-weight:500;line-height:1.5;margin:5px 0 12px}.article-card p{font-size:12px;line-height:1.9;color:var(--muted)}.empty-section{min-height:350px}.recognition-list{border:0}.recognition-row{display:grid;grid-template-columns:60px 1fr 30px;gap:20px;align-items:center;border:0;padding:30px 0}.year{font-size:11px;color:#8e7c98}.recognition-row h2{font-size:19px;font-weight:500}.recognition-row p{font-size:13px;margin-top:8px}.recognition-detail{display:block;font-size:11px;color:#8a7c93;margin-top:8px;line-height:1.7}.recognition-row svg{color:#9f8aa9}.press-list>h3{font-family:"Cinzel", Georgia, serif;font-size:27px;font-weight:400;margin:30px 0 16px;color:#927e9d}.press-list>h3:first-child{margin-top:0}.press-card{padding:20px 0;border:0;display:flex;flex-direction:column;align-items:flex-start;gap:10px}.press-year{font-size:10px;color:#8a7c93}.press-card strong{font-size:15px;font-weight:500;line-height:1.7}.press-card p{font-size:12px;color:var(--muted)}.press-link{font-size:10px;border-bottom:1px solid #bfacc9;padding-bottom:5px;color:#70547e}.skip-link{position:fixed;top:-60px;left:20px;background:#fff;padding:10px;z-index:50;font-size:13px}.skip-link:focus{top:10px}.under-construction{font-size:14px;color:#8b7d94}@keyframes appear{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
@media(min-width:1450px){.home-hero{padding-top:35px;min-height:630px}.home-copy h1{font-size:64px}.bio{font-size:14px}.lead{font-size:22px}.home-hero .portrait-wrap{max-width:380px}.site-layout{gap:75px;grid-template-columns:255px minmax(0,1fr)}}
@media(max-width:1100px){.site-frame{padding:0 30px}.site-layout{grid-template-columns:200px minmax(0,1fr);gap:30px}.sidebar{padding-right:20px}.nav-link{font-size:11px;gap:9px;grid-template-columns:35px 1fr 8px}.nav-icon{width:35px;height:35px}.secondary-nav .nav-icon{width:35px}.home-hero{gap:30px;grid-template-columns:.85fr 1.15fr;min-height:485px}.home-copy h1{font-size:39px}.lead{font-size:16px}.bio{font-size:11px}.card-grid{gap:26px 16px}.card-copy h2{font-size:12px}.contact-strip{flex-wrap:wrap}.contact-strip p{font-size:22px}.cover-index{font-size:7px;left:10px;top:10px}}
@media(max-width:800px){.site-frame{padding:0 20px}.site-header{height:110px}.wordmark{font-size:30px;gap:12px}.wordmark-star{font-size:23px}.header-note{display:none}.site-layout{grid-template-columns:65px minmax(0,1fr);gap:24px}.sidebar{padding:30px 16px 30px 0;min-height:520px}.nav-link{display:flex;justify-content:center;position:relative}.nav-link>span:not(.nav-icon){display:none}.nav-icon{width:41px;height:41px;border-radius:8px}.nav-link:hover:after{content:attr(aria-label);position:absolute;left:50px;background:#fff;padding:8px;font-size:12px;z-index:5}.secondary-nav .nav-icon{width:41px;height:34px}.sidebar-home{margin:28px 0 0;justify-content:center;font-size:0;gap:0}.sidebar-home svg{width:19px;height:19px}.sidebar-signature{display:none}.main-content{padding-top:30px}.home-hero{display:flex;flex-direction:column;align-items:stretch;padding-top:0;gap:32px}.portrait-wrap{max-width:330px;width:90%;align-self:center}.home-copy{max-width:500px}.home-copy h1{font-size:46px}.bio{font-size:13px;max-width:none}.lead{font-size:20px}.card-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:30px 18px}.card-copy h2{font-size:14px}.contact-strip{gap:20px}.social-links{gap:22px}.site-footer>span:nth-child(2){display:none}.article-card{grid-template-columns:1fr}.article-image{max-width:340px}.page-heading h1{font-size:36px}.project-meta>div{grid-template-columns:100px 1fr}.tabs{gap:20px}.tabs a{font-size:11px}}
@media(max-width:480px){.site-frame{padding:0 14px}.site-header{height:90px}.wordmark{font-size:25px;gap:10px}.wordmark-star{font-size:19px}.site-layout{grid-template-columns:45px minmax(0,1fr);gap:16px}.sidebar{padding-right:9px}.nav-icon,.secondary-nav .nav-icon{width:32px;height:34px;border-radius:6px}.nav-icon svg{width:18px;height:18px}.nav-link{justify-content:flex-start}.sidebar-home{justify-content:flex-start;padding-left:9px}.card-grid{grid-template-columns:1fr}.case-cover{aspect-ratio:1.8}.card-copy h2{font-size:15px}.portrait-wrap{width:100%}.portrait-note{font-size:10px}.home-copy h1{font-size:37px}.lead{font-size:18px}.bio{font-size:12px}.eyebrow{font-size:8px}.contact-strip>div:first-child{gap:9px}.contact-strip p{font-size:20px}.social-links{gap:20px}.social-links a{font-size:9px;gap:5px}.page-heading h1{font-size:32px}.case-banner{height:190px}.case-pagination .text-link{font-size:9px;gap:7px}.recognition-row{grid-template-columns:38px 1fr;gap:12px}.recognition-row svg{display:none}.recognition-row h2{font-size:17px}.project-meta>div{grid-template-columns:1fr;gap:6px}.tabs{gap:17px}.tabs a{font-size:10px}.site-footer{font-size:8px}.desktop-break{display:none}.main-content{padding-bottom:40px}.article-card h3{font-size:15px}.article-card p{font-size:12px}}
/* White portfolio shell and compact icon navigation. */
:root{color-scheme:light;background:#fff}body,.site-frame{background:#fff!important;color:#322c3b}
.site-header{height:170px;justify-content:center;text-align:center;padding:30px 0;gap:0}
.wordmark{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px;white-space:normal}
.brand-image{width:min(644px,87vw);height:auto;filter:brightness(0);max-height:120px;object-fit:contain}
.brand-subtitle{font-family:"Lora", Georgia, serif;font-size:11px;letter-spacing:.16em;line-height:1.5;color:#78717f;font-weight:400}
.site-layout{grid-template-columns:64px minmax(0,1fr);gap:54px;min-height:calc(100vh - 235px)}
.sidebar{padding:48px 0 30px;min-height:0;z-index:10}
.main-nav{gap:18px}.nav-link{display:flex;position:relative;width:44px;justify-content:center;gap:0}
.nav-icon{width:44px;height:44px;border-radius:9px}
.nav-link .nav-tooltip{display:block!important;position:absolute;left:calc(100% + 13px);top:50%;transform:translateY(-50%);background:#fff;color:#493451;box-shadow:0 4px 24px #322c3b16;padding:10px 14px;border-radius:5px;white-space:nowrap;opacity:0;visibility:hidden;pointer-events:none;font-size:12px;line-height:1.5;z-index:20;transition:opacity .15s}
.nav-link:hover .nav-tooltip,.nav-link:focus-visible .nav-tooltip{opacity:1;visibility:visible}
.nav-link:hover:after{content:none}.nav-link.active .nav-icon{background:#ece5f0}
.contact-strip{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:19px;margin-top:10px;padding:30px 0}
.contact-strip p{font-family:"Cinzel", Georgia, serif;font-size:28px;font-weight:400}
.social-links{justify-content:center;gap:30px}.social-links a{font-size:11px}
.site-footer{justify-content:center;text-align:center}.text-link,.press-link{border:0}.tabs a.selected:after{display:none}.tabs a.selected{font-weight:600}
.about-empty-section{min-height:120px}.about-section{margin-top:30px;margin-bottom:60px}.about-section-title{font-family:"Cinzel", Georgia, serif;font-size:36px;font-weight:400;line-height:1.3;margin-bottom:24px}.about-section .recognition-row{padding:22px 0}.about-section .press-list>h3{font-size:24px}
@media(min-width:1450px){.site-layout{grid-template-columns:64px minmax(0,1fr);gap:75px}.home-hero{grid-template-columns:minmax(280px,.92fr) minmax(300px,1.08fr)}}
@media(max-width:1100px){.site-layout{grid-template-columns:54px minmax(0,1fr);gap:35px}.nav-link,.nav-icon{width:42px;height:42px}.sidebar{padding-right:0}}
@media(max-width:800px){.site-header{height:145px}.brand-image{width:min(575px,90vw)}.brand-subtitle{font-size:9px}.site-layout{grid-template-columns:45px minmax(0,1fr);gap:24px}.sidebar{padding-top:30px;padding-right:0;min-height:0}.nav-link,.nav-icon{width:40px;height:40px}.nav-link>span.nav-tooltip{display:block!important}.home-hero{max-width:570px;margin:auto}.contact-strip{width:100%}.about-section-title{font-size:32px}}
@media(max-width:480px){.site-header{height:125px;padding:25px 0}.brand-image{width:100%;max-width:100%}.brand-subtitle{font-size:8px;letter-spacing:.1em}.site-layout{grid-template-columns:36px minmax(0,1fr);gap:16px}.nav-link,.nav-icon{width:34px;height:36px}.main-nav{gap:15px}.nav-link .nav-tooltip{font-size:11px;max-width:245px;white-space:normal;width:max-content;padding:9px 11px}.contact-strip p{font-size:25px}.social-links{gap:25px}.social-links a{font-size:10px}}

/* Original portfolio typography, violet/pink palette and framework artwork. */
:root{--text-font:"Lora", Georgia, serif;--main-font:"Cinzel", Georgia, serif;--decorative-font:"Cinzel", Georgia, serif;--pink:#ECC8F7;--deep-violet:#171544;--peach:#eec2b5;--ink:#181518}
body,.site-frame{font-family:var(--text-font);color:var(--ink)}
h1,h2,h3,.text-link,.tabs a,.nav-tooltip,.contact-strip p{font-family:var(--main-font);font-weight:400}
.brand-subtitle{font-family:var(--decorative-font);font-size:15px;color:#67506d;letter-spacing:.055em;text-transform:uppercase}
.home-copy h1{font-size:clamp(30px,3.4vw,48px);line-height:1.5;letter-spacing:0}
.page-heading h1{font-size:clamp(27px,3vw,40px);line-height:1.55;letter-spacing:0;margin-top:0}
.bio{font-size:16px;line-height:1.8;max-width:510px;color:#625869}.lead{font-size:21px;line-height:1.6;letter-spacing:0}
.eyebrow{font-family:var(--decorative-font);font-size:12px;font-weight:600;letter-spacing:.04em;color:#786083}
.nav-icon{color:#f7f0f5;border-color:#c4a2d4;border-radius:12px;background:radial-gradient(circle at 20% 10%,#ecc8f766,transparent 62%),linear-gradient(145deg,#75628c,#171544);box-shadow:inset 0 1px 0 #fff7,0 5px 14px #17154424}
.nav-icon svg{stroke-width:1.5;filter:drop-shadow(0 1px 2px #17154460)}
.nav-link:hover .nav-icon,.nav-link.active .nav-icon{background:radial-gradient(circle at 18% 8%,#eec2b580,transparent 65%),linear-gradient(145deg,#a184b3,#30234d);border-color:#eec2b5;box-shadow:inset 0 1px 0 #fff8,0 5px 16px #76538032}
.nav-link .nav-tooltip{font-family:var(--decorative-font);font-size:17px;color:#43324f;background:#f7f0f5;box-shadow:0 6px 22px #17154420}
.case-cover,.case-banner{background:#171544}.framework-placeholder{width:100%;height:100%;object-fit:cover;display:block}.case-banner{height:300px}.case-banner .framework-placeholder{object-fit:contain;background:#fff}
.cover-index{color:#fff;font-family:"Lora", Georgia, serif;text-shadow:0 1px 4px #171544;font-size:10px}.case-cover .cover-arrow{color:#fff;background:#17154466;opacity:1}
.card-copy h2{font-family:var(--main-font);font-size:15px;font-weight:400;line-height:1.7;letter-spacing:0}.card-copy p{font-size:15px;line-height:1.6;color:#75637e}.card-copy .eyebrow{font-size:12px}
.contact-strip p{font-size:27px;line-height:1.65}.social-links a{font-family:var(--main-font);font-size:13px}.text-link{font-size:13px}.tabs{gap:30px;flex-wrap:wrap}.tabs a{font-size:14px;color:#806788}.tabs a.selected{font-weight:400;color:#171544;background:#ecc8f733;border-radius:7px;padding:9px 14px;margin-top:-9px}.tabs a:not(.selected){padding-left:2px;padding-right:2px}
.award-card{padding:14px 0}.award-icon{height:90px;display:flex;align-items:center;color:#806189}.award-card h2{font-size:18px;line-height:1.7;margin:10px 0}.award-card p{font-size:16px;line-height:1.6}.award-card .year{font-family:var(--decorative-font);font-size:16px;color:#8c7295}.recognition-detail{font-size:14px;line-height:1.7}
.press-year-section{margin-bottom:45px}.press-year-section>h2{font-family:var(--decorative-font);font-weight:500;color:#7f648a;font-size:32px;margin:0 0 22px}.press-grid{align-items:start}.press-card{padding:0;gap:14px}.press-year{font-family:var(--decorative-font);font-size:15px;line-height:1.6}.press-card strong{font-family:var(--main-font);font-size:14px;line-height:1.8;font-weight:400}.press-card p{font-size:15px}.press-link{font-family:var(--main-font);font-size:12px;color:#5a3c70}.pending-content,.under-construction{font-family:var(--main-font);font-size:17px;line-height:1.8;color:#75637e}
.article-card h3{font-size:16px;line-height:1.8}.article-card p{font-size:16px;line-height:1.8}.project-description{font-size:18px}.project-meta>div{font-size:16px}.contributions li{font-size:16px}.site-footer{font-family:var(--text-font);font-size:12px}
@media(min-width:1450px){.home-copy h1{font-size:50px}.bio{font-size:17px}.lead{font-size:23px}}
@media(max-width:800px){.home-copy h1{font-size:37px}.page-heading h1{font-size:32px}.bio{font-size:16px}.card-copy h2{font-size:14px}.brand-subtitle{font-size:13px}.contact-strip p{font-size:24px}}
@media(max-width:480px){.home-copy h1{font-size:30px}.page-heading h1{font-size:25px}.lead{font-size:20px}.brand-subtitle{font-size:11px}.card-copy h2{font-size:15px}.card-copy p{font-size:15px}.contact-strip p{font-size:21px}.social-links{gap:20px}.social-links a{font-size:11px}.tabs{gap:17px}.tabs a{font-size:12px}.tabs a.selected{padding-left:10px;padding-right:10px}.nav-link .nav-tooltip{font-size:15px}.press-grid{grid-template-columns:1fr}.press-card strong{font-size:15px}.article-card p{font-size:16px}}

.original-about-copy{font-size:18px;line-height:1.9;color:#4c4254}.original-about-copy p:first-child{font-size:22px;line-height:1.7;color:#30263a}.original-about-copy strong{font-weight:700}.original-about-copy p+p{margin-top:22px}@media(max-width:480px){.original-about-copy{font-size:17px}.original-about-copy p:first-child{font-size:20px}}
/* More balanced typography and a compact, connected home composition. */
.site-frame{padding-inline:72px}
.page-heading h1{font-size:clamp(24px,2.4vw,32px);line-height:1.55}
.card-copy h2{font-size:18px;line-height:1.65}
.nav-icon{color:#745584;border-color:#d8c8e3;background:radial-gradient(circle at 18% 10%,#fff9,transparent 65%),linear-gradient(145deg,#f2e8f8,#daccE8);box-shadow:inset 0 1px 0 #fff,0 4px 12px #80618d18}
.nav-icon svg{stroke-width:1.5;filter:none}
.nav-link:hover .nav-icon,.nav-link.active .nav-icon{color:#61406f;border-color:#c9a8d5;background:radial-gradient(circle at 18% 8%,#fff9,transparent 65%),linear-gradient(145deg,#f1deef,#e2cceb);box-shadow:inset 0 1px 0 #fffc,0 4px 14px #9974aa24}
.home-hero{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(24px,3vw,44px);width:100%;max-width:1040px;min-height:0;align-items:center;margin:0 auto;padding:16px 0 40px}
.home-hero .portrait-wrap{width:100%;max-width:380px;justify-self:end;align-self:center}
.home-copy{width:100%;min-width:0;max-width:560px}
.original-about-copy,.original-about-copy p:first-child{font-family:var(--text-font);font-size:18px;line-height:1.9;color:#4c4254}
.original-about-copy{max-width:none}.original-about-copy strong{font-family:inherit;font-weight:700}
.original-about-copy p+p{margin-top:22px}
@media(min-width:1450px){.home-hero{grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);padding-top:25px;min-height:0}}
@media(max-width:1100px){.site-frame{padding-inline:48px}.card-copy h2{font-size:17px}}
@media(max-width:800px){.site-frame{padding-inline:32px}.page-heading h1{font-size:28px}.home-hero{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:24px;max-width:680px;padding-top:0}.home-copy{max-width:none}.original-about-copy,.original-about-copy p:first-child{font-size:17px;line-height:1.8}.card-copy h2{font-size:17px}}
@media(max-width:600px){.site-frame{padding-inline:24px}.home-hero{grid-template-columns:minmax(0,1fr);max-width:430px;gap:24px}.home-hero .portrait-wrap{width:min(100%,270px);max-width:270px;justify-self:center}.home-copy{max-width:none}.original-about-copy,.original-about-copy p:first-child{font-size:17px;line-height:1.8}.original-about-copy p+p{margin-top:18px}}
@media(max-width:480px){.site-frame{padding-inline:24px}.site-layout{gap:18px}.page-heading h1{font-size:24px}.card-copy h2{font-size:17px}.home-hero{gap:22px}.nav-link .nav-tooltip{max-width:220px}}

body, .site-frame { font-family: "Lora", Georgia, serif; }
.original-about-copy, .original-about-copy p:first-child {
  font-family: "Lora", Georgia, serif;
  font-size: 17px;
  line-height: 1.9;
  color: #4c4254;
}
.original-about-copy strong { font-weight: 600; }
h1, h2, h3, .card-copy h2, .contact-strip p {
  font-family: "Cinzel", Georgia, serif;
  font-weight: 600;
}
.brand-subtitle, .eyebrow, .nav-link .nav-tooltip {
  font-family: "Cinzel", Georgia, serif;
}
.social-links a, .text-link, .tabs a, .site-footer {
  font-family: "Lora", Georgia, serif;
}
@media (max-width: 600px) {
  .original-about-copy, .original-about-copy p:first-child { font-size: 16px; line-height: 1.85; }
}
/* Castlecore: pale silver-lilac frames with engraved corners. */
:root { --frame-silver:#c9bbd0; --frame-deep:#897493; --frame-gold:#bba487; --frame-paper:#fdfbfe; }
.page-heading h1 { font-family:"Cinzel",Georgia,serif; font-size:clamp(23px,2.25vw,31px); font-weight:500; letter-spacing:.035em; line-height:1.5; }
.card-copy h2 { font-family:"Cinzel",Georgia,serif; font-size:17px; font-weight:500; line-height:1.6; letter-spacing:.01em; }
.brand-subtitle { font-family:"Lora",Georgia,serif; font-size:11px; letter-spacing:.14em; }
.eyebrow { font-family:"Lora",Georgia,serif; font-size:10px; letter-spacing:.07em; }
.nav-link .nav-tooltip { font-family:"Lora",Georgia,serif; font-size:12px; }
.contact-strip p { font-family:"Cinzel",Georgia,serif; font-size:24px; font-weight:400; letter-spacing:.025em; }
.case-card,.project-card {
  position:relative; display:block; min-width:0; padding:10px;
  background:linear-gradient(145deg,#fff 65%,#f8f4fa);
  border:1px solid var(--frame-silver); border-radius:15px 15px 7px 7px;
  box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 4px #ede6f0,0 5px 17px #5c42660c;
  transition:transform .2s,border-color .2s,box-shadow .2s;
}
.case-card:hover,.project-card:hover { transform:translateY(-4px);border-color:#a58bb4;box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 4px #e8ddee,0 10px 25px #63466f16; }
.case-card:hover .case-cover,.project-card:hover .project-cover { transform:none;box-shadow:none; }
.card-copy { padding:19px 12px 17px; }
.card-copy p { font-size:13px; line-height:1.8; }
.card-copy .eyebrow { font-size:9px; }
.castle-frame { position:relative; isolation:isolate; border:1px solid var(--frame-deep); overflow:hidden; border-radius:9px 9px 3px 3px; }
.castle-frame::after { content:'';position:absolute;inset:5px;border:1px solid #e1d7e6a6;border-radius:5px 5px 1px 1px;pointer-events:none;z-index:3; }
.castle-ornaments { position:absolute;inset:0;display:block;pointer-events:none;z-index:4;color:#e4d6b5; }
.castle-corner { position:absolute;width:35px;height:35px;stroke:currentColor;stroke-width:1;filter:drop-shadow(0 1px 1px #30243866); }
.castle-corner .corner-jewel { fill:#dbcbb5;stroke:#f5e7d2; }
.castle-tl { top:6px;left:6px; }
.castle-tr { top:6px;right:6px;transform:rotate(90deg); }
.castle-br { bottom:6px;right:6px;transform:rotate(180deg); }
.castle-bl { bottom:6px;left:6px;transform:rotate(270deg); }
.castle-crest { position:absolute;top:0;left:50%;transform:translateX(-50%);font-family:Georgia,serif;font-size:24px;line-height:1.2;text-shadow:0 1px 2px #30243888; }
.case-cover,.project-cover { border-radius:9px 9px 3px 3px; }
.cover-index { top:20px;left:22px;font-size:8px; }
.cover-arrow { bottom:17px;right:17px; }
.case-cover .framework-placeholder { filter:saturate(.82); }
.photo-placeholder {
  border:1px solid #ae97ba;border-radius:46% 46% 5px 5px;
  background:radial-gradient(ellipse at 50% 22%,#f7f1fa 0%,#e8dfef 70%);
  box-shadow:0 0 0 5px #fff,0 0 0 6px #d6c8de,0 0 0 10px #f8f4fb,0 0 0 11px #ddd2e3,0 12px 30px #735e7f15;
}
.photo-placeholder::before {
  content:'';position:absolute;inset:8px;width:auto;height:auto;top:8px;left:8px;
  border:1px solid #c8b5d3;border-radius:inherit;transform:none;
}
.photo-placeholder::after {
  content:'';position:absolute;inset:14px;width:auto;height:auto;top:14px;left:14px;
  border:1px solid #fff9;border-radius:inherit;transform:none;
}
.portrait-ornaments { color:#927c9e; }
.portrait-ornaments .castle-tl,.portrait-ornaments .castle-tr { display:none; }
.portrait-ornaments .castle-corner { filter:none;width:43px;height:43px; }
.portrait-ornaments .corner-jewel { fill:#ccb8d5;stroke:#aa90b8; }
.portrait-ornaments .castle-crest { top:13px;font-size:28px;color:#a48ab0;text-shadow:0 1px 0 #fff; }
.portrait-caption { bottom:34px; }
.article-image { border-radius:10px;padding:7px;background:#f8f3fb; }
.article-image img { border-radius:5px; }
.article-image .castle-ornaments { color:#9f88ad; }
.article-image .castle-corner { filter:none; }
.project-hero,.project-award { padding:13px;background:#faf7fc;border-radius:13px;margin-bottom:20px; }
.project-hero img,.project-award img { position:relative;z-index:1;background:white;margin:auto; }
.project-hero .castle-ornaments,.project-award .castle-ornaments { color:#a48aaa; }
.project-hero .castle-corner,.project-award .castle-corner { filter:none; }
.project-award { width:fit-content;max-width:100%; }
.case-banner { height:340px;padding:13px;background:linear-gradient(145deg,#f6f0f9,#e8dfef); }
.case-banner .framework-placeholder { border-radius:4px;background:transparent; }
.case-banner .castle-ornaments { color:#ac93ad; }
.case-banner .castle-corner { filter:none;width:44px;height:44px; }
.award-card { border:1px solid #d3c3db;padding:20px;border-radius:13px 13px 5px 5px;background:linear-gradient(150deg,#fff,#f9f5fb);box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 5px #eee6f2; }
.award-card h2 { font-family:"Cinzel",Georgia,serif;font-size:17px; }
@media(max-width:800px) {
  .page-heading h1 { font-size:27px; }
  .card-copy h2 { font-size:16px; }
  .card-copy { padding:17px 9px 13px; }
  .contact-strip p { font-size:21px; }
}
@media(max-width:480px) {
  .page-heading h1 { font-size:23px; }
  .card-copy h2 { font-size:17px; }
  .photo-placeholder { box-shadow:0 0 0 4px #fff,0 0 0 5px #d6c8de,0 0 0 8px #f8f4fb,0 0 0 9px #ddd2e3; }
  .home-hero { gap:30px; }
  .contact-strip p { font-size:20px; }
  .case-banner { height:220px; }
}

/* Simple pastel buttons with illustrated castlecore symbols. */
.nav-glyph { display:flex;align-items:center;justify-content:center; }
.nav-glyph>svg { width:25px;height:25px;stroke-width:1.25; }
@media(max-width:480px) { .nav-glyph>svg { width:21px;height:21px; } }

/* Icon-only social links, matching the pale navigation buttons. */
.social-links { display:flex;align-items:center;justify-content:center;gap:16px;padding-bottom:24px; }
.social-links a.social-icon-link {
  position:relative;display:flex;align-items:center;justify-content:center;flex:0 0 42px;
  width:42px;height:42px;padding:0;gap:0;border:1px solid #d8c8e3;border-radius:12px;
  color:#745584;background:radial-gradient(circle at 18% 10%,#fff9,transparent 65%),linear-gradient(145deg,#f2e8f8,#dacce8);
  box-shadow:inset 0 1px 0 #fff,0 4px 12px #80618d18;transition:transform .2s,background .2s,border-color .2s;
}
.social-links a.social-icon-link:hover,.social-links a.social-icon-link:focus-visible {
  color:#61406f;border-color:#c9a8d5;background:radial-gradient(circle at 18% 8%,#fff9,transparent 65%),linear-gradient(145deg,#f1deef,#e2cceb);
  transform:translateY(-2px);
}
.social-tooltip {
  position:absolute;left:50%;top:calc(100% + 8px);transform:translateX(-50%);pointer-events:none;
  color:#715c7d;font-family:"Lora",Georgia,serif;font-size:11px;font-weight:400;line-height:1.5;
  white-space:nowrap;opacity:0;visibility:hidden;transition:opacity .15s;
}
.social-icon-link:hover .social-tooltip,.social-icon-link:focus-visible .social-tooltip { opacity:1;visibility:visible; }
@media(max-width:480px) {
  .social-links { gap:12px; }
  .social-links a.social-icon-link { width:40px;height:40px;flex-basis:40px; }
}

@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}

.cv-links{display:flex;flex-wrap:wrap;gap:18px 26px;margin-top:25px}.portfolio-request{font-family:"Lora",Georgia,serif;font-size:13px;line-height:1.8;color:#78717f;margin-top:17px}.portfolio-request a:hover{color:#60466e}.resume-list{display:grid;gap:24px}.resume-experience-note{line-height:1.8;margin:24px 0}

.home-cv{display:flex;flex-direction:column;align-items:center;text-align:center;padding:14px 16px 30px;margin:0 auto;max-width:700px}.cv-intro{font-family:"Lora",Georgia,serif;font-size:16px;line-height:1.8;color:#62576b}.cv-button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;margin-top:17px;min-height:42px;padding:10px 22px;border:1px solid #d8c8e3;border-radius:12px;color:#745584;background:radial-gradient(circle at 18% 10%,#fff9,transparent 65%),linear-gradient(145deg,#f2e8f8,#dacce8);box-shadow:inset 0 1px 0 #fff,0 4px 12px #80618d18;font-family:"Lora",Georgia,serif;font-size:15px;letter-spacing:0;transition:transform .2s,background .2s,border-color .2s}.cv-button:hover,.cv-button:focus-visible{color:#61406f;border-color:#c9a8d5;background:radial-gradient(circle at 18% 8%,#fff9,transparent 65%),linear-gradient(145deg,#f1deef,#e2cceb);transform:translateY(-2px)}.home-cv .portfolio-request{margin-top:20px;max-width:440px;line-height:1.9}.home-cv .portfolio-request a{border-bottom:1px dotted #c9bbd0;padding-bottom:3px}
.home-cv .portfolio-request{font-size:16px;max-width:520px;color:#62576b}

.cursor-sparkles{position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden}.cursor-sparkle{position:absolute;display:block;line-height:1;font-family:Georgia,serif;pointer-events:none;animation:cursor-twinkle 750ms ease-out forwards;will-change:transform,opacity;text-shadow:0 0 5px #dfcee760}@keyframes cursor-twinkle{0%{opacity:0;transform:translate(-50%,-50%) scale(.35)}18%{opacity:.85;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(calc(-50% + var(--spark-x)),18px) rotate(var(--spark-turn)) scale(.1)}}@media(prefers-reduced-motion:reduce){.cursor-sparkles{display:none}}@media print{.cursor-sparkles{display:none}}

.photo-placeholder.has-portrait{background:#eee6f2}.has-portrait .home-portrait{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center}.photo-placeholder.has-portrait:before,.photo-placeholder.has-portrait:after{display:none}.has-portrait .castle-ornaments{z-index:2}

.about-story{max-width:1040px;margin:0 auto;font-family:"Lora",Georgia,serif;font-size:16px;line-height:1.95;color:#625a6a}.about-story p+p{margin-top:20px}.about-story-row{display:grid;grid-template-columns:minmax(200px,.7fr) minmax(0,1.3fr);gap:clamp(24px,4vw,48px);align-items:center}.about-story-reverse{grid-template-columns:minmax(0,1.3fr) minmax(200px,.7fr)}.about-photo{position:relative;aspect-ratio:4/5;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:linear-gradient(145deg,#f8f3fa,#e9e0ef);border:1px solid #c9bbd0;border-radius:15px 15px 7px 7px;color:#a08bad;box-shadow:inset 0 0 0 5px #fdfbfe,inset 0 0 0 6px #e2d7e8}.about-photo>span:not(.castle-ornaments){font-size:12px}.about-work-copy{max-width:740px;margin:44px auto}.about-story ul{margin:14px 0 20px;padding-left:24px}.about-story li{padding-left:4px}.about-story li::marker{color:#a78bb7}.about-story a{color:#765487;text-decoration:underline;text-decoration-color:#c9b5d4;text-underline-offset:4px}.about-story a:hover{color:#493451}@media(max-width:700px){.about-story-row,.about-story-reverse{grid-template-columns:minmax(0,1fr);gap:24px}.about-photo{width:min(100%,280px);justify-self:center}.about-story-reverse .about-photo{grid-row:1}.about-work-copy{margin:30px auto}.about-story{font-size:16px;line-height:1.85}}

.about-flourish{display:flex;justify-content:center;margin:36px auto;color:#af98be}.about-flourish svg{width:220px;max-width:75%;height:32px;stroke:currentColor;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.about-work-copy{margin:0 auto}.about-hobbies{max-width:740px;margin:0 auto}.about-photo-gallery{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin:36px auto 0}.about-photo-gallery .about-photo{width:100%;aspect-ratio:4/5}@media(max-width:600px){.about-photo-gallery{gap:12px}.about-photo-gallery .about-photo{min-height:130px}.about-photo-gallery .about-photo>span:not(.castle-ornaments){font-size:10px;text-align:center;padding:0 8px}.about-flourish{margin:28px auto}}@media(max-width:380px){.about-photo-gallery{grid-template-columns:1fr}.about-photo-gallery .about-photo{max-width:260px}}
.about-story strong{font-weight:600;color:#45384f}

.about-photo{background:radial-gradient(ellipse at 50% 38%,#fffafc 0%,#f1eaf5 55%,#e3dbe9 100%);gap:8px;overflow:hidden}.castle-photo-emblem{width:60%;max-width:170px;height:auto;flex-shrink:0;color:#9b87ab;filter:drop-shadow(0 1px 0 #fff)}.emblem-swords{color:#a2a5b4}.emblem-rose{color:#aa8da9}.about-photo>span:not(.castle-ornaments){color:#9985a5;font-family:"Cinzel",Georgia,serif;letter-spacing:.07em;font-size:10px}.about-photo-gallery .castle-photo-emblem{width:65%}@media(max-width:600px){.about-photo-gallery .castle-photo-emblem{width:75%}.about-photo-gallery .about-photo{gap:0}.about-photo-gallery .about-photo>span:not(.castle-ornaments){font-size:8px;letter-spacing:.02em}}

.about-sword-divider{display:flex;align-items:center;gap:20px;margin:28px auto}.about-sword-divider .castle-photo-emblem{width:90px;max-width:90px;height:100px;stroke:none;flex-shrink:0}.flourish-line{height:1px;width:110px;max-width:20%;background:linear-gradient(90deg,transparent,#c9bbd0)}.flourish-line:last-child{transform:rotate(180deg)}.about-photo{background:linear-gradient(145deg,#f8f3fa,#e9e0ef);gap:16px}.about-photo>span:not(.castle-ornaments){font-family:"Lora",Georgia,serif;font-size:12px;letter-spacing:0;color:#a08bad}.about-photo-gallery .about-photo{gap:16px}@media(max-width:600px){.about-photo-gallery .about-photo>span:not(.castle-ornaments){font-size:10px}.about-sword-divider{gap:12px}.about-sword-divider .castle-photo-emblem{width:76px;height:85px}}

.about-horizontal-divider{margin:30px auto;line-height:0}.about-horizontal-divider svg{width:300px;max-width:85%;height:40px;stroke:none;color:#b2a0bc}.about-horizontal-divider svg g{stroke:currentColor}@media(max-width:600px){.about-horizontal-divider{margin:24px auto}.about-horizontal-divider svg{width:250px;height:34px}}

.about-photo.has-gallery-photo{padding:6px}.has-gallery-photo>img{width:100%;height:100%;object-fit:cover;object-position:center;border-radius:9px 9px 3px 3px;min-height:0}.has-gallery-photo .castle-ornaments{z-index:2;pointer-events:none}

.about-bye{text-align:center;font-family:"Cinzel",Georgia,serif;font-size:25px;color:#80678e;margin-top:30px!important;letter-spacing:.04em}

.about-work-copy,.about-hobbies{max-width:none;width:100%;margin-inline:0}.about-photo-gallery{max-width:780px;width:100%;gap:20px}.about-story .about-photo{border-color:#b6bac5;box-shadow:inset 0 0 0 5px #fafbfc,inset 0 0 0 6px #d8dbe2;background:#eef0f4}.about-story .about-photo::after{border-color:#d8dce4b3}.about-story .about-photo .castle-ornaments{color:#d7dce6}.about-story .about-photo .corner-jewel{fill:#c3cad7;stroke:#edf0f6}.about-story .about-photo .castle-crest{display:none}@media(max-width:600px){.about-photo-gallery{gap:12px;max-width:600px}}@media(max-width:380px){.about-photo-gallery{max-width:260px}}

.about-story-row,.about-work-copy,.about-hobbies{width:100%;max-width:740px;margin-inline:auto}.about-story-row{grid-template-columns:minmax(180px,.8fr) minmax(0,1.2fr);gap:30px}@media(max-width:700px){.about-story-row{grid-template-columns:minmax(0,1fr);gap:24px}}

.education-page{max-width:820px;margin:0 auto;font-family:"Lora",Georgia,serif}.education-timeline{list-style:none;margin:0;padding:0 0 0 52px;position:relative}.education-timeline:before{content:'';position:absolute;left:17px;top:18px;bottom:22px;width:1px;background:linear-gradient(#d4cadb,#aeb6c6 85%,transparent)}.education-milestone{position:relative;padding:0 0 45px 18px}.education-milestone:last-child{padding-bottom:8px}.education-marker{position:absolute;left:-52px;top:0;width:36px;height:38px;display:flex;align-items:center;justify-content:center;background:linear-gradient(145deg,#faf6fd,#e7e1ee);border:1px solid #c6bfce;border-radius:10px;color:#8e7d9e;box-shadow:inset 0 1px 0 white}.education-marker svg{width:23px;height:23px;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}.education-date{font-size:12px;letter-spacing:.04em;color:#8e7d9e;margin-bottom:10px}.education-milestone h2{font-family:"Cinzel",Georgia,serif;font-size:20px;line-height:1.5;font-weight:500;color:#4d4059}.education-degree{font-size:16px;line-height:1.8;margin-top:10px;color:#62566c}.education-note{font-size:13px;color:#8a8192;margin-top:6px}.education-description,.education-dissertation{font-size:15px;line-height:1.9;color:#706777;margin-top:18px}.education-dissertation strong{font-weight:600;color:#584a63}.education-skills{display:flex;flex-wrap:wrap;gap:9px;list-style:none;padding:0;margin:18px 0 0}.education-skills li{font-size:11px;line-height:1.5;border:1px solid #e0d8e7;border-radius:7px;padding:6px 10px;color:#80698e;background:#faf7fc}.education-community h2{text-align:center;font-family:"Cinzel",Georgia,serif;font-size:21px;font-weight:500;margin:20px 0 28px}.education-community .community-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.education-community .community-card{display:flex;align-items:center;justify-content:center;padding:12px;border:1px solid #d6d1dc;border-radius:12px;min-height:110px}.education-community .community-card img{max-height:110px;width:100%;object-fit:contain}@media(max-width:600px){.education-timeline{padding-left:38px}.education-marker{left:-38px;width:30px;height:34px}.education-timeline:before{left:14px}.education-milestone{padding-left:12px}.education-milestone h2{font-size:17px}.education-degree{font-size:15px}.education-community .community-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}}

.education-milestone h2,.education-community h2{font-weight:700;color:#50355f}.education-degree{color:#685174;font-weight:500}

.recognition-timeline-page{max-width:820px;margin:0 auto}.recognition-year+.recognition-year{margin-top:34px}.recognition-year-heading{font-family:"Cinzel",Georgia,serif;font-size:24px;font-weight:700;color:#50355f;margin-bottom:23px}.recognition-kind{display:block;font-family:"Lora",Georgia,serif;font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:#8e7d9e;margin-bottom:12px}.recognition-milestone .press-card{padding:0;background:none;border:0;box-shadow:none;display:flex;flex-direction:column;align-items:flex-start;gap:12px}.recognition-milestone .press-card strong{font-family:"Cinzel",Georgia,serif;font-size:18px;line-height:1.6;font-weight:600;color:#50355f}.recognition-milestone .press-year{font-size:12px;color:#8a8192}.recognition-milestone .press-link{font-family:"Lora",Georgia,serif;font-size:13px;color:#765487;text-decoration:underline;text-underline-offset:4px}.recognition-award-detail,.recognition-milestone .press-card p{font-family:"Lora",Georgia,serif;font-size:14px;line-height:1.8;color:#706777}.recognition-award-detail{margin-top:13px}.recognition-pending{font-family:"Lora",Georgia,serif;color:#8a8192;padding-top:7px;font-size:14px}

.about-story-continuation{max-width:740px;width:100%;margin:24px auto 0}.about-story-row .about-photo{align-self:center;aspect-ratio:4/5;height:auto}.education-community .community-card{position:relative;border:1px solid #b6bac5;padding:8px;border-radius:9px 9px 3px 3px;box-shadow:inset 0 0 0 3px #fafbfc,inset 0 0 0 4px #d8dbe2;min-height:130px}.education-community .community-card::after{border-color:#d8dce4b3}.education-community .castle-ornaments{color:#d7dce6}.education-community .corner-jewel{fill:#c3cad7;stroke:#edf0f6}.education-community .castle-crest{display:none}.education-community .castle-corner{width:25px;height:25px}.education-community .community-card img{padding:8px;max-height:120px}

/* Quiet ambient light along the page edges. */
body{background:#fff;isolation:isolate}body::before{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse 28% 65% at 0% 24%,rgba(214,191,235,.23),transparent 78%),radial-gradient(ellipse 25% 68% at 100% 72%,rgba(192,201,221,.23),transparent 78%),radial-gradient(ellipse 38% 28% at 85% 0%,rgba(227,213,240,.13),transparent 80%)}@media(max-width:600px){body::before{background:radial-gradient(ellipse 28% 70% at 0% 30%,rgba(214,191,235,.16),transparent 80%),radial-gradient(ellipse 28% 70% at 100% 70%,rgba(192,201,221,.17),transparent 80%)}}@media print{body::before{display:none}}

.education-community .community-grid{align-items:center}.education-community .community-card{padding:0;min-height:0;height:auto;display:block;background:transparent;box-shadow:none}.education-community .community-card img{display:block;width:100%;height:auto;max-height:none;padding:0;object-fit:initial}.education-community .community-card::after{inset:4px}

body::before{z-index:0;background:radial-gradient(ellipse 32% 75% at -5% 25%,rgba(202,170,229,.42),transparent 82%),radial-gradient(ellipse 30% 80% at 105% 70%,rgba(174,187,213,.38),transparent 82%),radial-gradient(ellipse 48% 30% at 75% -10%,rgba(218,198,235,.24),transparent 85%)}#root{position:relative;z-index:1;background:transparent}@media(max-width:600px){body::before{background:radial-gradient(ellipse 35% 80% at -8% 30%,rgba(202,170,229,.28),transparent 82%),radial-gradient(ellipse 35% 80% at 108% 70%,rgba(174,187,213,.27),transparent 82%)}}

.site-header{position:relative}.theme-toggle{position:absolute;right:0;top:24px;display:inline-flex;align-items:center;gap:8px;border:1px solid #d8c8e3;border-radius:12px;background:linear-gradient(145deg,#f2e8f8,#dacce8);color:#745584;padding:9px 12px;font-family:"Lora",Georgia,serif;font-size:12px;z-index:2}.theme-toggle:hover{border-color:#ad8dbe}
html[data-theme="night"]{color-scheme:dark;background:#191620;--ink:#eee8f3;--muted:#b9aec4;--purple:#c9afd9;--line:#494052;--paper:#211c2a;--frame-silver:#61576e;--frame-deep:#95859f;--frame-gold:#bdb5cc;--frame-paper:#27212f}
html[data-theme="night"] body{background:#191620;color:#e5ddeb}html[data-theme="night"] body::before{background:radial-gradient(ellipse 34% 80% at -5% 25%,#79539842,transparent 82%),radial-gradient(ellipse 32% 80% at 105% 70%,#7a8aa838,transparent 82%)}
html[data-theme="night"] .brand-image{filter:brightness(0) invert(1);opacity:.94}
html[data-theme="night"] :is(.bio,.about-story,.education-description,.education-dissertation,.recognition-award-detail,.recognition-milestone .press-card p,.project-description,.project-meta,.contributions,.article-card p,.card-copy p,.cv-intro,.home-cv .portfolio-request,.resume-experience-note){color:#c8bed2}
html[data-theme="night"] :is(h1,h2,h3,.about-story strong,.education-milestone h2,.education-community h2,.recognition-year-heading,.recognition-milestone .press-card strong,.education-dissertation strong){color:#eee3f7}
html[data-theme="night"] :is(.brand-subtitle,.site-footer,.education-date,.education-note,.education-degree,.recognition-kind,.press-year,.eyebrow,.recognition-pending){color:#bba8cc}
html[data-theme="night"] :is(.nav-icon,.social-links a.social-icon-link,.cv-button,.theme-toggle,.education-marker){background:linear-gradient(145deg,#3c304a,#302638);border-color:#655271;color:#d1b5e3;box-shadow:inset 0 1px 0 #ffffff12,0 4px 12px #0002}
html[data-theme="night"] :is(.nav-link:hover .nav-icon,.nav-link.active .nav-icon,.social-links a.social-icon-link:hover,.cv-button:hover,.theme-toggle:hover){background:linear-gradient(145deg,#51405f,#3b2e47);border-color:#9d7bb2;color:#f0dafa}
html[data-theme="night"] :is(.case-card,.project-card,.award-card){background:linear-gradient(145deg,#28222f,#211c28);border-color:#61536d;box-shadow:inset 0 0 0 3px #28222f,inset 0 0 0 4px #44374e}
html[data-theme="night"] :is(.nav-tooltip,.social-tooltip){background:#352a40;color:#eee1f5;border-color:#665573}
html[data-theme="night"] :is(.text-link,.about-story a,.press-link,.about-bye){color:#d2b2e5}
html[data-theme="night"] .tabs a{color:#b8a2c9}html[data-theme="night"] .tabs a.selected{color:#f1dffa;background:#9c72ba30}
html[data-theme="night"] .about-story .about-photo{background:#27222f;border-color:#777180;box-shadow:inset 0 0 0 5px #27222f,inset 0 0 0 6px #655e70}
html[data-theme="night"] .education-community .community-card{background:transparent;box-shadow:none;border-color:#777180}
html[data-theme="night"] .about-flourish svg{color:#b9a2c9}
@media(max-width:600px){.theme-toggle{top:8px;padding:7px 9px;gap:5px;font-size:10px}.theme-toggle svg{width:15px;height:15px}}@media print{.theme-toggle{display:none}}

/* Theme surfaces and typography across detail pages. */
html[data-theme="night"] :is(.pending-content,.empty-section,.project-meta dt,.project-meta dd,.contributions li,.lead,.article-card,.resume-list,.press-card,.recognition-detail,.year,.back-link,.card-copy,.project-actions){color:#c8bed2}
html[data-theme="night"] :is(.article-card h3,.resume-list strong,.award-card h2,.project-meta dt,.contributions h2){color:#eee3f7}
html[data-theme="night"] :is(.case-cover,.case-banner,.project-cover,.project-hero,.article-image,.project-award){background-color:#302737;border-color:#756381}
html[data-theme="night"] :is(.case-cover,.case-banner){background-image:linear-gradient(140deg,#3a2d46,#25202e)}
html[data-theme="night"] :is(.cover-arrow,.award-icon){background:#44334f;color:#dcc3ec;border-color:#766080}
html[data-theme="night"] :is(.cover-index,.project-cover-fallback){color:#d7c4e5}
html[data-theme="night"] :is(.chip,.chips .chip,.education-skills li){background:#362b41!important;color:#d6bfE6!important;border-color:#5e4d6d!important}
html[data-theme="night"] :is(.project-meta>div,.recognition-row,.case-pagination,.article-card,.award-card,.press-card){border-color:#51445d}
html[data-theme="night"] .resume-list .press-card{background:#28222f;border:1px solid #51445d;border-radius:12px;padding:20px}
html[data-theme="night"] .castle-frame::after{border-color:#c2b5cf66}
html[data-theme="night"] .castle-ornaments{color:#c7c7d8}html[data-theme="night"] .corner-jewel{fill:#a4a6bc;stroke:#e0dfea}
html[data-theme="night"] .education-timeline:before{background:linear-gradient(#756481,#9295ae 85%,transparent)}
html[data-theme="night"] :is(.social-tooltip,.nav-tooltip){box-shadow:0 5px 18px #0004}
html[data-theme="night"] .project-actions a:hover,html[data-theme="night"] .about-story a:hover{color:#f1ddff}
html[data-theme="night"] .skip-link{background:#34263f;color:#f1ddff}
html[data-theme="night"] ::selection{background:#8864a2;color:#fff}

.theme-toggle{width:38px;height:38px;padding:0;justify-content:center;gap:0}@media(max-width:600px){.theme-toggle{width:32px;height:32px;padding:0}}

@keyframes cursor-twinkle{0%{opacity:0;transform:translate(-50%,-50%) scale(.35)}18%{opacity:.9;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(calc(-50% + var(--spark-x)),var(--spark-y,18px)) rotate(var(--spark-turn)) scale(.1)}}html[data-theme="night"] .cursor-sparkle{text-shadow:0 0 7px #d7bcfa80}

/* Explicit page surfaces prevent inherited host styles from mixing themes. */
html[data-theme="day"],html[data-theme="day"] body{background:#fff!important;color:#322c3b!important;color-scheme:light}
html[data-theme="night"],html[data-theme="night"] body{background:#191620!important;color:#e5ddeb!important;color-scheme:dark}
html[data-theme] #root{background:transparent!important;min-height:100vh}
html[data-theme="day"] .brand-image{filter:brightness(0)!important;opacity:1!important}
html[data-theme="night"] .brand-image{filter:brightness(0) invert(1)!important;opacity:1!important}
html[data-theme="night"] .original-about-copy,html[data-theme="night"] .original-about-copy p,html[data-theme="night"] .original-about-copy p:first-child{color:#d3c8dd!important}
html[data-theme="night"] .original-about-copy strong{color:#f0e4fa!important}
html[data-theme="day"] .original-about-copy,html[data-theme="day"] .original-about-copy p{color:#625a6a!important}
html[data-theme="day"] .original-about-copy strong{color:#45384f!important}
.sidebar-theme{margin-top:48px;display:flex;justify-content:flex-start}.sidebar-theme .theme-toggle{position:static;top:auto;right:auto;width:44px;height:44px;border-radius:12px;flex-shrink:0}.sidebar-theme .theme-toggle svg{width:21px;height:21px}
@media(max-width:800px){.sidebar-theme{margin-top:40px}.sidebar-theme .theme-toggle{width:40px;height:40px}}@media(max-width:480px){.sidebar-theme{margin-top:36px}.sidebar-theme .theme-toggle{width:34px;height:36px;border-radius:9px}.sidebar-theme .theme-toggle svg{width:19px;height:19px}}


.site-frame[data-theme="night"]{color-scheme:dark;background:#191620;--ink:#eee8f3;--muted:#b9aec4;--purple:#c9afd9;--line:#494052;--paper:#211c2a;--frame-silver:#61576e;--frame-deep:#95859f;--frame-gold:#bdb5cc;--frame-paper:#27212f}

 .site-frame[data-theme="night"]{background:#191620;color:#e5ddeb}
 .site-frame[data-theme="night"]::before{background:radial-gradient(ellipse 34% 80% at -5% 25%,#79539842,transparent 82%),radial-gradient(ellipse 32% 80% at 105% 70%,#7a8aa838,transparent 82%)}

.site-frame[data-theme="night"] .brand-image{filter:brightness(0) invert(1);opacity:.94}

.site-frame[data-theme="night"] :is(.bio,.about-story,.education-description,.education-dissertation,.recognition-award-detail,.recognition-milestone .press-card p,.project-description,.project-meta,.contributions,.article-card p,.card-copy p,.cv-intro,.home-cv .portfolio-request,.resume-experience-note){color:#c8bed2}

.site-frame[data-theme="night"] :is(h1,h2,h3,.about-story strong,.education-milestone h2,.education-community h2,.recognition-year-heading,.recognition-milestone .press-card strong,.education-dissertation strong){color:#eee3f7}

.site-frame[data-theme="night"] :is(.brand-subtitle,.site-footer,.education-date,.education-note,.education-degree,.recognition-kind,.press-year,.eyebrow,.recognition-pending){color:#bba8cc}

.site-frame[data-theme="night"] :is(.nav-icon,.social-links a.social-icon-link,.cv-button,.theme-toggle,.education-marker){background:linear-gradient(145deg,#3c304a,#302638);border-color:#655271;color:#d1b5e3;box-shadow:inset 0 1px 0 #ffffff12,0 4px 12px #0002}

.site-frame[data-theme="night"] :is(.nav-link:hover .nav-icon,.nav-link.active .nav-icon,.social-links a.social-icon-link:hover,.cv-button:hover,.theme-toggle:hover){background:linear-gradient(145deg,#51405f,#3b2e47);border-color:#9d7bb2;color:#f0dafa}

.site-frame[data-theme="night"] :is(.case-card,.project-card,.award-card){background:linear-gradient(145deg,#28222f,#211c28);border-color:#61536d;box-shadow:inset 0 0 0 3px #28222f,inset 0 0 0 4px #44374e}

.site-frame[data-theme="night"] :is(.nav-tooltip,.social-tooltip){background:#352a40;color:#eee1f5;border-color:#665573}

.site-frame[data-theme="night"] :is(.text-link,.about-story a,.press-link,.about-bye){color:#d2b2e5}

.site-frame[data-theme="night"] .tabs a{color:#b8a2c9}
.site-frame[data-theme="night"] .tabs a.selected{color:#f1dffa;background:#9c72ba30}

.site-frame[data-theme="night"] .about-story .about-photo{background:#27222f;border-color:#777180;box-shadow:inset 0 0 0 5px #27222f,inset 0 0 0 6px #655e70}

.site-frame[data-theme="night"] .education-community .community-card{background:transparent;box-shadow:none;border-color:#777180}

.site-frame[data-theme="night"] .about-flourish svg{color:#b9a2c9}


/* Theme surfaces and typography across detail pages. */
.site-frame[data-theme="night"] :is(.pending-content,.empty-section,.project-meta dt,.project-meta dd,.contributions li,.lead,.article-card,.resume-list,.press-card,.recognition-detail,.year,.back-link,.card-copy,.project-actions){color:#c8bed2}

.site-frame[data-theme="night"] :is(.article-card h3,.resume-list strong,.award-card h2,.project-meta dt,.contributions h2){color:#eee3f7}

.site-frame[data-theme="night"] :is(.case-cover,.case-banner,.project-cover,.project-hero,.article-image,.project-award){background-color:#302737;border-color:#756381}

.site-frame[data-theme="night"] :is(.case-cover,.case-banner){background-image:linear-gradient(140deg,#3a2d46,#25202e)}

.site-frame[data-theme="night"] :is(.cover-arrow,.award-icon){background:#44334f;color:#dcc3ec;border-color:#766080}

.site-frame[data-theme="night"] :is(.cover-index,.project-cover-fallback){color:#d7c4e5}

.site-frame[data-theme="night"] :is(.chip,.chips .chip,.education-skills li){background:#362b41!important;color:#d6bfE6!important;border-color:#5e4d6d!important}

.site-frame[data-theme="night"] :is(.project-meta>div,.recognition-row,.case-pagination,.article-card,.award-card,.press-card){border-color:#51445d}

.site-frame[data-theme="night"] .resume-list .press-card{background:#28222f;border:1px solid #51445d;border-radius:12px;padding:20px}

.site-frame[data-theme="night"] .castle-frame::after{border-color:#c2b5cf66}

.site-frame[data-theme="night"] .castle-ornaments{color:#c7c7d8}
.site-frame[data-theme="night"] .corner-jewel{fill:#a4a6bc;stroke:#e0dfea}

.site-frame[data-theme="night"] .education-timeline:before{background:linear-gradient(#756481,#9295ae 85%,transparent)}

.site-frame[data-theme="night"] :is(.social-tooltip,.nav-tooltip){box-shadow:0 5px 18px #0004}

.site-frame[data-theme="night"] .project-actions a:hover,.site-frame[data-theme="night"] .about-story a:hover{color:#f1ddff}

.site-frame[data-theme="night"] .skip-link{background:#34263f;color:#f1ddff}

.site-frame[data-theme="night"] ::selection{background:#8864a2;color:#fff}
.site-frame[data-theme="night"] .cursor-sparkle{text-shadow:0 0 7px #d7bcfa80}


/* Explicit page surfaces prevent inherited host styles from mixing themes. */
.site-frame[data-theme="day"], .site-frame[data-theme="day"]{background:#fff!important;color:#322c3b!important;color-scheme:light}

.site-frame[data-theme="night"], .site-frame[data-theme="night"]{background:#191620!important;color:#e5ddeb!important;color-scheme:dark}

.site-frame[data-theme="day"] .brand-image{filter:brightness(0)!important;opacity:1!important}

.site-frame[data-theme="night"] .brand-image{filter:brightness(0) invert(1)!important;opacity:1!important}

.site-frame[data-theme="night"] .original-about-copy,.site-frame[data-theme="night"] .original-about-copy p,.site-frame[data-theme="night"] .original-about-copy p:first-child{color:#d3c8dd!important}

.site-frame[data-theme="night"] .original-about-copy strong{color:#f0e4fa!important}

.site-frame[data-theme="day"] .original-about-copy,.site-frame[data-theme="day"] .original-about-copy p{color:#625a6a!important}

.site-frame[data-theme="day"] .original-about-copy strong{color:#45384f!important}
.site-frame[data-theme="night"]{background:#191620!important;color:#e5ddeb!important;min-height:100vh}.site-frame[data-theme="day"]{background:#fff!important;color:#322c3b!important;min-height:100vh}
.site-frame[data-theme="night"] .brand-image{filter:brightness(0) invert(1)!important}.site-frame[data-theme="day"] .brand-image{filter:brightness(0)!important}

/* Both custom palettes are authored explicitly; disable browser auto-darkening. */
:root,html[data-theme],html[data-theme] body,.site-frame[data-theme]{color-scheme:only light!important}
.site-frame[data-theme="day"]{--ink:#322c3b;--muted:#78717f;--purple:#736081;--line:#ded8e2;--paper:#fff;background-color:#fff!important}
.site-frame[data-theme="night"]{--ink:#eee8f3;--muted:#b9aec4;--purple:#c9afd9;--line:#494052;--paper:#211c2a;background-color:#191620!important}
.brand-image,.home-portrait,.about-photo img{color-scheme:only light!important;forced-color-adjust:none}

.game-jam-list .article-card{grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);align-items:start}.game-jam-list .article-image{width:100%;max-width:none}.jam-meta{font-family:"Lora",Georgia,serif;font-size:13px;line-height:1.8;margin:18px 0}.jam-meta>div{display:grid;grid-template-columns:105px minmax(0,1fr);gap:12px;margin-bottom:7px}.jam-meta dt{font-weight:600}.jam-meta dd{margin:0;color:inherit}.jam-contributions{font-size:13px;line-height:1.8;padding-left:19px;margin:18px 0}.game-jam-list .project-actions{flex-wrap:wrap;gap:16px}.game-jam-list .article-card+.article-card{margin-top:36px}@media(max-width:700px){.game-jam-list .article-card{grid-template-columns:minmax(0,1fr)}.game-jam-list .article-image{grid-row:1;max-width:340px}.jam-meta>div{grid-template-columns:90px minmax(0,1fr)}}

.article-read-button{margin-top:18px;font-size:13px;min-height:38px;padding:9px 16px}.article-read-button:disabled{opacity:.6;cursor:default;transform:none}

.game-jam-list .article-card{grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:30px;align-items:start}.jam-media{min-width:0}.game-jam-list .jam-media .article-image{width:100%;max-width:none}.jam-link-buttons{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.jam-link-buttons .cv-button{margin:0;min-height:38px;padding:9px 13px;font-size:11px;gap:8px}.jam-information{min-width:0}.jam-information h3{margin-top:9px}.jam-information>p{margin-top:12px}@media(max-width:700px){.game-jam-list .article-card{grid-template-columns:minmax(0,1fr);gap:24px}.jam-media{width:100%;max-width:380px}.jam-link-buttons{gap:9px}.jam-link-buttons .cv-button{font-size:11px}}

.game-jam-list .article-card{grid-template-columns:minmax(0,.75fr) minmax(0,1.65fr)}.jam-media{max-width:280px;width:100%;justify-self:center}.jam-link-buttons{justify-content:center}.jam-information h3{font-weight:700}.jam-award{display:flex;justify-content:center;margin:22px auto;max-width:280px}.jam-award img{width:auto;max-width:100%;max-height:170px;object-fit:contain}@media(max-width:700px){.game-jam-list .article-card{grid-template-columns:minmax(0,1fr)}.jam-media{max-width:250px}.jam-award{max-width:240px}}

.editorial-article{grid-template-columns:minmax(0,.75fr) minmax(0,1.65fr);gap:30px;align-items:start}.article-media{width:100%;max-width:280px;min-width:0;justify-self:center}.editorial-article .article-image{width:100%;max-width:none}.article-link-buttons{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin-top:14px}.article-link-buttons .article-read-button{margin:0;min-height:38px;padding:9px 13px;font-family:"Lora",Georgia,serif;font-size:11px;gap:8px}.article-information{min-width:0}.editorial-article h3{font-family:"Cinzel",Georgia,serif;font-weight:700;margin-top:9px}.editorial-article p{font-family:"Lora",Georgia,serif;font-size:16px;line-height:1.8;margin-top:12px}@media(max-width:700px){.editorial-article{grid-template-columns:minmax(0,1fr);gap:24px}.article-media{max-width:250px}}

.castle-crest{display:none!important}.jam-award.castle-frame{width:fit-content;max-width:280px;padding:5px;border:1px solid #b6bac5;border-radius:9px 9px 4px 4px;box-shadow:inset 0 0 0 2px #fff;background:transparent}.jam-award.castle-frame img{display:block;border-radius:4px;max-height:160px}.jam-award .castle-ornaments{color:#d7dce6}.jam-award .castle-corner{width:21px;height:21px}.jam-award .corner-jewel{fill:#c3cad7;stroke:#edf0f6}.site-frame[data-theme="night"] .jam-award.castle-frame{border-color:#80758d;box-shadow:inset 0 0 0 2px #302737}@media(max-width:700px){.jam-award.castle-frame{max-width:240px}}

.jam-awards{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:16px}.jam-awards .jam-award{margin:20px 0;max-width:230px}.jam-awards:empty{display:none}

.other-work-list{display:flex;flex-direction:column;gap:48px}.other-work-item{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,.75fr);gap:24px 30px;align-items:start}.other-work-copy{min-width:0}.other-work-copy h3{font-family:"Cinzel",Georgia,serif;font-size:18px;font-weight:700;line-height:1.8;margin-top:9px}.other-work-copy p{font-family:"Lora",Georgia,serif;font-size:16px;line-height:1.8;color:#706777;margin-top:12px}.other-work-copy p.other-status{font-size:13px;color:#9985a5}.other-work-media{width:100%;max-width:280px;justify-self:center}.other-placeholder{position:relative;aspect-ratio:4/3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:13px;background:linear-gradient(145deg,#f9f6fc,#e8e2ee);border-color:#b6bac5;color:#9b89aa;box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 5px #d8dbe2}.other-placeholder>span:not(.castle-ornaments){font-family:"Lora",Georgia,serif;font-size:11px;text-align:center;padding:0 10px}.other-placeholder .castle-ornaments{color:#cbd0dc}.other-placeholder .corner-jewel{fill:#c3cad7;stroke:#edf0f6}.other-photo-gallery{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;width:100%;max-width:780px;margin:4px auto 0}.other-photo-gallery .other-placeholder{aspect-ratio:4/5}.site-frame[data-theme="night"] .other-work-copy p{color:#c8bed2}.site-frame[data-theme="night"] .other-work-copy h3{color:#eee3f7}.site-frame[data-theme="night"] .other-placeholder{background:linear-gradient(145deg,#342b3e,#26212f);border-color:#80758d;box-shadow:inset 0 0 0 4px #27222f,inset 0 0 0 5px #655e70;color:#bdabc9}@media(max-width:700px){.other-work-item{grid-template-columns:minmax(0,1fr)}.other-work-media{max-width:250px}.other-photo-gallery{gap:10px}.other-photo-gallery .castle-corner{width:23px;height:23px}.other-photo-gallery .other-placeholder>span:not(.castle-ornaments){font-size:9px}.other-photo-gallery .other-placeholder>svg{width:22px;height:22px}}

.other-work-item{grid-template-columns:minmax(0,.75fr) minmax(0,1.65fr)}.other-work-media{grid-column:1;grid-row:1}.other-work-copy{grid-column:2;grid-row:1}.other-photo-gallery{grid-template-columns:repeat(5,minmax(0,1fr));max-width:none;gap:12px}.other-photo-gallery .other-placeholder{aspect-ratio:16/10;gap:8px}.other-photo-gallery .other-placeholder>svg{width:23px;height:23px}.other-photo-gallery .other-placeholder>span:not(.castle-ornaments){font-size:9px}.other-photo-gallery .castle-corner{width:21px;height:21px}@media(max-width:700px){.other-work-item{grid-template-columns:minmax(0,1fr)}.other-work-media{grid-column:1;grid-row:1}.other-work-copy{grid-column:1;grid-row:2}.other-photo-gallery{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.other-photo-gallery>div:last-child{grid-column:1/-1;width:calc(50% - 5px);justify-self:center}}

.recognition-section-label,.education-community h2.recognition-section-label{font-family:"Cinzel",Georgia,serif;font-size:21px;font-weight:700;text-align:center;line-height:1.6;padding:12px 18px;margin:0 auto 30px;background:linear-gradient(90deg,transparent,#eee5f580,transparent);border-radius:9px;color:#50355f}.recognition-program-placeholder{font-family:"Lora",Georgia,serif;font-size:13px;line-height:1.8;color:#8a8192;margin:20px 0 0 70px}.recognition-sections .about-flourish{margin:32px auto}.site-frame[data-theme="night"] .recognition-section-label{color:#eee3f7;background:linear-gradient(90deg,transparent,#71538630,transparent)}.site-frame[data-theme="night"] .recognition-program-placeholder{color:#bba8cc}@media(max-width:600px){.recognition-section-label{font-size:17px}.recognition-program-placeholder{margin-left:50px}}

.recognition-community-intro,.ambassador-extra>p{font-family:"Lora",Georgia,serif;font-size:15px;line-height:1.9;color:#706777;margin:0 auto 25px}.ambassador-extra{margin:20px 0 28px 70px}.ambassador-photos{display:flex;align-items:center;justify-content:center;gap:20px;flex-wrap:wrap}.ambassador-photos .community-card{width:150px;border-color:#b6bac5;padding:0;background:transparent}.ambassador-photos .community-card img{display:block;width:100%;height:auto}.ambassador-photos .castle-ornaments{color:#d7dce6}.ambassador-event-photo{max-width:350px;border-color:#b6bac5;padding:5px;box-shadow:inset 0 0 0 2px #eef0f5}.ambassador-event-photo img{width:100%;height:auto;border-radius:4px}.community-events-gallery{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.community-events-gallery .other-placeholder{aspect-ratio:4/3}.site-frame[data-theme="night"] :is(.recognition-community-intro,.ambassador-extra>p){color:#c8bed2}@media(max-width:600px){.ambassador-extra{margin-left:0}.ambassador-photos{gap:14px}.community-events-gallery{gap:10px}.community-events-gallery .other-placeholder>span:not(.castle-ornaments){font-size:9px}.community-events-gallery .castle-corner{width:20px;height:20px}}

.ambassador-badge{width:180px;max-width:100%;margin:18px auto 28px;padding:0;border-color:#b6bac5}.ambassador-badge img{width:100%;height:auto;display:block}.ambassador-badge .castle-ornaments,.community-event-image .castle-ornaments{color:#d7dce6}.ambassador-event-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:28px;align-items:center;margin:26px 0 38px}.ambassador-event-row p,.women-tech-entry p{font-family:"Lora",Georgia,serif;font-size:15px;line-height:1.9;color:#706777}.women-tech-entry h3{font-family:"Cinzel",Georgia,serif;font-weight:700;font-size:19px;color:#50355f;margin:25px 0 18px}.women-tech-entry p+p{margin-top:16px}.community-event-image{aspect-ratio:4/3;padding:5px;border-color:#b6bac5}.community-event-image img{width:100%;height:100%;object-fit:cover;border-radius:4px}.site-frame[data-theme="night"] :is(.ambassador-event-row p,.women-tech-entry p){color:#c8bed2}.site-frame[data-theme="night"] .women-tech-entry h3{color:#eee3f7}@media(max-width:600px){.ambassador-event-row{grid-template-columns:minmax(0,1fr);gap:20px}.ambassador-event-photo{justify-self:center}.community-events-gallery{grid-template-columns:minmax(0,1fr);max-width:360px;margin:auto}}

.recognition-entry-content{min-width:0}.recognition-milestone .press-card .ambassador-badge{margin:5px 0 10px;align-self:flex-start}.women-tech-entry.education-timeline{margin-top:32px}.women-tech-entry .press-card>strong{font-family:"Cinzel",Georgia,serif;font-size:18px;font-weight:600;line-height:1.6;color:#50355f}.women-tech-entry .press-card p{margin:0;font-size:15px;line-height:1.9}.site-frame[data-theme="night"] .women-tech-entry .press-card>strong{color:#eee3f7}

/* Consistent silver ornaments on photographic and badge frames. */
.castle-ornaments{color:#d7dce6}.castle-corner .corner-jewel{fill:#c3cad7;stroke:#edf0f6}.recognition-sections .education-community .community-grid{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:20px}.recognition-sections .education-community .community-card{width:170px;max-width:calc(50% - 10px);flex:0 1 170px}.recognition-contest-badge{width:200px;max-width:100%;margin:20px auto 0;border-color:#b6bac5;padding:4px}.recognition-contest-badge img{width:100%;height:auto;display:block}.recognition-contest-badge .castle-corner{width:24px;height:24px}.photo-placeholder.has-portrait{border-color:#b6bac5}.has-portrait .portrait-ornaments{color:#d7dce6}

.ambassador-event-row>p{grid-column:1;grid-row:1}.ambassador-event-row>.ambassador-event-photo{grid-column:2;grid-row:1;justify-self:center}.community-events-gallery{align-items:start}.community-event-image{aspect-ratio:auto;height:auto}.community-event-image img{height:auto;width:100%;object-fit:contain;display:block}
/* Compact badges retain their original proportions throughout the site. */
.ambassador-badge,.recognition-sections .education-community .community-card,.ambassador-photos .community-card{width:140px;max-width:100%;flex:0 1 140px;padding:4px;border:1px solid #b6bac5;border-radius:9px 9px 4px 4px;box-shadow:none;background:transparent}.ambassador-badge img,.recognition-sections .education-community .community-card img{width:100%;height:auto;max-height:none;padding:0;object-fit:contain}.jam-awards{gap:14px;align-items:center}.jam-awards .jam-award.castle-frame{width:140px;max-width:140px;padding:4px;box-shadow:none}.jam-awards .jam-award img{width:100%;height:auto;max-height:none;object-fit:contain}.ambassador-badge .castle-corner,.education-community .community-card .castle-corner,.jam-award .castle-corner{width:20px;height:20px}.site-frame[data-theme="night"] :is(.ambassador-badge,.recognition-sections .education-community .community-card,.jam-awards .jam-award.castle-frame){border-color:#80758d;background:transparent;box-shadow:none}@media(max-width:600px){.ambassador-event-row>p{grid-column:1;grid-row:1}.ambassador-event-row>.ambassador-event-photo{grid-column:1;grid-row:2}.ambassador-badge,.recognition-sections .education-community .community-card{width:125px;flex-basis:125px}.jam-awards .jam-award.castle-frame{width:125px;max-width:125px}}

.home-hero .portrait-wrap{max-width:290px;align-self:start;margin-top:15px}.home-hero{grid-template-columns:minmax(0,.65fr) minmax(0,1.35fr)}.social-links .telegram-pending{width:42px;height:42px;border:1px solid #d8c8e3;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(145deg,#f2e8f8,#dacce8);color:#745584;opacity:.6;cursor:default}.contact-form-section{max-width:700px;margin:20px auto 0;padding:25px 0}.contact-form-section h2{text-align:center;font-family:"Cinzel",Georgia,serif;font-size:24px;font-weight:600}.contact-form-section>p{text-align:center;font-family:"Lora",Georgia,serif;font-size:13px;line-height:1.8;color:#78717f;margin:12px 0 24px}.contact-form{display:grid;grid-template-columns:1fr 1fr;gap:20px}.contact-form label{display:flex;flex-direction:column;gap:9px;font-family:"Lora",Georgia,serif;font-size:13px;color:#706777}.contact-form input,.contact-form textarea{width:100%;min-width:0;border:1px solid #d4c9de;border-radius:10px;background:#fdfbff;color:#45384f;padding:12px;font-size:16px;line-height:1.6}.contact-form textarea{resize:vertical}.contact-message{grid-column:1/-1}.contact-form>.cv-button{grid-column:1/-1;justify-self:center;margin-top:0}.site-frame[data-theme="night"] .contact-form label,.site-frame[data-theme="night"] .contact-form-section>p{color:#c8bed2}.site-frame[data-theme="night"] .contact-form input,.site-frame[data-theme="night"] .contact-form textarea{background:#28222f;color:#eee3f7;border-color:#655271}.site-frame[data-theme="night"] .telegram-pending{background:#302638;color:#d1b5e3;border-color:#655271}@media(max-width:600px){.home-hero{grid-template-columns:minmax(0,1fr)}.home-hero .portrait-wrap{max-width:230px;width:100%;margin-top:0}.contact-form{grid-template-columns:minmax(0,1fr)}.contact-form label{grid-column:1}.social-links{flex-wrap:wrap}}

.home-continuation{max-width:900px;width:100%;margin:0 auto 36px;font-family:"Lora",Georgia,serif;font-size:17px;line-height:1.9;color:#625a6a}.home-continuation p+p{margin-top:20px}.home-continuation strong{font-weight:600;color:#45384f}.home-cv.castle-frame{max-width:700px;padding:30px 35px;margin:15px auto 35px;border-color:#b6bac5;background:linear-gradient(145deg,#fdfbff,#f6f0fa);border-radius:14px 14px 7px 7px;box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 5px #e0dbe6}.home-cv .castle-corner{width:27px;height:27px}.cv-pdf-pending{cursor:default;opacity:.7}.social-links a.social-icon-link,.social-links .telegram-pending{width:48px;height:48px;flex-basis:48px;border-radius:13px}.social-links a.social-icon-link svg,.social-links .telegram-pending svg{width:24px;height:24px}.site-frame[data-theme="night"] .home-continuation{color:#d3c8dd}.site-frame[data-theme="night"] .home-continuation strong{color:#f0e4fa}.site-frame[data-theme="night"] .home-cv.castle-frame{background:linear-gradient(145deg,#302638,#241f2c);border-color:#80758d;box-shadow:inset 0 0 0 4px #27222f,inset 0 0 0 5px #54465f}@media(max-width:600px){.home-cv.castle-frame{padding:26px 19px}.home-continuation{font-size:16px;line-height:1.85}.social-links{gap:12px}.social-links a.social-icon-link,.social-links .telegram-pending{width:43px;height:43px;flex-basis:43px}}

.contact-form-section h2.contact-invitation{font-size:clamp(18px,2vw,24px);line-height:1.7;max-width:680px;margin:0 auto 20px;font-weight:400}

.contact-form>.contact-send-icon{width:46px;height:46px;padding:0;border-radius:12px}

.home-cv.castle-frame{max-width:510px;padding:22px 26px;margin:12px auto 28px}.home-cv .portfolio-request{font-size:13px;line-height:1.8;max-width:410px;margin-top:16px}.home-cv .cv-intro{font-size:15px}.home-cv .cv-button{margin-top:13px}@media(max-width:600px){.home-cv.castle-frame{padding:22px 18px}.home-cv .portfolio-request{font-size:13px}}

.contact-form>.contact-send-text{width:auto;min-height:44px;padding:11px 23px;border-radius:12px}

/* Compact spacing and stronger light-theme reading contrast. */
.site-frame[data-theme="day"] :is(.bio,.bio p,.original-about-copy,.original-about-copy p,.home-continuation,.about-story,.about-story p,.education-description,.education-degree,.recognition-community-intro,.ambassador-event-row p,.women-tech-entry p,.article-card p,.other-work-copy p,.jam-meta,.jam-contributions,.project-description,.project-meta dd,.contributions li){color:#574660!important}
.site-frame[data-theme="day"] :is(.original-about-copy strong,.about-story strong,.home-continuation strong){color:#3f2d4c!important}
.site-header{height:132px;padding-block:14px}.main-content{padding-top:24px;padding-bottom:40px}.sidebar{padding-top:24px}.page-heading{margin-bottom:24px}.tabs{margin-bottom:26px;gap:25px}.tabs a{font-size:16px}.nav-link .nav-tooltip{font-size:15px;line-height:1.6}.home-hero{padding-top:0;padding-bottom:24px;gap:30px}.home-hero .portrait-wrap{margin-top:0}.home-continuation{margin-bottom:24px}.original-about-copy p+p,.about-story p+p{margin-top:15px}.home-cv.castle-frame{margin-block:10px 20px}.contact-strip{margin-top:0;padding-block:15px}.contact-form-section{margin-top:0;padding-top:12px}.about-story-continuation{margin-top:20px}.about-horizontal-divider{margin-block:20px}.about-photo-gallery{margin-top:24px}.about-bye{margin-top:20px!important}.education-milestone{padding-bottom:30px}.education-date{margin-bottom:7px}.education-degree{margin-top:6px}.education-description{margin-top:12px}.recognition-section-label,.education-community h2.recognition-section-label{margin-bottom:20px;padding-block:9px}.recognition-sections .about-flourish{margin-block:22px}.ambassador-event-row{margin-block:20px 26px;gap:22px}.women-tech-entry.education-timeline{margin-top:24px}.recognition-community-intro{margin-bottom:20px}.other-work-list{gap:32px}.game-jam-list .article-card+.article-card{margin-top:24px}.articles-list{gap:30px}.card-grid{row-gap:25px}.article-card{gap:24px}.site-footer{padding-block:18px}
@media(min-width:1450px){.home-hero{padding-top:0}}
@media(max-width:800px){.site-header{height:120px;padding-block:12px}.main-content{padding-top:20px}.sidebar{padding-top:20px}.tabs a{font-size:15px}.home-hero{padding-top:0}.nav-link .nav-tooltip{font-size:14px}}
@media(max-width:480px){.site-header{height:110px;padding-block:12px}.main-content{padding-top:16px;padding-bottom:30px}.sidebar{padding-top:16px}.tabs{gap:14px;margin-bottom:23px}.tabs a{font-size:14px}.nav-link .nav-tooltip{font-size:14px}.home-hero{gap:20px;padding-bottom:20px}.education-milestone{padding-bottom:25px}.recognition-sections .about-flourish{margin-block:18px}}

.recognition-milestone .press-card>.ambassador-badge{display:block;flex:none;flex-basis:auto;width:140px;height:auto;min-height:0;max-width:100%;align-self:flex-start;margin:6px 0 12px;padding:4px}.recognition-milestone .press-card>.ambassador-badge img{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.recognition-milestone .press-card{min-width:0}.women-tech-entry .recognition-milestone{padding-bottom:0}@media(max-width:600px){.recognition-milestone .press-card>.ambassador-badge{width:125px;flex:none}}

.site-header{margin-top:18px}@media(max-width:800px){.site-header{margin-top:15px}}@media(max-width:480px){.site-header{margin-top:12px}}

.contact-form-section h2.contact-invitation{font-weight:700}

.availability-note{display:flex;align-items:center;justify-content:center;gap:10px;text-align:center;font-family:"Lora",Georgia,serif;font-size:14px;line-height:1.8;color:#735584;margin:8px auto 18px}.availability-note>span{width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:#ac88c2;box-shadow:0 0 0 4px #ac88c214}.site-frame[data-theme="night"] .availability-note{color:#d4bce5}.site-frame[data-theme="night"] .availability-note>span{background:#c7a2e1;box-shadow:0 0 0 4px #c7a2e118}@media(max-width:480px){.availability-note{font-size:13px;gap:9px}}

.home-cv .availability-note{margin:0 0 12px;font-size:14px;font-weight:600;max-width:100%}

.jam-meta{margin:14px 0;line-height:1.5}.jam-meta>div{grid-template-columns:90px minmax(0,1fr);gap:7px;margin-bottom:3px}.jam-meta dt,.jam-meta dd{line-height:1.5}@media(max-width:700px){.jam-meta>div{grid-template-columns:82px minmax(0,1fr);gap:6px;margin-bottom:3px}}

.research-direction-copy{font-family:"Lora",Georgia,serif;font-size:16px;line-height:1.9;color:#574660}.research-direction-copy p+p{margin-top:16px}.site-frame[data-theme="night"] .research-direction-copy{color:#c8bed2}

.project-detail-page{max-width:900px;margin:0 auto}.project-detail-page :is(.project-description,.project-meta,.contributions,.project-actions){max-width:740px;margin-left:auto;margin-right:auto}.project-company-label{font-family:"Lora",Georgia,serif;font-size:13px;color:#8e7d9e;margin:-10px 0 22px}.project-title-cover{max-width:740px;margin:0 auto 26px}.project-title-cover img{width:100%;height:auto}.project-detail-page .project-hero{max-width:740px;margin:0 auto 26px;height:auto}.project-detail-page .project-hero img{width:100%;height:auto;object-fit:contain}.site-footer{text-align:center;justify-content:center;line-height:1.8;flex-wrap:wrap}.site-footer span{white-space:normal}

.nyphs-copy{max-width:740px;margin:0 auto;font-family:"Lora",Georgia,serif;color:#574660;font-size:16px;line-height:1.85}.nyphs-copy h2{font-family:"Cinzel",Georgia,serif;font-size:20px;line-height:1.6;font-weight:700;margin-bottom:13px}.nyphs-links{display:flex;justify-content:center;flex-wrap:wrap;gap:14px;margin:22px 0}.nyphs-links .cv-button{font-size:13px;margin:0}.nyphs-facts{font-size:14px;margin:24px 0}.nyphs-facts>div{display:grid;grid-template-columns:105px minmax(0,1fr);gap:12px;margin-bottom:7px}.nyphs-facts dt{font-weight:600}.nyphs-facts dd{margin:0}.nyphs-design-row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:28px;align-items:center}.nyphs-screenshot{width:100%;aspect-ratio:16/10;min-height:155px}.nyphs-confidential{font-size:13px;text-align:center;color:#8a7895;margin-top:30px}.site-frame[data-theme="night"] .nyphs-copy{color:#c8bed2}.site-frame[data-theme="night"] .nyphs-copy h2{color:#eee3f7}.site-frame[data-theme="night"] .nyphs-screenshot{background:linear-gradient(145deg,#342b3e,#26212f);border-color:#80758d;box-shadow:none;color:#bdabc9}@media(max-width:650px){.nyphs-design-row{grid-template-columns:minmax(0,1fr);gap:18px}.nyphs-copy h2{font-size:18px}.nyphs-facts>div{grid-template-columns:90px minmax(0,1fr);gap:9px}}

.nyphs-design-row.nyphs-image-left{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)}.nyphs-image-left>div:first-child{grid-column:2;grid-row:1}.nyphs-image-left>.nyphs-screenshot{grid-column:1;grid-row:1}@media(max-width:650px){.nyphs-design-row.nyphs-image-left{grid-template-columns:minmax(0,1fr)}.nyphs-image-left>div:first-child{grid-column:1;grid-row:1}.nyphs-image-left>.nyphs-screenshot{grid-column:1;grid-row:2}}

.nyphs-screenshot:has(.nyphs-section-image){aspect-ratio:auto;min-height:0;padding:4px;background:transparent}.nyphs-section-image{width:100%;height:auto;display:block;border-radius:4px}

.project-cover.nyphs-cover-left img{object-position:left center}

/* Keep logo breathing room inside the themed surface. */
.site-header{margin-top:0;height:150px;padding-top:32px;padding-bottom:14px}@media(max-width:800px){.site-header{margin-top:0;height:135px;padding-top:27px;padding-bottom:12px}}@media(max-width:480px){.site-header{margin-top:0;height:122px;padding-top:24px;padding-bottom:12px}}

.tamriel-map{margin:25px auto;max-width:740px;padding:4px}.tamriel-map img{width:100%;height:auto;display:block}.tamriel-map .castle-ornaments{color:#d7dce6}

.tamriel-screenshot-gallery{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:24px 0}.tamriel-screenshot-gallery img{width:100%;height:auto;display:block}.tamriel-screenshot-gallery .castle-frame{padding:4px}.tamriel-screenshot-gallery .castle-corner{width:22px;height:22px}.tamriel-update-note{font-size:13px;color:#8a7895;text-align:center;margin-top:18px}@media(max-width:600px){.tamriel-screenshot-gallery{grid-template-columns:minmax(0,1fr);max-width:360px;margin-inline:auto}}


.jam-media-awards{justify-content:center;gap:12px;margin-top:16px}.jam-media-awards .jam-award.castle-frame{width:125px;max-width:calc(50% - 6px);margin:0;padding:4px}.jam-media-awards .jam-award img{width:100%;height:auto;display:block;object-fit:contain}.jam-media-awards:empty{display:none}

.card-grid{width:96%;margin-inline:auto}.case-cover-compact .framework-placeholder{scale:.93}.experience-points{padding-inline-start:1.3em}.experience-points li+li{margin-top:5px}@media(max-width:700px){.card-grid{width:100%}}

.dungeon-case-content{margin-top:26px}.dungeon-case-content section{margin-top:38px}.dungeon-case-content h2,.dungeon-case-content h3{font-family:"Cinzel",Georgia,serif;font-weight:700;line-height:1.5;color:var(--ink)}.dungeon-case-content h2{font-size:23px;margin:0 0 18px}.dungeon-case-content h3{font-size:18px;margin:28px 0 14px}.dungeon-case-content ul,.dungeon-case-content ol{padding-left:24px;margin:18px 0}.dungeon-case-content li+li{margin-top:8px}.dungeon-image{width:100%;margin:26px auto;padding:7px;border:1px solid #b6bac5;border-radius:10px;overflow:hidden}.dungeon-image a,.dungeon-image img{display:block;width:100%}.dungeon-image img{height:auto;object-fit:contain;border-radius:5px}.dungeon-table-scroll{overflow-x:auto;margin:22px 0;max-width:100%;border:1px solid var(--line);border-radius:8px}.dungeon-table-scroll table{width:100%;border-collapse:collapse;font:inherit;font-size:14px;line-height:1.65;text-align:left}.dungeon-table-scroll th,.dungeon-table-scroll td{padding:12px 14px;border-bottom:1px solid var(--line);vertical-align:top}.dungeon-table-scroll thead th{font-weight:700;background:#a68ab510}.dungeon-table-scroll tbody th{font-weight:600}.dungeon-table-scroll tr:last-child>*{border-bottom:0}.dungeon-intro{text-align:center}.site-frame[data-theme="night"] .dungeon-case-content :is(h2,h3){color:#eee3f7}@media(max-width:600px){.dungeon-case-content h2{font-size:20px}.dungeon-case-content section{margin-top:28px}.dungeon-table-scroll th,.dungeon-table-scroll td{padding:10px}.dungeon-table-scroll table{min-width:450px}.dungeon-image{padding:5px}}
.virtual-economies .research-status{text-align:center;margin:12px 0 24px}.virtual-economies figure{width:min(100%, 440px);margin:24px auto}.virtual-economies figure img{display:block}.case-heading{text-align:center}.case-heading .page-heading{margin-bottom:0}.case-heading .about-horizontal-divider{margin:16px auto 0}.case-progress{text-align:center;max-width:680px;margin:44px auto;padding:12px 16px}.case-progress h2{font-family:"Cinzel",Georgia,serif;font-size:clamp(20px,3vw,28px);margin:0 0 14px}.case-progress p{color:var(--muted);line-height:1.8}.case-progress-sword{display:block;margin:20px auto 0;filter:drop-shadow(0 0 8px #ae8bc34d)}.case-sword-shimmer{animation:case-sword-sweep 3s ease-in-out infinite}.case-sword-spark{animation:case-sword-twinkle 3s ease-in-out infinite}@keyframes case-sword-sweep{0%,15%{transform:translateY(-24px);opacity:0}25%{opacity:.85}65%,100%{transform:translateY(80px);opacity:0}}@keyframes case-sword-twinkle{0%,100%{opacity:.35}48%{opacity:1}}@media(prefers-reduced-motion:reduce){.case-sword-shimmer,.case-sword-spark{animation:none}.case-sword-shimmer{opacity:0}}



.dungeon-case-content h2,.dungeon-case-content h3{text-align:center}
.dungeon-case-content .dungeon-table-scroll{margin:24px auto 30px;border:1px solid #bab5c5;border-radius:12px;box-shadow:0 5px 22px #68557c0b,inset 0 0 0 3px #c5bed114;background:linear-gradient(145deg,#fcfaff,#f7f5fa)}
.dungeon-case-content .dungeon-table-scroll table{font-size:14px;line-height:1.75;color:inherit;text-align:center}
.dungeon-case-content .dungeon-table-scroll thead th{font-family:"Cinzel",Georgia,serif;font-weight:700;letter-spacing:.025em;color:#574363;background:#eae3f0;padding:15px 16px;border-bottom:1px solid #c9c0d2}
.dungeon-case-content .dungeon-table-scroll tbody th{font-weight:600}
.dungeon-case-content .dungeon-table-scroll :is(td,th){vertical-align:middle;padding:14px 16px;border-bottom-color:#ded8e5}
.dungeon-case-content .dungeon-table-scroll tbody tr:nth-child(even){background:#a78bb50a}
.dungeon-case-content .dungeon-table-scroll tbody tr:hover{background:#a78bb512}
.dungeon-case-content .dungeon-table-scroll tbody td:not(:last-child),.dungeon-case-content .dungeon-table-scroll tbody th{border-right:1px solid #ded8e566}
.dungeon-case-content p{text-align:left}
.dungeon-case-content .dungeon-intro{text-align:center;max-width:620px;margin:0 auto 30px}
.dungeon-case-content .dungeon-image{margin-inline:auto}
.site-frame[data-theme="night"] .dungeon-case-content .dungeon-table-scroll{background:linear-gradient(145deg,#292331,#221d29);border-color:#655a72;box-shadow:0 5px 24px #0002}
.site-frame[data-theme="night"] .dungeon-case-content .dungeon-table-scroll thead th{color:#eee3f7;background:#393043;border-bottom-color:#655a72}
.site-frame[data-theme="night"] .dungeon-case-content .dungeon-table-scroll :is(th,td){border-color:#655a724d}
.site-frame[data-theme="night"] .dungeon-case-content .dungeon-table-scroll tbody tr:nth-child(even){background:#cfb5e209}
@media(max-width:600px){.dungeon-case-content .dungeon-table-scroll :is(td,th){padding:11px 12px}.dungeon-case-content .dungeon-table-scroll table{font-size:13px}}

.case-page .case-heading .page-heading,.case-page .case-heading .page-heading h1{text-align:center;width:100%;margin-inline:auto}
.dungeon-reference-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;max-width:620px;margin:24px auto}
.dungeon-reference-gallery .dungeon-image{margin:0;align-self:center}
.dungeon-reference-gallery img{max-height:235px;object-fit:contain}
.dungeon-metrics-image{max-width:480px;margin-inline:auto}
.dungeon-links{text-align:center;margin:22px auto 30px}
.dungeon-links .cv-button{display:inline-flex;align-items:center;gap:8px}
.dungeon-case-content .dungeon-links p{text-align:center;margin-top:15px;font-size:14px}
.dungeon-links p a{text-decoration:underline;text-underline-offset:4px}
.dungeon-case-content .dungeon-table-scroll{width:fit-content;max-width:100%;margin:18px auto 24px;border-radius:9px}
.dungeon-case-content .dungeon-table-scroll table{width:auto;min-width:0;font-size:13px;line-height:1.45}
.dungeon-case-content .dungeon-table-scroll :is(td,th),.dungeon-case-content .dungeon-table-scroll thead th{padding:8px 12px}
@media(max-width:600px){.dungeon-reference-gallery{gap:12px}.dungeon-reference-gallery img{max-height:160px}.dungeon-case-content .dungeon-table-scroll table{min-width:360px;font-size:12px}.dungeon-case-content .dungeon-table-scroll :is(th,td){padding:7px 9px}}

.dungeon-case-content .dungeon-links{max-width:640px;margin:16px auto 28px}
.dungeon-case-content .dungeon-links p{font-size:13px;line-height:1.8;text-align:center;margin:0}
.dungeon-reference-gallery{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:stretch}
.dungeon-reference-gallery .dungeon-image{align-self:stretch;padding:5px;display:flex;min-width:0}
.dungeon-reference-gallery .dungeon-image a{display:block;aspect-ratio:4/3;overflow:hidden;border-radius:5px}
.dungeon-reference-gallery .dungeon-image img{width:100%;height:100%;max-height:none;object-fit:cover}
@media(max-width:600px){.dungeon-reference-gallery .dungeon-image{padding:4px}.dungeon-case-content .dungeon-links p{font-size:12px}}

.ocarina-article{margin-top:28px}.ocarina-article p{text-align:left}.ocarina-article figure{margin:28px auto 34px;max-width:680px}.ocarina-article figcaption{text-align:center;font-size:13px;line-height:1.7;color:var(--muted);margin:0 auto 12px;max-width:620px}.ocarina-image-group{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}.ocarina-image-group.paired{grid-template-columns:repeat(2,minmax(0,1fr))}.ocarina-image-frame{display:block;padding:6px;border:1px solid #b6bac5;border-radius:10px;box-shadow:inset 0 0 0 3px #c5bed114;overflow:hidden}.ocarina-image-frame img{display:block;width:100%;height:auto;border-radius:5px}.ocarina-article blockquote{margin:24px 0;padding:16px 22px;border-left:2px solid #b5a2c3;background:#b5a2c30b;line-height:1.8;text-align:center}.ocarina-article h2{margin-top:38px}.ocarina-article h3{margin-top:28px}.ocarina-article h4{text-align:center;font-family:"Cinzel",Georgia,serif}.ocarina-article a{text-decoration:underline;text-underline-offset:3px}.ocarina-article .dungeon-table-scroll{width:100%}@media(max-width:500px){.ocarina-article figcaption{font-size:12px}.ocarina-image-group.paired{gap:8px}.ocarina-image-frame{padding:4px}}

.ocarina-article figcaption{margin:11px auto 0}
.ocarina-article .ocarina-credits{max-width:640px;margin:0 auto 28px}
.ocarina-article .ocarina-credits p{text-align:center;font-size:13px;line-height:1.8}
.ocarina-article blockquote{border:1px solid #b9a8c9;border-radius:10px;background:#aa8cbd10;padding:17px 22px;box-shadow:inset 0 0 0 3px #b9a8c908}
.ocarina-article figure.ocarina-chart{max-width:460px}
.ocarina-article figure.ocarina-chart-wide{max-width:680px}
.ocarina-article figure.ocarina-chart-largest{max-width:740px;width:100%}
.ocarina-article .dungeon-table-scroll{width:100%;max-width:100%;overflow-x:auto;margin:22px auto}
.ocarina-article .dungeon-table-scroll table{width:100%;min-width:0;table-layout:auto}
.ocarina-article .dungeon-table-scroll :is(th,td){white-space:normal;overflow-wrap:break-word;vertical-align:middle}
.ocarina-article .dungeon-table-scroll td:first-child{font-weight:600;min-width:95px}
.site-frame[data-theme="night"] .ocarina-article blockquote{border-color:#695775;background:#b79bcc0b}
@media(max-width:600px){.ocarina-article .dungeon-table-scroll table{min-width:420px}.ocarina-article figure.ocarina-chart{max-width:90%}.ocarina-article figure.ocarina-chart-wide{max-width:100%}}
`;
