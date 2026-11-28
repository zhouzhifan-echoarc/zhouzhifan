import React from "react";
import { capabilities, profile, works } from "../data";
import { AppLink } from "../router";

function Eyebrow({ number, children, inverse = false }) {
  return (
    <p className={`section-eyebrow${inverse ? " section-eyebrow--inverse" : ""}`}>
      <span>{number}</span>
      {children}
    </p>
  );
}

function WorkCard({ work }) {
  const content = (
    <>
      <div className="work-image-wrap">
        <img
          src={work.image}
          alt={work.alt}
          width="1200"
          height="900"
          loading="lazy"
        />
        <span className="work-number" aria-hidden="true">
          {work.number}
        </span>
        {work.slug ? (
          <span className="work-arrow" aria-hidden="true">
            ↗
          </span>
        ) : (
          <span className="work-study">VISUAL STUDY</span>
        )}
      </div>
      <div className="work-copy">
        <div>
          <h3>{work.title}</h3>
          <p className="work-english">{work.english}</p>
        </div>
        <p className="work-description">{work.short}</p>
      </div>
    </>
  );

  if (work.slug) {
    return (
      <AppLink
        to={`/work/${work.slug}`}
        className="work-card"
        aria-label={`查看作品：${work.title}`}
      >
        {content}
      </AppLink>
    );
  }

  return <article className="work-card work-card--static">{content}</article>;
}

export function Home() {
  return (
    <>
      <section id="home" className="hero page-pad">
        <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit--two" aria-hidden="true" />
        <div className="hero-copy">
          <Eyebrow number="01">首屏 / DIGITAL MEDIA ART · PORTFOLIO 2026</Eyebrow>
          <h1>
            ZHOU
            <br />
            ZHIFAN
          </h1>
          <div className="hero-name-row">
            <strong>{profile.nameCn}</strong>
            <span>
              Visual Designer
              <br />& Digital Storyteller
            </span>
          </div>
          <h2>
            {profile.statement[0]}
            <br />
            {profile.statement[1]}
          </h2>
          <p className="hero-intro">{profile.intro}</p>
          <ul className="tag-row" aria-label="个人特质">
            {profile.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="button button--primary" href="#work">
              查看作品 / SELECTED WORK <span>↗</span>
            </a>
            <a className="button button--secondary" href="#contact">
              联系我 / CONTACT <span>↗</span>
            </a>
          </div>
        </div>

        <div className="hero-portrait">
          <span className="availability-badge">OPEN<br />TO WORK</span>
          <div className="portrait-ring">
            <img
              src="/assets/portrait.webp"
              alt="周芝帆的个人照片"
              width="960"
              height="1344"
              fetchPriority="high"
            />
          </div>
          <div className="portrait-caption">
            <span>MAKE THE FEELING VISIBLE.</span>
            <img src="/assets/logo-ink.png" alt="" aria-hidden="true" />
          </div>
          <p>BASED IN SHIYAN / 求职方向：太原</p>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>
          GRAPHIC DESIGN <span>✦</span> VIDEO EDITING <span>✦</span>{" "}
          SCRIPTWRITING <span>✦</span> CULTURAL TOURISM <span>✦</span> OPEN TO
          WORK <span>✦</span>
        </div>
      </div>

      <section id="about" className="about page-pad section-block">
        <div className="about-visual">
          <div className="about-portrait-ring">
            <img
              src="/assets/portrait.webp"
              alt="周芝帆的个人照片"
              width="960"
              height="1344"
              loading="lazy"
            />
          </div>
          <span className="enfj-badge">ENFJ<br />共情视角</span>
        </div>
        <div className="about-copy">
          <Eyebrow number="02">关于我 / ABOUT ME</Eyebrow>
          <h2>
            {profile.aboutTitle[0]}
            <br />
            {profile.aboutTitle[1]}
          </h2>
          <p>{profile.about}</p>
          <p className="about-en">{profile.aboutEn}</p>
          <ul className="tag-row">
            {profile.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="motion" className="motion section-block section-block--ink">
        <div className="page-pad">
          <Eyebrow number="03" inverse>
            创意转场 / MOTION
          </Eyebrow>
          <div className="motion-heading-row">
            <h2>让画面，替内容说话。</h2>
            <p>
              看见品牌，也理解节奏。以镜头、声音和视觉线索组织连续的观看体验。
            </p>
          </div>
          <div className="motion-grid">
            {[
              ["sound.webp", "看见 / SEE", "01", "黑金海报"],
              ["tide.webp", "理解 / FEEL", "02", "文化转译"],
              ["forms.webp", "转译 / SHIFT", "03", "形态解构"]
            ].map(([image, label, number, alt]) => (
              <figure key={label}>
                <div>
                  <img
                    src={`/assets/${image}`}
                    alt={alt}
                    width="1200"
                    height="800"
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span>{number}</span>
                  {label}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="motion-note">
            REFERO → 信息层级 / MOBBIN → 状态反馈 / MOTION + GSAP + LENIS →
            后续动态
          </p>
        </div>
      </section>

      <section id="direction" className="capabilities page-pad section-block">
        <Eyebrow number="04">能力方向 / DIRECTION</Eyebrow>
        <div className="capability-grid">
          {capabilities.map((item) => (
            <article key={item.number}>
              <div className="capability-title">
                <span>{item.number}</span>
                <h3>{item.title}</h3>
              </div>
              <p className="capability-en">{item.english}</p>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="works section-block section-block--ink">
        <div className="page-pad">
          <Eyebrow number="05" inverse>
            作品进行中 / IN PROGRESS
          </Eyebrow>
          <div className="works-heading-row">
            <h2>
              作品进行中，
              <br />
              表达正在发生。
            </h2>
            <div>
              <p>用视觉建立秩序，用故事留下记忆。</p>
              <small>04 PROJECTS · 2024—2026</small>
            </div>
          </div>
          <div className="works-grid">
            {works.map((work) => (
              <WorkCard key={work.title} work={work} />
            ))}
          </div>
        </div>
      </section>

      <section id="quote" className="quote section-block">
        <div className="page-pad">
          <Eyebrow number="06">观点引语 / QUOTE</Eyebrow>
          <blockquote>「先理解人，再回应问题。」</blockquote>
          <div className="quote-bottom">
            <p>
              共情不是装饰，而是让设计判断更准确的方法。它帮助我找到内容真正的重心，再决定形式如何发生。
            </p>
            <span>EMPATHY → INSIGHT → FORM</span>
          </div>
          <div className="quote-orbit" aria-hidden="true" />
        </div>
      </section>

      <section id="contact" className="contact section-block section-block--ink">
        <div className="page-pad contact-layout">
          <div className="contact-copy">
            <Eyebrow number="07" inverse>
              联系与机会 / CONTACT
            </Eyebrow>
            <h2>
              一起做点
              <br />
              能被记住的东西。
            </h2>
            <p className="contact-english">LET’S MAKE SOMETHING MEMORABLE.</p>
            <p className="contact-status">
              求职中 / OPEN TO WORK IN TAIYUAN
            </p>
            <a className="button button--primary" href={`mailto:${profile.email}`}>
              写邮件 / SAY HELLO <span>↗</span>
            </a>
          </div>
          <address className="contact-card">
            <h3>聊聊你的下一个想法。</h3>
            <dl>
              <div>
                <dt>EMAIL</dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </dd>
              </div>
              <div>
                <dt>PHONE</dt>
                <dd>
                  <a href={`tel:${profile.phone}`}>{profile.phone}</a>
                </dd>
              </div>
              <div>
                <dt>BASED IN</dt>
                <dd>十堰 / 太原求职</dd>
              </div>
            </dl>
          </address>
        </div>
      </section>
    </>
  );
}
