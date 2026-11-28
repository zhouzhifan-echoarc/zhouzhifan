import React, { useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { CaseStudy } from "./pages/CaseStudy";
import { caseStudies } from "./data";
import { AppLink, usePathname } from "./router";

export default function App() {
  const pathname = usePathname();
  const routeSlug = pathname.startsWith("/work/")
    ? pathname.split("/").filter(Boolean).at(-1)
    : null;
  const study = routeSlug ? caseStudies[routeSlug] : null;

  useEffect(() => {
    const hash = window.location.hash;
    window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.querySelector(hash);
        if (target) {
          window.scrollTo({
            top: Math.max(0, target.offsetTop - 74),
            behavior: "auto"
          });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });
  }, [pathname]);

  if (study) {
    return (
      <>
        <Header inverse={study.theme === "dark"} />
        <main>
          <CaseStudy study={study} />
        </main>
        <Footer inverse />
      </>
    );
  }

  if (pathname !== "/") {
    return (
      <>
        <Header />
        <main className="not-found page-pad">
          <p className="eyebrow">404 / PAGE NOT FOUND</p>
          <h1>这页还没有被设计出来。</h1>
          <AppLink className="text-link" to="/">
            ← 返回首页
          </AppLink>
        </main>
        <Footer inverse />
      </>
    );
  }

  return (
    <>
      <Header />
      <main>
        <Home />
      </main>
      <Footer inverse />
    </>
  );
}
