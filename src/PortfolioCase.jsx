import { useEffect } from 'react';
import './portfolio-case.css';

const baseUrl = import.meta.env.BASE_URL;
const assetBase = 'https://cdn.jsdelivr.net/gh/peachai766-debug/portfolio01@main/public/assets/';
const asset = path => `${assetBase}${path}`;

const imageRange = (folder, start, end) => Array.from(
  { length: end - start + 1 },
  (_, index) => asset(`${folder}/page-${String(start + index).padStart(2, '0')}.jpg`),
);

export const caseStudies = {
  '/project/suisui-duck': {
    key: 'ip',
    index: '02',
    title: '碎碎鸭',
    titleEn: 'SUISUIYA',
    kicker: 'IP CHARACTER DESIGN · 2026',
    hero: asset('project-ip-cover.png'),
    accent: '#efc77f',
    overviewTitle: '让一件古老瓷器，\n成为年轻人的文化伙伴。',
    overview: [
      '景德镇御窑曾是古时皇家瓷坊，沉睡的古瓷大多静静陈列在展馆中，很难拉近与年轻人的距离。项目以明成化素三彩鸭形香薰为灵感，创造 IP 形象“碎碎鸭”。',
      '角色以拟人化、年轻化的方式唤醒古老瓷器，让文物走出博物馆，成为可以相伴、互动并持续衍生的暖心文化符号。',
    ],
    meta: [['ROLE', 'IP 设计 / 视觉设计'], ['OUTPUT', '角色系统 · 海报 · 文创'], ['YEAR', '2026']],
    introImage: asset('ip-detail/page-02.jpg'),
    endTitle: '古物新生，\n寻觅永恒。',
    chapters: [
      {
        no: '01', label: 'ORIGIN & CONCEPT', title: '从文物原型中，\n找到角色的生命力。',
        summary: '从明成化素三彩鸭形香薰的造型、色彩与修复痕迹出发，将脸部创口贴转化为“破碎后重获新生”的核心视觉符号。',
        images: imageRange('ip-detail', 3, 6),
      },
      {
        no: '02', label: 'CHARACTER SYSTEM', title: '嘴贱心软，\n话痨又敏感。',
        summary: '以贱萌性格统一角色表达，通过三视图、特征说明、表情系统与服装延展，建立完整且易识别的角色资产。',
        images: imageRange('ip-detail', 7, 12), dark: true,
      },
      {
        no: '03', label: 'SCENE EXTENSION', title: '让角色进入生活，\n也进入故事。',
        summary: '通过陶瓷修复、考古探索与日常互动场景，让碎碎鸭拥有可持续叙事的职业、动作和空间体验。',
        images: imageRange('ip-detail', 13, 15),
      },
      {
        no: '04', label: 'CAMPAIGN VISUALS', title: '把角色故事，\n转化为传播画面。',
        summary: '围绕“碎碎鸭修文物”主题完成主视觉、系列海报、漫画与传播物料，连接传统文化与年轻视觉语境。',
        images: imageRange('ip-detail', 16, 20), dark: true,
      },
      {
        no: '05', label: 'CULTURAL PRODUCTS', title: '从一个 IP，\n延展出可触摸的陪伴。',
        summary: '将角色应用于钥匙扣、徽章、文具、布袋、包装与户外广告，验证 IP 在文创周边和线下传播中的延展能力。',
        images: imageRange('ip-detail', 21, 28),
      },
    ],
  },
  '/project/qyer-redesign': {
    key: 'app',
    index: '03',
    title: '穷游 App 改版',
    titleEn: 'QYER REDESIGN',
    kicker: 'APP UI/UX REDESIGN · 2026',
    hero: asset('project-app.jpg'),
    accent: '#82ddc2',
    overviewTitle: '为年轻旅行者，\n重建发现与分享的旅程。',
    overview: [
      '穷游是一站式旅游资讯、攻略、社区与行程规划平台，也承载着用户记录和分享旅途风景与心情的需求。旧版产品长期偏重预订业务，内容社区吸引力逐渐不足。',
      '本次改版面向年轻自由行用户，强化图文种草、话题互动、同好社交与优质 UGC 内容曝光，并重新梳理首页、目的地、社区、个人中心和搜索体验。',
    ],
    meta: [['ROLE', 'UI/UX / 视觉设计'], ['OUTPUT', '用户研究 · IP · App 改版'], ['YEAR', '2026']],
    introImage: asset('app-detail/page-01.jpg'),
    endTitle: '出发之前，\n先发现有趣世界。',
    chapters: [
      {
        no: '01', label: 'RESEARCH & INSIGHT', title: '从真实问题出发，\n重新理解年轻旅行者。',
        summary: '结合用户调研、用户洞察与竞品分析，识别社区权重不足、视觉缺乏活力、内容形式单一和社交链路缺失等核心问题。',
        images: imageRange('app-detail', 2, 4),
      },
      {
        no: '02', label: 'BRAND & IP', title: '用年轻化 IP，\n强化品牌识别。',
        summary: '围绕穷游小企鹅建立角色系统、情绪版、启动页与情感化弹窗，让品牌在功能体验之外拥有更鲜明的陪伴感。',
        images: imageRange('app-detail', 5, 6), dark: true,
      },
      {
        no: '03', label: 'VISUAL SYSTEM', title: '建立统一规范，\n让体验清晰而有活力。',
        summary: '统一颜色、字体、圆角、栅格和图标语言，并重新设计引导流程与账户入口，为后续页面改版建立稳定基础。',
        images: imageRange('app-detail', 7, 10),
      },
      {
        no: '04', label: 'CORE EXPERIENCE', title: '从首页到社区，\n重构旅行内容路径。',
        summary: '重构首页与目的地信息层级，新增社区内容入口，并优化个人中心，让浏览、种草、交流和创作形成连续体验。',
        images: imageRange('app-detail', 11, 14), dark: true,
      },
      {
        no: '05', label: 'DISCOVERY & SUMMARY', title: '让搜索与榜单，\n继续承接旅行灵感。',
        summary: '通过搜索结果、甄选趣玩榜与完整页面概览，补全从发现兴趣到规划出发的内容闭环。',
        images: imageRange('app-detail', 15, 17),
      },
    ],
  },
};

export default function PortfolioCase({ data }) {
  useEffect(() => {
    document.title = `${data.title} — 刘宗佑`;
    window.scrollTo(0, 0);
    const nodes = document.querySelectorAll('[data-case-reveal]');
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.06 },
    );
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [data]);

  return (
    <div className={`case-page case-${data.key}`} style={{ '--case-accent': data.accent }}>
      <header className="case-nav">
        <a href={`${baseUrl}#works`}>返回作品</a><span>ZY / PROJECT {data.index}</span><a href="#case-overview">项目概述</a>
      </header>
      <main>
        <section className="case-hero">
          <p className="case-kicker">{data.kicker}</p>
          <figure data-case-reveal><img src={data.hero} alt={`${data.title}项目封面`} /></figure>
          <h1><span>{data.title}</span><small>{data.titleEn}</small></h1>
        </section>

        <section className="case-overview" id="case-overview">
          <div className="case-overview-heading" data-case-reveal><p>PROJECT OVERVIEW</p><h2>{data.overviewTitle.split('\n').map(line => <span key={line}>{line}</span>)}</h2></div>
          <div className="case-overview-body" data-case-reveal>
            <div>{data.overview.map(text => <p key={text}>{text}</p>)}</div>
            <dl>{data.meta.map(([term, description]) => <div key={term}><dt>{term}</dt><dd>{description}</dd></div>)}</dl>
          </div>
        </section>

        <figure className="case-intro-media" data-case-reveal><img src={data.introImage} alt={`${data.title}项目介绍`} /></figure>

        {data.chapters.map(chapter => (
          <section className={`case-chapter${chapter.dark ? ' is-dark' : ''}`} key={chapter.no}>
            <div className="case-chapter-heading" data-case-reveal>
              <p>{chapter.no} · {chapter.label}</p>
              <h2>{chapter.title.split('\n').map(line => <span key={line}>{line}</span>)}</h2>
              <div><b>{chapter.no}</b><p>{chapter.summary}</p></div>
            </div>
            <div className="case-media-grid">
              {chapter.images.map((image, index) => <figure data-case-reveal key={image}><img src={image} alt={`${chapter.label} ${index + 1}`} /></figure>)}
            </div>
          </section>
        ))}

        <section className="case-end">
          <p>PROJECT {data.index} / COMPLETE</p><h2>{data.endTitle.split('\n').map(line => <span key={line}>{line}</span>)}</h2>
          <a href={`${baseUrl}#works`}><strong>返回作品展示</strong><small>BACK TO SELECTED WORKS</small></a>
          <footer><span>刘宗佑 · ZONGYOU LIU</span><span>VISUAL / UI / AIGC</span><span>© 2026</span></footer>
        </section>
      </main>
    </div>
  );
}
