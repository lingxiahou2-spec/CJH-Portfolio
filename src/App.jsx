import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Layers3,
  Mail,
  Menu,
  Palette,
  Sparkles,
  WandSparkles,
  X,
} from "lucide-react";
import {
  navItems,
  processSteps,
  profile,
  skillTabs,
  stats,
  workCategories,
  works,
} from "./data/portfolioData";

function useRevealOnScroll() {
  useEffect(() => {
    const targets = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
}

function usePointerGlow() {
  useEffect(() => {
    const updatePointer = (event) => {
      const x = `${event.clientX}px`;
      const y = `${event.clientY}px`;
      document.documentElement.style.setProperty("--pointer-x", x);
      document.documentElement.style.setProperty("--pointer-y", y);
    };

    window.addEventListener("pointermove", updatePointer);
    return () => window.removeEventListener("pointermove", updatePointer);
  }, []);
}

function SectionHeading({ kicker, title, text }) {
  return (
    <div className="section-heading" data-reveal>
      <span className="eyebrow">{kicker}</span>
      <div className="section-heading__body">
        <h2>{title}</h2>
        {text ? <p>{text}</p> : null}
      </div>
    </div>
  );
}

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <a className="brand-mark" href="#top" aria-label="返回顶部" onClick={closeMenu}>
        <span>AI</span>
        <strong>视觉设计师</strong>
      </a>

      <nav className="desktop-nav" aria-label="主导航">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="header-cta" href="#contact">
        <Mail size={16} />
        联系我
      </a>

      <button
        className="icon-button mobile-toggle"
        type="button"
        aria-label={isOpen ? "关闭菜单" : "打开菜单"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div className={`mobile-panel ${isOpen ? "is-open" : ""}`}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
        <a className="mobile-panel__cta" href="#contact" onClick={closeMenu}>
          发送合作意向
          <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-visual" aria-hidden="true">
        <img src="/assets/hero-dreamcore.png" alt="" />
      </div>
      <div className="hero-mist" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-copy" data-reveal>
          <span className="hero-label">
            <Sparkles size={16} />
            新中式梦核视觉 / Portfolio Template
          </span>
          <h1>
            {profile.name}
            <span>{profile.role}</span>
          </h1>
          <p className="hero-direction">{profile.direction}</p>
          <p className="hero-headline">{profile.headline}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#works">
              查看作品模板
              <ArrowUpRight size={18} />
            </a>
            <a className="ghost-button" href="/assets/portfolio-placeholder.pdf" download>
              <Download size={18} />
              简历占位
            </a>
          </div>
        </div>

        <div className="hero-panel" data-reveal>
          <div className="hero-panel__top">
            <span>求职定位</span>
            <strong>AI视觉设计师</strong>
          </div>
          <div className="hero-panel__line" />
          <p>品牌视觉 / 生成式图像 / UI体验 / 动效分镜</p>
          <div className="hero-panel__tags">
            <span>东方色彩</span>
            <span>梦核质感</span>
            <span>高效产出</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeading
          kicker="About / 简介"
          title="把 AI 当作创意加速器，而不是替代审美判断。"
          text="这里先保留模板文案，你可以替换为个人经历、教育背景、目标城市、岗位偏好和代表能力。"
        />

        <div className="about-grid">
          <div className="about-card" data-reveal>
            <div className="about-card__icon">
              <WandSparkles size={22} />
            </div>
            <p>{profile.note}</p>
            <div className="about-meta">
              <span>{profile.location}</span>
              <span>Available for Interview</span>
            </div>
          </div>

          <div className="stats-grid" data-reveal>
            {stats.map((item) => (
              <div className="stat-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [activeTab, setActiveTab] = useState(skillTabs[0].id);
  const currentTab = skillTabs.find((tab) => tab.id === activeTab) ?? skillTabs[0];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionHeading
          kicker="Skills / 技能"
          title="从视觉语言到 AI 工作流，都需要可解释、可落地。"
          text="点击不同能力模块，后续可替换为你的真实工具栈、专业能力与岗位关键词。"
        />

        <div className="skill-shell" data-reveal>
          <div className="tab-list" role="tablist" aria-label="技能分类">
            {skillTabs.map((tab) => (
              <button
                key={tab.id}
                className={activeTab === tab.id ? "is-active" : ""}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="skill-panel">
            <div>
              <span className="eyebrow">Current Focus</span>
              <h3>{currentTab.title}</h3>
              <p>{currentTab.description}</p>
            </div>
            <div className="skill-tags">
              {currentTab.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Works() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const filteredWorks = useMemo(() => {
    if (activeCategory === "全部") return works;
    return works.filter((work) => work.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="works" className="section works-section">
      <div className="container">
        <SectionHeading
          kicker="Selected Works / 作品"
          title="先用占位项目搭好结构，之后替换成你的真实案例。"
          text="分类切换已配置完成，适合放品牌视觉、海报、插画、动效和 UI 项目。"
        />

        <div className="filter-bar" data-reveal>
          {workCategories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "is-active" : ""}
              type="button"
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="works-grid" aria-live="polite">
          {filteredWorks.map((work) => (
            <article className="work-card" data-reveal key={work.id}>
              <a href="#contact" aria-label={`${work.title}，联系后替换为项目详情页`}>
                <div className="work-card__image">
                  <img src={work.image} alt={`${work.title}占位图`} loading="lazy" />
                  <span>{work.category}</span>
                </div>
                <div className="work-card__body">
                  <div className="work-card__meta">
                    <span>{work.year}</span>
                    <ArrowUpRight size={18} />
                  </div>
                  <h3>{work.title}</h3>
                  <p className="work-card__subtitle">{work.subtitle}</p>
                  <p>{work.summary}</p>
                  <div className="work-card__tags">
                    {work.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="section process-section">
      <div className="container">
        <SectionHeading
          kicker="Process / 流程"
          title="让招聘方看见你的思考，而不只是看见好看的图。"
          text="这里可以替换为你真实的项目方法论，也可以放置作品集章节导航。"
        />

        <div className="process-list">
          {processSteps.map((step) => (
            <article className="process-item" data-reveal key={step.number}>
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-shell" data-reveal>
        <div>
          <span className="eyebrow">Contact / 联系</span>
          <h2>准备好替换成你的真实作品后，就可以投递了。</h2>
          <p>
            可把这里改成邮箱、微信二维码、领英、Behance、站酷或个人简历链接。
          </p>
        </div>
        <div className="contact-actions">
          <a className="primary-button" href={`mailto:${profile.email}`}>
            <Mail size={18} />
            发送邮件
          </a>
          <button className="ghost-button" type="button" onClick={copyEmail}>
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? "已复制" : "复制邮箱"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useRevealOnScroll();
  usePointerGlow();

  return (
    <>
      <div className="pointer-glow" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Works />
        <Process />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container">
          <span>© 2026 {profile.name} · AI Visual Designer Portfolio</span>
          <div>
            <Palette size={16} />
            <Layers3 size={16} />
            <Sparkles size={16} />
          </div>
        </div>
      </footer>
    </>
  );
}
