import React from "react";
import { caseStudies, profile } from "../data";
import { AppLink } from "../router";

function CaseEyebrow({ index, children, inverse = false }) {
  return (
    <p className={`section-eyebrow${inverse ? " section-eyebrow--inverse" : ""}`}>
      <span>{index}</span>
      {children}
    </p>
  );
}

function CaseHero({ study }) {
  const isDark = study.theme === "dark";

  return (
    <section className={`case-hero case-hero--${study.slug} page-pad`}>
      <div className="case-hero-copy">
        <CaseEyebrow index={study.index} inverse={isDark}>
          {study.eyebrow}
        </CaseEyebrow>
        <h1>{study.title}</h1>
        <p className="case-english">{study.english}</p>
        <h2>{study.lead}</h2>
        <p className="case-intro">{study.intro}</p>

        {study.meta ? (
          <dl className="case-meta">
            {study.meta.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {study.tags ? (
          <ul className="tag-row">
            {study.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
      </div>

      <figure className="case-hero-visual">
        <img
          src={study.image}
          alt={study.alt}
          width="1200"
          height="1500"
          fetchPriority="high"
        />
        <img
          className="case-signature"
          src={isDark ? "/assets/logo-white.png" : "/assets/logo-ink.png"}
          alt=""
          aria-hidden="true"
        />
      </figure>
    </section>
  );
}

function SoundCase({ study }) {
  return (
    <>
      <section className="case-challenge case-challenge--sound">
        <div className="page-pad">
          <CaseEyebrow index="01" inverse>
            THE CHALLENGE
          </CaseEyebrow>
          <h2>
            {study.challengeTitle[0]}
            <br />
            {study.challengeTitle[1]}
          </h2>
          <div className="metric-grid">
            {study.metrics.map(([value, title, body], index) => (
              <article key={title}>
                <strong className={index === 1 ? "is-coral" : ""}>{value}</strong>
                <h3>{title}</h3>
                <p>{body}</p>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="case-process page-pad">
        <CaseEyebrow index="02">VISUAL PROCESS</CaseEyebrow>
        <h2>{study.processTitle}</h2>
        <div className="process-grid">
          {study.steps.map(([number, title, body], index) => (
            <article key={number} className={index === 1 ? "is-accent" : ""}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <figure className="case-wide-image">
          <img
            src={study.image}
            alt={study.alt}
            width="1470"
            height="826"
            loading="lazy"
          />
        </figure>
        <p className="case-caption">{study.closing}</p>
      </section>
    </>
  );
}

function TideCase({ study }) {
  return (
    <>
      <section className="tide-statement section-block section-block--ink">
        <div className="page-pad tide-statement-layout">
          <CaseEyebrow index="01" inverse>
            A QUIET / DYNAMIC CONTRAST
          </CaseEyebrow>
          <div>
            <blockquote>
              「{study.quote[0]}
              <br />
              {study.quote[1]}」
            </blockquote>
            <p>{study.method}</p>
          </div>
          <div className="line-orbit" aria-hidden="true" />
        </div>
      </section>

      <section className="tide-details page-pad">
        <CaseEyebrow index="02">CULTURAL REMIX</CaseEyebrow>
        <h2>从符号，到语气。</h2>
        <div className="tide-grid">
          {[
            ["静 / ORDER", "沉静的青花蓝"],
            ["纹 / TRACE", "水纹与回望"],
            ["动 / FLOW", "当代回旋曲线"]
          ].map(([label, alt], index) => (
            <figure key={label} className={`tide-panel tide-panel--${index + 1}`}>
              <img
                src={study.image}
                alt={`${study.alt}，${alt}`}
                width="890"
                height="890"
                loading="lazy"
              />
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="tide-closing">
          <h2>{study.closing}</h2>
          <p>{study.closingNote}</p>
        </div>
      </section>
    </>
  );
}

function FuncoreCase({ study }) {
  return (
    <>
      <section className="fun-principles">
        <div className="page-pad">
          <CaseEyebrow index="02">VISUAL LANGUAGE</CaseEyebrow>
          <h2>让品牌先变得好玩。</h2>
          <p className="fun-lead">
            中心角色负责被记住，外围涂鸦负责制造热闹。密集与留白、秩序与松弛同时存在，才会形成真正的年轻感。
          </p>
          <div className="fun-grid">
            {study.principles.map(([number, title, body], index) => (
              <article key={number} className={`fun-card fun-card--${index + 1}`}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <blockquote>{study.quote}</blockquote>
          <p className="fun-quote-en">{study.quoteEn}</p>
        </div>
      </section>

      <section className="fun-outro section-block section-block--ink">
        <div className="page-pad fun-outro-layout">
          <div>
            <CaseEyebrow index="03" inverse>
              NEXT PROJECT?
            </CaseEyebrow>
            <h2>{study.closing}</h2>
            <p>
              我希望把有趣的观察、鲜明的视觉和真实的沟通放进同一个作品里。
            </p>
          </div>
          <address className="contact-card">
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
                <dt>LOCATION</dt>
                <dd>十堰 / 太原求职</dd>
              </div>
            </dl>
          </address>
          <span className="fun-sticker" aria-hidden="true">
            OPEN
            <br />
            TO WORK
          </span>
        </div>
      </section>
    </>
  );
}

function CaseNavigation({ study }) {
  const next = caseStudies[study.next];

  return (
    <section className="case-navigation">
      <div className="page-pad">
        <p>NEXT / CONTINUE EXPLORING</p>
        <div className="case-navigation-row">
          <AppLink to="/" className="back-home">
            ← BACK TO HOME
          </AppLink>
          <div>
            <span>{next.index} / 03</span>
            <AppLink to={`/work/${next.slug}`}>{next.title} ↗</AppLink>
          </div>
        </div>
        <div className="case-navigation-contact">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone}`}>{profile.phone}</a>
        </div>
      </div>
    </section>
  );
}

export function CaseStudy({ study }) {
  return (
    <article className={`case-page case-page--${study.theme}`}>
      <CaseHero study={study} />
      {study.slug === "sound" ? <SoundCase study={study} /> : null}
      {study.slug === "tide" ? <TideCase study={study} /> : null}
      {study.slug === "funcore" ? <FuncoreCase study={study} /> : null}
      <CaseNavigation study={study} />
    </article>
  );
}
