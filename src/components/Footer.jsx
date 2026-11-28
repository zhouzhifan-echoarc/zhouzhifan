import React from "react";
import { profile } from "../data";
import { LogoMark } from "./Logo";

export function Footer({ inverse = false }) {
  return (
    <footer className={`site-footer${inverse ? " site-footer--inverse" : ""}`}>
      <div className="footer-inner page-pad">
        <LogoMark inverse={inverse} />
        <p>ZHOU ZHIFAN · DIGITAL MEDIA ART · 2026</p>
        <a
          href="/#home"
          onClick={(event) => {
            event.preventDefault();
            window.history.pushState({}, "", "/");
            window.dispatchEvent(new Event("zhifan:navigate"));
            window.scrollTo({ top: 0, behavior: "auto" });
          }}
        >
          BACK TO TOP ↑
        </a>
      </div>
      <div className="footer-contact page-pad">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={`tel:${profile.phone}`}>{profile.phone}</a>
      </div>
    </footer>
  );
}
