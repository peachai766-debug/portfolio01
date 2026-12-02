import { useEffect } from 'react';
import './project-detail.css';

const baseUrl = import.meta.env.BASE_URL;
const assetBase = 'https://cdn.jsdelivr.net/gh/peachai766-debug/portfolio01@main/public/assets/';
const asset = path => `${assetBase}${path}`;

const chapters = [
  {
    no: '01',
    eyebrow: 'STRATEGY & GOALS',
    title: '从即时配送，\n到有温度的品牌体验。',
    intro: '以“分钟级全城配送”为核心卖点，把速度、温度与年轻化表达整合为一套可延展的活动视觉。',
    images: [asset('meituan-detail/page-2.jpg')],
  },
  {
    no: '02',
    eyebrow: 'VISUAL EXPLORATION',
    title: '让品牌黄成为\n一眼可识别的情绪入口。',
    intro: '围绕烟火相伴、鲜食临门、即刻欢愉三个方向展开视觉探索，并以原木、绿植与治愈型 IP 弱化商业广告的生硬感。',
    images: [asset('meituan-detail/page-3.jpg'), asset('meituan-detail/page-4.jpg')],
  },
  {
    no: '03',
    eyebrow: 'AIGC WORKFLOW',
    title: '把 AI 放进流程，\n而不是放在结果之前。',
    intro: '从需求转化、创意拆解到场景生成与后期合成，建立豆包、星流、Photoshop 与 Illustrator 协同的完整工作流。',
    images: [asset('meituan-detail/page-5.jpg'), asset('meituan-detail/page-6.jpg')],
    dark: true,
  },
  {
    no: '04',
    eyebrow: 'CO-BRANDED VISUALS',
    title: '同一套视觉语言，\n适配不同品牌性格。',
    intro: '为海底捞、星巴克、瑞幸构建联名延展，在统一识别中保留各自的色彩、场景与消费氛围。',
    images: [
      asset('meituan-detail/partners/haidilao.jpg'),
      asset('meituan-detail/partners/luckin.jpg'),
      asset('meituan-detail/partners/starbucks.jpg'),
    ],
  },
  {
    no: '05',
    eyebrow: 'H5 EXPERIENCE',
    title: '把活动内容组织成\n清晰的参与路径。',
    intro: '从头部主视觉、神券福利到免单、裂变与商家导购，以模块化信息架构承接活动传播和转化目标。',
    images: [asset('meituan-detail/page-8.jpg'), asset('meituan-detail/page-9.jpg')],
    dark: true,
  },
];

export default function ProjectDetail() {
  useEffect(() => {
    document.title = '双十狂欢美食直达 — 刘宗佑';
    window.scrollTo(0, 0);
    const nodes = document.querySelectorAll('[data-project-reveal]');
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.08 },
    );
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="project-page">
      <header className="project-nav">
        <a href={`${baseUrl}#works`}>← 返回作品</a>
        <span>ZY / PROJECT 01</span>
        <a href="#overview">项目概述</a>
      </header>

      <main>
        <section className="project-hero">
          <div className="project-hero-media" data-project-reveal>
            <img src={asset('project-aigc-cover.png')} alt="双十狂欢美食直达项目封面" />
          </div>
          <p className="project-kicker">AIGC ASSISTED CAMPAIGN · 2026</p>
          <h1><span>双十狂欢</span><span>美食直达</span></h1>
          <a className="project-scroll" href="#overview">SCROLL TO EXPLORE</a>
        </section>

        <section className="project-overview" id="overview">
          <div className="project-overview-title" data-project-reveal>
            <p>PROJECT OVERVIEW</p>
            <h2>为速度加入温度，<br />让即时配送被看见。</h2>
          </div>
          <div className="project-overview-grid" data-project-reveal>
            <div className="project-overview-copy">
              <p>当下即时消费需求全面升级，消费者愈发看重配送速度与服务体验。叠加双 11 大促热潮，本地即时配送市场迎来新的增长契机。</p>
              <p>本项目以美团超级闪送“分钟级全城配送”为核心优势，面向年轻用户打造治愈卡通 IP 门店场景，传递便捷、温暖的配送服务理念。</p>
            </div>
            <dl>
              <div><dt>ROLE</dt><dd>视觉设计 / AIGC 设计</dd></div>
              <div><dt>TOOLS</dt><dd>豆包 · 星流 · PS · AI</dd></div>
              <div><dt>YEAR</dt><dd>2026</dd></div>
            </dl>
          </div>
        </section>

        <figure className="project-poster project-poster-intro" data-project-reveal>
          <img src={asset('meituan-detail/page-1.jpg')} alt="项目背景、设计思考与 AIGC 流程" />
        </figure>

        {chapters.map((chapter, index) => (
          <section className={`project-chapter${chapter.dark ? ' is-dark' : ''}`} key={chapter.no}>
            <div className="chapter-heading" data-project-reveal>
              <p>{chapter.no} · {chapter.eyebrow}</p>
              <h2>{chapter.title.split('\n').map(line => <span key={line}>{line}</span>)}</h2>
              <div className="chapter-summary"><span>{chapter.no.padStart(2, '0')}</span><p>{chapter.intro}</p></div>
            </div>
            <div className={`chapter-media chapter-media-${chapter.images.length}`}>
              {chapter.images.map((image, imageIndex) => (
                <figure key={image} data-project-reveal>
                  <img src={image} alt={`${chapter.title.replace('\n', '')}视觉展示 ${imageIndex + 1}`} />
                </figure>
              ))}
            </div>
          </section>
        ))}

        <section className="project-end">
          <p>PROJECT 01 / COMPLETE</p>
          <h2>速度抵达，<br />好物也抵达。</h2>
          <a href={`${baseUrl}#works`}><span>返回作品展示</span><small>BACK TO SELECTED WORKS</small></a>
          <footer><span>刘宗佑 · ZONGYOU LIU</span><span>VISUAL / UI / AIGC</span><span>© 2026</span></footer>
        </section>
      </main>
    </div>
  );
}
