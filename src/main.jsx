import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ChromaGrid from './ChromaGrid';
import ProjectDetail from './ProjectDetail';
import PortfolioCase, { caseStudies } from './PortfolioCase';
import './styles.css';

const baseUrl = import.meta.env.BASE_URL;
const assetBase = 'https://cdn.jsdelivr.net/gh/peachai766-debug/portfolio01@main/public/assets/';
const asset = path => `${assetBase}${path}`;
const page = path => `${baseUrl}${path.replace(/^\//, '')}`;

const projects = [
  {
    index: '01',
    title: '双十狂欢美食直达',
    type: 'AIGC · 运营视觉',
    year: '2026',
    image: asset('project-aigc-cover.png'),
    subtitle: 'AIGC 辅助运营视觉 · 2026',
    accent: '#FFC515',
    description: '以治愈系卡通 IP 门店场景，回应即时配送的速度与温度。',
    url: page('project/aigc-food'),
  },
  {
    index: '02',
    title: '碎碎鸭',
    type: 'IP 形象 · 文化创新',
    year: '2026',
    image: asset('project-ip-cover.png'),
    subtitle: 'IP 形象与文化创新 · 2026',
    accent: '#F1C77F',
    description: '从明成化素三彩鸭形香薰出发，让传统文物成为年轻、可互动的文化符号。',
    url: page('project/suisui-duck'),
  },
  {
    index: '03',
    title: '穷游 App 改版',
    type: 'UI/UX · 产品视觉',
    year: '2026',
    image: asset('project-app.jpg'),
    subtitle: 'App UI/UX 改版 · 2026',
    accent: '#82DDC2',
    description: '围绕年轻旅行者重构首页、目的地、社区与个人中心的视觉体验。',
    url: page('project/qyer-redesign'),
  },
];

const strengths = [
  {
    no: '01',
    title: '视觉整合',
    label: 'VISUAL SYSTEM',
    text: '从概念、构图到版式细节，保持完整且统一的视觉表达。',
    image: asset('capability-visual.png'),
  },
  {
    no: '02',
    title: 'AIGC 协作',
    label: 'AI WORKFLOW',
    text: '把 AI 作为创意伙伴，完成参考分析、素材生成与视觉迭代。',
    image: asset('capability-aigc.png'),
  },
  {
    no: '03',
    title: '体验意识',
    label: 'USER EXPERIENCE',
    text: '关注信息层级、阅读路径与真实使用场景，而不止于画面本身。',
    image: asset('capability-experience.png'),
  },
];

const heroImages = [
  asset('float-01.webp'),
  asset('float-02.jpg'),
  asset('float-03.jpg'),
  asset('float-04.jpg'),
  asset('float-05.jpg'),
  asset('float-06.jpg'),
  asset('float-07.png'),
];

function Arrow({ diagonal = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {diagonal ? (
        <path d="M6 18 18 6M9 6h9v9" />
      ) : (
        <path d="M5 12h14m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function WorksSection() {
  return (
    <section className="works section-shell" id="works">
      <div className="works-heading" data-reveal>
        <p className="eyebrow">01 · SELECTED WORKS</p>
        <h2>作品展示。</h2>
      </div>
      <div className="works-grid" data-reveal>
        <ChromaGrid
          items={projects}
          reveal="spotlight"
          columns={3}
          minCardWidth={180}
          gap={12}
          radius={260}
          aspectRatio="3 / 2"
          cardRadius={22}
          showInfo
          frame={false}
          softness={0.6}
          damping={0.45}
          fadeOut={0.6}
          theme="dark"
          grayscale={0}
          dim={0}
          glow={0.5}
          borderGlow={1}
          className="portfolio-chroma"
        />
      </div>
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const trailRef = useRef(null);
  const trailIndexRef = useRef(0);
  const lastTrailPointRef = useRef(null);

  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.16 },
    );
    items.forEach((item) => observer.observe(item));
    const hashTarget = window.location.hash && document.querySelector(window.location.hash);
    if (hashTarget) requestAnimationFrame(() => hashTarget.scrollIntoView({ block: 'start' }));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const moveHero = (event) => {
    if (event.pointerType === 'touch' || !trailRef.current || !heroRef.current) return;

    const rect = heroRef.current.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const lastPoint = lastTrailPointRef.current;
    const distance = lastPoint ? Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y) : Infinity;

    // The reference site leaves deliberate gaps between images instead of
    // producing a dense stream on every mouse event.
    if (distance < 105) return;
    lastTrailPointRef.current = point;

    const image = document.createElement('img');
    image.src = heroImages[trailIndexRef.current % heroImages.length];
    image.alt = '';
    image.className = 'cursor-trail-image';
    image.style.left = `${point.x}px`;
    image.style.top = `${point.y}px`;
    image.style.setProperty('--trail-tilt', `${((trailIndexRef.current % 5) - 2) * 1.2}deg`);
    image.style.zIndex = String(10 + trailIndexRef.current);
    trailIndexRef.current += 1;
    trailRef.current.appendChild(image);

    image.addEventListener('animationend', () => image.remove(), { once: true });
  };

  const resetHero = () => {
    lastTrailPointRef.current = null;
  };

  return (
    <>
      <header className="topbar">
        <a className="monogram" href="#home" aria-label="返回首页">ZY<span /></a>
        <nav className={menuOpen ? 'nav is-open' : 'nav'} aria-label="主导航">
          <a href="#about" onClick={closeMenu}>关于</a>
          <a href="#works" onClick={closeMenu}>作品</a>
          <a href="#strengths" onClick={closeMenu}>能力</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>联系我 <Arrow diagonal /></a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="切换菜单" aria-expanded={menuOpen}>
          <span /><span />
        </button>
      </header>

      <main>
        <section className="hero" id="home" ref={heroRef} onPointerMove={moveHero} onPointerLeave={resetHero}>
          <div className="hero-grain" />
          <div className="cursor-trail" ref={trailRef} aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-pill">Hi, I’m 刘宗佑 · Zongyou Liu</div>
            <h1 aria-label="视觉设计，连接 UI 与 AIGC，用清晰传递创意。">
              <span className="hero-line"><i>视觉设计，连接</i></span>
              <span className="hero-line"><i>UI、AIGC 与品牌</i></span>
              <span className="hero-line"><i>用清晰传递创意。</i></span>
            </h1>
          </div>
        </section>

        <WorksSection />

        <section className="about section-shell" id="about">
          <div className="about-heading" data-reveal>
            <p className="eyebrow">02 · PROFILE</p>
            <h2>个人经历。</h2>
          </div>

          <div className="profile-form" data-reveal>
            <div className="profile-field">
              <p className="profile-label">姓名 / Name*</p>
              <p className="profile-value">刘宗佑 <span>Zongyou Liu</span></p>
            </div>
            <div className="profile-field">
              <p className="profile-label">教育背景 / Education*</p>
              <p className="profile-value">湖北美术学院 · 视觉传达设计 · 全日制本科 <span>2024.09—2028.06</span></p>
            </div>
            <div className="profile-field">
              <p className="profile-label">所在地与联系方式 / Contact*</p>
              <div className="profile-value profile-contact">
                <span>湖北省武汉市</span>
                <a href="tel:18008647330">180 0864 7330</a>
                <a href="mailto:879016015@qq.com">879016015@qq.com</a>
              </div>
            </div>

            <div className="profile-field experience-field">
              <p className="profile-label">实习经历 / Experience*</p>
              <article className="experience-row">
                <div><h3>武汉本岸设计工作室</h3><p>设计实习生</p></div>
                <time>2026.07—2026.09</time>
                <p>负责平面视觉、品牌物料、宣传排版、文创视觉及独立品牌海报设计；掌握商业设计流程，并持续探索 AIGC 辅助创作。</p>
              </article>
              <article className="experience-row">
                <div><h3>武汉水木画苑</h3><p>美术助教实习生</p></div>
                <time>2024.06—2025.09</time>
                <p>协助日常美术教学与课程物料制作，完成画室招生海报及课堂宣传图，建立色彩、构图和版式审美基础。</p>
              </article>
              <article className="experience-row">
                <div><h3>湖北美术学院学生会</h3><p>宣传部干事</p></div>
                <time>在校期间</time>
                <p>负责学院活动视觉宣传，独立制作活动海报与推文配图，参与视觉统筹、素材整理和宣传物料落地。</p>
              </article>
            </div>

            <div className="profile-field">
              <p className="profile-label">专业方向 / Focus*</p>
              <div className="profile-pills"><span className="is-active">视觉设计</span><span>UI 设计</span><span>AIGC 设计</span><span>品牌设计</span><span>IP 设计</span></div>
            </div>
            <div className="profile-field">
              <p className="profile-label">设计工具 / Tools*</p>
              <div className="profile-pills"><span>Figma</span><span>Photoshop</span><span>Illustrator</span><span>After Effects</span><span>豆包</span><span>星流</span></div>
            </div>
            <div className="profile-field">
              <p className="profile-label">荣誉奖项 / Awards*</p>
              <div className="profile-pills"><span>湖北美术学院习作奖</span><span>湖北美术学院留存作品</span><span>国家奖学金</span></div>
            </div>
          </div>
        </section>

        <section className="strengths section-shell" id="strengths">
          <div className="section-index" data-reveal><span>03</span><p>CAPABILITIES<br />个人优势</p></div>
          <div className="strengths-heading" data-reveal>
            <p className="eyebrow">EDITORIAL CAPABILITY INDEX</p>
            <h2>不只完成画面，<br />也建立一套可靠的设计过程。</h2>
          </div>
          <div className="strength-grid">
            {strengths.map((item) => (
              <article key={item.no} data-reveal>
                <div className="strength-number">{item.no}</div>
                <div className="strength-copy"><p className="strength-label">{item.label}</p><h3>{item.title}</h3><p>{item.text}</p></div>
                <figure className="strength-media"><img src={item.image} alt={`${item.title}抽象视觉`} loading="lazy" /></figure>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-inner">
            <div className="contact-profile" data-reveal>
              <div className="contact-identity">
                <p>感谢浏览我的作品。</p>
                <h2>刘宗佑<span>Zongyou Liu</span></h2>
                <a href="mailto:879016015@qq.com">879016015@qq.com</a>
                <a href="tel:18008647330">180 0864 7330</a>
              </div>
              <div className="contact-details">
                <article><h3>求职方向</h3><p>视觉设计 · UI 设计 · AIGC 设计</p><p>求职 / 实习机会</p></article>
                <article><h3>所在地</h3><p>湖北省武汉市</p></article>
                <article className="contact-links"><h3>联系我</h3><a href="mailto:879016015@qq.com">邮箱 879016015@qq.com</a><a href="tel:18008647330">电话 180 0864 7330</a></article>
              </div>
            </div>
            <footer>
              <p>© 2026 ZONGYOU LIU</p>
              <p>DESIGNED WITH CLARITY & PURPOSE</p>
              <a href="#home">BACK TO TOP ↑</a>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}

const normalizedPath = `/${window.location.pathname
  .slice(baseUrl.length)
  .replace(/^\/+|\/+$/g, '')}`;
const isAigcProject = normalizedPath === '/project/aigc-food';
const caseStudy = caseStudies[normalizedPath];

createRoot(document.getElementById('root')).render(
  <React.StrictMode>{isAigcProject ? <ProjectDetail /> : caseStudy ? <PortfolioCase data={caseStudy} /> : <App />}</React.StrictMode>,
);
