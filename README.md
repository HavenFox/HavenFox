# Kelvin Esteves - Portfolio

AI and Full Stack Developer portfolio for Kelvin Esteves.

- Live page: [index.html](./index.html)
- LinkedIn: [Kelvin Esteves](https://www.linkedin.com/in/kelvin-esteves-82777b114/)
- GitHub: [HavenFox](https://github.com/HavenFox)
- Email: [wahmed07860786@gmail.com](mailto:wahmed07860786@gmail.com)

## Preview

Open `index.html` in a browser, or serve the project locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Files

| File | Purpose |
| --- | --- |
| [`index.html`](./index.html) | Portfolio structure and content |
| [`style.css`](./style.css) | Layout, illustrations, colors, and responsive styles |
| [`script.js`](./script.js) | Contribution chart generation |
| [`.github/workflows/snake.yml`](./.github/workflows/snake.yml) | Daily GitHub contribution snake animation |

## Complete Source Code

The complete source is included below so the project implementation is visible directly on GitHub.

<details open>
<summary><code>index.html</code></summary>

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#07152e">
  <title>Kelvin Esteves — AI & Full Stack Developer</title>
  <meta name="description" content="Portfolio of Kelvin Esteves, AI and Full Stack Developer.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&family=Yellowtail&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./style.css">
</head>
<body>
  <main class="portfolio">
    <section class="hero" id="top">
      <div class="hero-grid"></div>
      <div class="code-mark" aria-hidden="true">&lt;/&gt;</div>
      <div class="hero-content">
        <h1>Kelvin <span>Esteves</span></h1>
        <p class="role">AI &amp; Full Stack Developer</p>
        <p class="tagline">Building Intelligent Solutions. <em>Creating Meaningful Impact.</em></p>
        <nav class="hero-actions" aria-label="Contact links">
          <a class="action linkedin" href="https://www.linkedin.com/in/kelvin-esteves-82777b114/" target="_blank" rel="noopener noreferrer">
            <span class="action-icon">in</span> LinkedIn
          </a>
          <a class="action email" href="mailto:wahmed07860786@gmail.com">
            <span class="action-icon">&#9993;</span> Email
          </a>
          <a class="action location" href="https://www.google.com/maps/search/?api=1&amp;query=Luanda%2C+Angola" target="_blank" rel="noopener noreferrer">
            <span class="action-icon">&#9679;</span> Luanda, Angola
          </a>
        </nav>
      </div>

      <div class="hero-art" aria-hidden="true">
        <div class="plant">
          <i></i><i></i><i></i><i></i><i></i>
        </div>
        <div class="laptop">
          <div class="screen">
            <div class="github-mark"></div>
          </div>
          <div class="base"></div>
        </div>
        <div class="desk"></div>
      </div>
    </section>

    <section class="about panel" aria-labelledby="about-title">
      <div class="section-icon person-icon" aria-hidden="true"></div>
      <div class="about-copy">
        <h2 id="about-title">About <span>Me</span></h2>
        <p>AI &amp; Full Stack Developer with 6+ years of experience building scalable SaaS platforms, AI applications, and cloud-based systems. I specialize in LLMs, RAG, AI agents, LangChain, OpenAI APIs, FastAPI, React, Kubernetes, and AWS.</p>
        <p>I enjoy solving complex problems and creating impactful solutions.</p>
      </div>
      <div class="signature">Code. Innovate.<br>Build a Better Tomorrow.</div>
    </section>

    <section class="skills-section" id="skills">
      <h2 class="section-title" aria-label="Technical skills"><span class="code-title">&lt;/&gt;</span> Technical <span>Skills</span></h2>
      <div class="skills-layout">
        <div class="skills-grid">
          <article class="skill-card">
            <div class="skill-symbol brain" aria-hidden="true"></div>
            <div><h3>AI &amp; Machine Learning</h3><div class="tags"><span>LLMs</span><span>RAG</span><span>AI Agents</span><span>LangChain</span><span>OpenAI</span></div></div>
          </article>
          <article class="skill-card">
            <div class="skill-symbol cloud" aria-hidden="true"></div>
            <div><h3>Cloud &amp; DevOps</h3><div class="tags"><span>AWS</span><span>Docker</span><span>Kubernetes</span><span>Terraform</span><span>Linux</span></div></div>
          </article>
          <article class="skill-card">
            <div class="skill-symbol screen" aria-hidden="true"></div>
            <div><h3>Frontend Development</h3><div class="tags"><span>React</span><span>Next.js</span><span>TypeScript</span><span>Tailwind CSS</span><span>Redux</span></div></div>
          </article>
          <article class="skill-card">
            <div class="skill-symbol gear" aria-hidden="true"></div>
            <div><h3>Backend Development</h3><div class="tags"><span>Python</span><span>FastAPI</span><span>Django</span><span>Node.js</span><span>Express</span><span>GraphQL</span></div></div>
          </article>
          <article class="skill-card wide">
            <div class="skill-symbol database" aria-hidden="true"></div>
            <div><h3>Databases &amp; Vector Storage</h3><div class="tags"><span>PostgreSQL</span><span>MongoDB</span><span>MySQL</span><span>Redis</span><span>Pinecone</span><span>Weaviate</span><span>Elasticsearch</span></div></div>
          </article>
        </div>
        <div class="globe-card" aria-label="Global developer connection">
          <div class="orbit orbit-one"></div>
          <div class="orbit orbit-two"></div>
          <svg class="globe" viewBox="0 0 300 300" role="img" aria-label="Stylized blue globe">
            <defs>
              <radialGradient id="glow"><stop offset="0" stop-color="#22aaf1"/><stop offset=".7" stop-color="#0874ca"/><stop offset="1" stop-color="#061b57"/></radialGradient>
              <clipPath id="globeClip"><circle cx="150" cy="150" r="118"/></clipPath>
            </defs>
            <circle cx="150" cy="150" r="118" fill="url(#glow)" opacity=".78"/>
            <g clip-path="url(#globeClip)" fill="none" stroke="#65cdfa" stroke-width="2" opacity=".78">
              <ellipse cx="150" cy="150" rx="118" ry="46"/><ellipse cx="150" cy="150" rx="118" ry="82"/>
              <ellipse cx="150" cy="150" rx="48" ry="118"/><ellipse cx="150" cy="150" rx="82" ry="118"/>
              <path d="M32 150h236M150 32v236"/>
            </g>
            <g fill="#20c7ff" opacity=".9">
              <circle cx="95" cy="111" r="3"/><circle cx="176" cy="91" r="3"/><circle cx="211" cy="142" r="3"/>
              <circle cx="125" cy="181" r="3"/><circle cx="72" cy="165" r="3"/><circle cx="188" cy="205" r="3"/>
            </g>
          </svg>
        </div>
      </div>
    </section>

    <section class="experience panel" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title"><span class="briefcase" aria-hidden="true"></span> Professional <span>Experience</span></h2>
      <div class="timeline">
        <article>
          <div class="timeline-dot"></div>
          <div><h3>AI &amp; Full Stack Developer <b>— Emergent</b></h3><p><span class="pin"></span> San Francisco, United States</p></div>
          <time>2025 – 2026</time>
        </article>
        <article>
          <div class="timeline-dot"></div>
          <div><h3>Full Stack Developer <b>— Batch Logistics</b></h3><p><span class="pin"></span> Lisbon, Portugal</p></div>
          <time>2023 – 2024</time>
        </article>
        <article>
          <div class="timeline-dot"></div>
          <div><h3>Junior Full Stack Developer <b>— Atomo Tecnologia</b></h3><p><span class="pin"></span> Luanda, Angola</p></div>
          <time>2021 – 2023</time>
        </article>
      </div>
    </section>

    <section class="bottom-grid" id="education">
      <article class="education panel">
        <h2><span class="graduation" aria-hidden="true"></span> Education</h2>
        <div class="education-copy">
          <h3>BSc in Computer Science</h3>
          <p>Universidade Lusófona de Humanidades e Tecnologias</p>
          <p>Lisbon, Portugal</p>
        </div>
      </article>
      <article class="languages panel">
        <h2><span class="language-globe" aria-hidden="true"></span> Languages</h2>
        <div class="language-row"><span class="flag portugal">●</span><strong>Portuguese</strong><i></i><span>Native</span></div>
        <div class="language-row"><span class="flag britain">◆</span><strong>English</strong><i></i><span>Fluent</span></div>
      </article>
    </section>

    <section class="stats-row">
      <article class="github-card panel">
        <h2><span class="github-icon" aria-hidden="true"></span> GitHub Stats</h2>
        <div class="stat"><strong>109+</strong><span>Repositories</span></div>
        <div class="stat"><strong>2.5k+</strong><span>Commits</span></div>
        <div class="stat"><strong>100+</strong><span>Followers</span></div>
      </article>
      <article class="contribution-card panel">
        <h2><span class="trend" aria-hidden="true">⌁</span> Contribution Activity</h2>
        <div class="contribution-grid" id="contribution-grid" aria-label="GitHub contribution chart"></div>
      </article>
    </section>

    <section class="connect" aria-label="Connect">
      <h2>Let's <span>Connect!</span></h2>
      <nav>
        <a class="connect-link linkedin" href="https://www.linkedin.com/in/kelvin-esteves-82777b114/" target="_blank" rel="noopener noreferrer"><b>in</b> Connect on LinkedIn</a>
        <a class="connect-link email" href="mailto:wahmed07860786@gmail.com"><b>&#9993;</b> Email Me</a>
        <a class="connect-link github" href="https://github.com/HavenFox" target="_blank" rel="noopener noreferrer"><b>●</b> GitHub</a>
      </nav>
    </section>
  </main>
  <script src="./script.js"></script>
</body>
</html>
```

</details>

<details>
<summary><code>style.css</code></summary>

```css
:root {
  --navy: #07152e;
  --panel: rgba(16, 40, 78, .92);
  --panel-border: rgba(92, 154, 212, .24);
  --cyan: #29c7ff;
  --blue: #1683eb;
  --text: #edf7ff;
  --muted: #b9cce6;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  min-width: 320px;
  color: var(--text);
  background:
    radial-gradient(circle at 5% 12%, rgba(24, 121, 220, .25), transparent 22rem),
    linear-gradient(145deg, #050e21 0%, #0b1c3b 55%, #07152e 100%);
  font-family: "DM Sans", Arial, sans-serif;
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(115deg, transparent 0 8%, rgba(42, 168, 255, .05) 8.2% 8.4%, transparent 8.6%),
    radial-gradient(circle at 90% 60%, rgba(45, 126, 255, .12), transparent 20rem);
  z-index: -1;
}

.portfolio {
  width: min(960px, 100vw);
  min-height: 1200px;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid rgba(78, 150, 223, .2);
  border-radius: 8px;
  background:
    linear-gradient(180deg, rgba(11, 31, 65, .94), rgba(5, 18, 42, .96)),
    radial-gradient(circle at 80% 20%, #1d78b9, transparent 25rem);
  box-shadow: 0 24px 70px rgba(0, 0, 0, .45);
}

.hero {
  height: 220px;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--panel-border);
  background:
    linear-gradient(90deg, rgba(7, 23, 52, .94) 0%, rgba(9, 36, 78, .82) 50%, rgba(8, 27, 59, .56) 100%),
    radial-gradient(ellipse at 72% 30%, rgba(76, 194, 255, .38), transparent 26%);
}

.hero-grid {
  position: absolute;
  inset: 0;
  opacity: .12;
  background-image:
    linear-gradient(rgba(86, 178, 239, .35) 1px, transparent 1px),
    linear-gradient(90deg, rgba(86, 178, 239, .35) 1px, transparent 1px);
  background-size: 34px 34px;
  mask-image: linear-gradient(90deg, transparent 10%, #000 70%);
}

.hero::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 4px;
  background: linear-gradient(90deg, transparent 5%, #1ec5ff 38%, transparent 75%);
  filter: drop-shadow(0 0 8px #1ec5ff);
}

.code-mark {
  position: absolute;
  left: 42px;
  top: 49px;
  color: #20aef4;
  font: 800 62px "Manrope", sans-serif;
  letter-spacing: -12px;
  text-shadow: 0 0 18px rgba(22, 181, 255, .7);
  transform: skew(-7deg);
}

.hero-content {
  position: absolute;
  z-index: 4;
  left: 190px;
  top: 42px;
}

.hero h1 {
  margin: 0;
  font: 800 43px/1 "Manrope", sans-serif;
  letter-spacing: -1.5px;
  text-shadow: 0 3px 12px rgba(0, 0, 0, .35);
}
.hero h1 span { color: #1596f5; }
.role { margin: 5px 0 7px; font-size: 18px; font-weight: 700; }
.tagline { margin: 0 0 13px; font-size: 11.5px; color: #cfe1f7; }
.tagline em { color: #e8b83b; font-style: italic; }

.hero-actions { display: flex; gap: 8px; }
.action, .connect-link {
  min-height: 31px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #f5fbff;
  text-decoration: none;
  font-size: 11px;
  border: 1px solid rgba(133, 184, 231, .3);
  background: rgba(22, 49, 88, .76);
  border-radius: 6px;
  padding: 5px 11px 5px 6px;
  transition: transform .18s ease, background .18s ease, border-color .18s ease;
}
.action:hover, .connect-link:hover { transform: translateY(-2px); background: rgba(31, 92, 153, .92); border-color: #63caff; }
.action-icon {
  width: 21px;
  height: 21px;
  display: grid;
  place-items: center;
  border-radius: 4px;
  background: #1884dd;
  font-weight: 800;
  color: white;
}
.email .action-icon { background: #b84d40; }
.location .action-icon { background: #1a6e9a; border-radius: 50%; }

.hero-art { position: absolute; right: 0; bottom: 0; width: 315px; height: 176px; }
.desk {
  position: absolute;
  width: 240px;
  height: 13px;
  right: 0;
  bottom: 8px;
  background: linear-gradient(#4778a2, #152c4c);
  clip-path: polygon(12% 0, 100% 0, 100% 100%, 0 100%);
  box-shadow: 0 7px 12px #000;
}
.laptop { position: absolute; z-index: 2; right: 18px; bottom: 19px; width: 150px; height: 112px; transform: perspective(300px) rotateY(-8deg); }
.laptop .screen {
  width: 142px;
  height: 94px;
  border: 4px solid #4b7aaa;
  border-bottom-width: 7px;
  border-radius: 8px 8px 3px 3px;
  background:
    linear-gradient(150deg, rgba(65, 157, 232, .4), transparent 55%),
    linear-gradient(#122e55, #09182f);
  box-shadow: 0 0 24px rgba(51, 166, 255, .38);
  transform: perspective(300px) rotateY(-13deg);
}
.laptop .base {
  width: 180px;
  height: 9px;
  margin-left: -20px;
  border-radius: 3px;
  background: linear-gradient(90deg, #3e6689, #87a7bc);
  clip-path: polygon(10% 0, 90% 0, 100% 100%, 0 100%);
}
.github-mark {
  width: 33px;
  height: 33px;
  margin: 29px auto;
  border: 4px solid #b9dff8;
  border-radius: 50%;
  box-shadow: inset 0 -7px 0 #8cb8d8;
}
.github-mark::after {
  content: "";
  display: block;
  width: 8px;
  height: 14px;
  margin: 19px 0 0 19px;
  background: #9bc6e6;
  transform: rotate(-30deg);
}
.plant { position: absolute; z-index: 3; right: 185px; bottom: 27px; width: 56px; height: 70px; }
.plant::after { content: ""; position: absolute; left: 9px; bottom: 0; width: 38px; height: 30px; background: #132d4f; border: 3px solid #174a72; border-radius: 3px 3px 9px 9px; }
.plant i { position: absolute; width: 21px; height: 38px; bottom: 28px; left: 18px; background: #1f8f80; border-radius: 100% 0 100% 0; transform-origin: bottom center; }
.plant i:nth-child(1) { transform: rotate(-58deg); }.plant i:nth-child(2) { transform: rotate(-28deg); }.plant i:nth-child(3) { transform: rotate(2deg); }.plant i:nth-child(4) { transform: rotate(32deg); }.plant i:nth-child(5) { transform: rotate(62deg); }

.panel {
  border: 1px solid var(--panel-border);
  background: linear-gradient(120deg, rgba(16, 43, 82, .96), rgba(12, 34, 68, .88));
  box-shadow: inset 0 1px 0 rgba(150, 205, 255, .04);
}

.about {
  min-height: 114px;
  display: grid;
  grid-template-columns: 58px 1fr 190px;
  align-items: center;
  margin: 14px 18px 0;
  padding: 14px 18px 12px;
  border-radius: 7px;
}
.about h2, .section-title, .experience h2, .bottom-grid h2, .stats-row h2, .connect h2 {
  margin: 0;
  font: 800 22px "Manrope", sans-serif;
}
.about h2 span, .section-title span, .experience h2 span, .connect h2 span { color: #31aaf6; }
.about p { max-width: 620px; margin: 5px 0 0; color: #d4e4f5; font-size: 12.5px; line-height: 1.55; }
.about p + p { margin-top: 2px; }
.person-icon {
  width: 32px; height: 32px; border-radius: 50%; background: #1c9fea;
  position: relative; box-shadow: 0 0 18px rgba(28,159,234,.28);
}
.person-icon::before { content:""; position:absolute; width:10px;height:10px;border:2px solid #06335a;border-radius:50%;left:9px;top:5px; }
.person-icon::after { content:""; position:absolute; width:22px;height:10px;border-radius:12px 12px 3px 3px;background:#06335a;left:5px;bottom:3px; }
.signature {
  justify-self: end;
  font: 23px "Yellowtail", cursive;
  color: #eaf6ff;
  line-height: 1.15;
  transform: rotate(-4deg);
  text-shadow: 0 2px 8px #07152e;
  text-align: right;
  border-right: 2px solid #39aef2;
  padding-right: 10px;
}

.skills-section { margin: 14px 18px 0; }
.section-title { margin-bottom: 9px; }
.code-title { color: #20a8f3 !important; font-size: 30px; margin-right: 8px; letter-spacing: -5px; }
.skills-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 12px; }
.skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
.skill-card {
  min-height: 74px;
  display: grid;
  grid-template-columns: 54px 1fr;
  align-items: center;
  padding: 8px 10px;
  border: 1px solid rgba(82, 143, 201, .18);
  border-radius: 7px;
  background: linear-gradient(135deg, rgba(18, 44, 82, .92), rgba(14, 36, 70, .82));
}
.skill-card.wide { grid-column: 1 / -1; min-height: 70px; }
.skill-card h3 { margin: 0 0 5px; font-size: 13px; }
.tags { display: flex; flex-wrap: wrap; gap: 5px; }
.tags span { color: #cce0f6; background: rgba(75, 105, 142, .42); border-radius: 3px; font-size: 10px; padding: 3px 7px; }

.skill-symbol { width: 38px; height: 38px; justify-self: center; position: relative; }
.brain { border: 3px solid #63b4ff; border-radius: 50%; }
.brain::before { content:""; position:absolute; inset:7px; border:2px solid #63b4ff; border-radius:50%; }
.cloud { border: 3px solid #35b8ff; border-radius: 12px 12px 16px 16px; height: 25px; margin-top: 8px; }
.cloud::before { content:""; position:absolute;width:20px;height:20px;border:3px solid #35b8ff;border-bottom:0;border-radius:50% 50% 0 0;left:6px;top:-12px;background:#102a50; }
.screen { border: 3px solid #4fa5df; height: 30px; margin-top: 4px; border-radius: 3px; }
.screen::after { content:""; position:absolute;width:24px;height:4px;background:#4fa5df;bottom:-10px;left:4px; }
.gear { border: 5px dotted #35a5ef; border-radius: 50%; }
.gear::after { content:""; position:absolute;inset:8px;border:3px solid #35a5ef;border-radius:50%; }
.database { height: 32px; border: 3px solid #30a9ed; border-top:0; border-radius: 0 0 50% 50%; }
.database::before { content:""; position:absolute;width:32px;height:12px;border:3px solid #30a9ed;border-radius:50%;left:-3px;top:-7px;background:#102a50; }

.globe-card { position: relative; min-height: 240px; overflow: hidden; }
.globe-card::before { content:""; position:absolute;right:-40px;bottom:-58px;width:260px;height:260px;border-radius:50%;border:1px solid rgba(64,166,255,.5);box-shadow:0 0 30px rgba(30,150,255,.25), inset 0 0 30px rgba(30,150,255,.14); }
.globe { position:absolute; width:220px;height:220px;right:-25px;bottom:-10px;filter:drop-shadow(0 0 12px rgba(22,150,240,.65)); }
.orbit { position:absolute; right:-58px; bottom:-72px; width:280px;height:280px;border:1px solid #1bb5ff;border-radius:50%;transform:rotate(-20deg) scaleY(.38);z-index:2; }
.orbit-two { right:-20px;bottom:-40px;transform:rotate(25deg) scaleY(.28); }

.experience { min-height: 185px; margin: 12px 18px 0; border-radius: 7px; padding: 13px 16px 10px; }
.experience h2 { font-size: 20px; margin-bottom: 7px; }
.briefcase { display:inline-block;width:20px;height:16px;border:2px solid #35aff1;border-radius:3px;margin-right:7px;position:relative;vertical-align:-2px; }
.briefcase::before { content:""; position:absolute;width:8px;height:4px;border:2px solid #35aff1;border-bottom:0;border-radius:3px 3px 0 0;left:4px;top:-7px; }
.timeline { position: relative; }
.timeline::before { content:"";position:absolute;left:10px;top:17px;bottom:18px;width:2px;background:#20a6ef; }
.timeline article { min-height: 51px; display:grid;grid-template-columns:24px 1fr 115px;align-items:center;padding-left:0; }
.timeline-dot { width:9px;height:9px;border:2px solid #46bfff;border-radius:50%;background:#0e2a55;z-index:2;box-shadow:0 0 8px #20a6ef; }
.timeline h3 { margin:0;font-size:13px; }.timeline h3 b { color:#8fc8f4;font-weight:500; }
.timeline p { margin:3px 0 0;color:#aebfd5;font-size:10.5px; }
.timeline time { justify-self:end;font-size:11px;padding:6px 9px;border:1px solid rgba(86,150,207,.2);border-radius:5px;background:rgba(35,62,96,.55); }
.pin { display:inline-block;width:7px;height:7px;border:1px solid #5da7de;border-radius:50%;margin-right:4px; }

.bottom-grid { display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 18px 0; }
.bottom-grid article { min-height:110px;padding:12px 16px;border-radius:7px; }
.bottom-grid h2 { font-size:17px;margin-bottom:12px; }
.bottom-grid h3 { margin:0 0 4px;font-size:12.5px; }.bottom-grid p { margin:2px 0;color:#9fb2ca;font-size:10.5px; }
.education-copy { margin-left:56px; }
.graduation { display:inline-block;width:27px;height:16px;border:3px solid #258fd2;border-radius:3px;margin-right:8px;position:relative;vertical-align:-3px; }
.language-globe { display:inline-block;width:24px;height:24px;border:2px solid #29b1ed;border-radius:50%;margin-right:8px;vertical-align:-6px; }
.language-row { display:grid;grid-template-columns:28px 86px 1fr 58px;align-items:center;margin:7px 0;font-size:11.5px; }
.language-row i { height:1px;background:rgba(113,158,200,.22); }.language-row strong { font-weight:600; }.language-row > span:last-child { text-align:right;color:#9fb5ce; }
.flag { width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-size:10px; }.portugal { background:#1bb3a1;color:#f3df56; }.britain { background:#234784;color:#fff; }

.stats-row { display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 18px 0; }
.stats-row article { min-height:96px;border-radius:7px;padding:10px 12px; }
.github-card { display:grid;grid-template-columns:1.25fr repeat(3,1fr);align-items:center; }
.github-card h2 { font-size:14px; }.github-card h2 span { display:inline-block;margin-right:5px; }
.github-icon { width:20px;height:20px;border:2px solid #dcecf7;border-radius:50%;vertical-align:-5px; }
.stat { display:flex;flex-direction:column;border-left:1px solid rgba(118,169,211,.13);padding-left:10px; }
.stat strong { font-size:17px;color:#edf8ff; }.stat span { color:#91a9c5;font-size:9.5px;margin-top:3px; }
.contribution-card h2 { font-size:14px;margin-bottom:7px; }.trend { color:#20dcab;margin-right:6px; }
.contribution-grid { display:grid;grid-template-columns:repeat(26,1fr);grid-auto-flow:column;grid-template-rows:repeat(5,1fr);gap:3px;height:43px; }
.contribution-grid i { display:block;border-radius:1px;background:#153f57; }
.contribution-grid i.level-1 { background:#176e73 }.contribution-grid i.level-2 { background:#1b9480 }.contribution-grid i.level-3 { background:#22bf92 }.contribution-grid i.level-4 { background:#50dfac }

.connect { position:relative;min-height:112px;text-align:center;padding:12px 18px 14px;margin-top:12px;border-top:1px solid rgba(74,135,195,.18); }
.connect::before,.connect::after { content:"";position:absolute;left:-8%;right:-8%;bottom:-24px;height:70px;border-top:2px solid #1faef5;border-radius:50%;opacity:.7; }
.connect::after { bottom:-36px;transform:rotate(2deg);border-color:#1c75c8; }
.connect h2 { position:relative;z-index:3;font-size:20px;margin-bottom:12px; }
.connect nav { position:relative;z-index:3;display:flex;justify-content:center;gap:8px; }
.connect-link { min-width:150px;justify-content:center;height:34px;border-radius:7px;background:rgba(14,45,83,.9); }
.connect-link.linkedin { background:#145a9f; }.connect-link b { width:20px;height:20px;border-radius:4px;display:grid;place-items:center;background:rgba(255,255,255,.16); }

@media (min-width: 761px) {
  .portfolio { margin-top: 8px; margin-bottom: 9px; }
  .about { padding: 11px 16px 9px; }
  .globe-card { min-height: 220px; }
  .experience { padding: 11px 16px 8px; }
  .timeline article { min-height: 47px; }
  .bottom-grid article { min-height: 97px; padding: 10px 16px; }
  .stats-row article { min-height: 80px; padding: 8px 12px; }
  .connect { min-height: 100px; padding: 10px 18px 12px; }
}

@media (max-width: 760px) {
  .portfolio { width:100%;margin:0;border-radius:0; }
  .hero { height:190px; }.hero-art { opacity:.38;width:260px; }.code-mark { left:18px;font-size:48px;top:58px; }
  .hero-content { left:130px;top:35px; }.hero h1 { font-size:34px; }.role { font-size:15px; }.tagline { max-width:320px; }
  .about { grid-template-columns:46px 1fr; }.signature { display:none; }
  .skills-layout { grid-template-columns:1fr; }.globe-card { display:none; }
  .bottom-grid,.stats-row { grid-template-columns:1fr; }.github-card { grid-template-columns:1.25fr repeat(3,1fr); }
}

@media (max-width: 520px) {
  .hero { height:260px; }.hero-content { left:24px;right:24px;top:28px; }.hero-art { height:120px;bottom:-4px;opacity:.25; }.code-mark { display:none; }
  .hero-actions { flex-wrap:wrap; }.hero h1 { font-size:32px; }.tagline { max-width:none; }
  .about { grid-template-columns:38px 1fr;margin-left:8px;margin-right:8px;padding:12px 10px; }.about h2 { font-size:18px; }.about p { font-size:11.5px; }
  .skills-section,.experience,.bottom-grid,.stats-row { margin-left:8px;margin-right:8px; }.skills-grid { grid-template-columns:1fr; }.skill-card.wide { grid-column:auto; }
  .timeline article { grid-template-columns:24px 1fr; }.timeline time { grid-column:2;margin:4px 0 8px;justify-self:start; }
  .bottom-grid article { min-height:100px; }.github-card { grid-template-columns:1fr 1fr 1fr; }.github-card h2 { grid-column:1/-1; }
  .connect nav { flex-wrap:wrap; }.connect-link { min-width:145px; }.portfolio { overflow:hidden; }
}
```

</details>

<details>
<summary><code>script.js</code></summary>

```javascript
const grid = document.getElementById("contribution-grid");

if (grid) {
  for (let index = 0; index < 130; index += 1) {
    const cell = document.createElement("i");
    const level = (index * 7 + index % 11) % 5;
    cell.className = level ? `level-${level}` : "";
    grid.appendChild(cell);
  }
}
```

</details>

<details>
<summary><code>.github/workflows/snake.yml</code></summary>

```yaml
name: Generate Contribution Snake

on:
  schedule:
    - cron: "0 0 * * *"
  workflow_dispatch:
  push:
    branches:
      - main

permissions:
  contents: write

jobs:
  generate:
    runs-on: ubuntu-latest

    steps:
      - name: Generate snake animation
        uses: Platane/snk@v3
        with:
          github_user_name: HavenFox
          outputs: |
            dist/github-contribution-grid-snake.svg
            dist/github-contribution-grid-snake-dark.svg?palette=github-dark

      - name: Publish snake animation
        uses: crazy-max/ghaction-github-pages@v4
        with:
          target_branch: output
          build_dir: dist
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

</details>
