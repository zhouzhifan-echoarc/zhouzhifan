import React from "react";
import { AppLink } from "../router";

export function LogoMark({ inverse = false, withWordmark = true }) {
  return (
    <AppLink
      className={`brand-lockup${inverse ? " brand-lockup--inverse" : ""}`}
      to="/"
      aria-label="周芝帆作品集首页"
    >
      <span className="brand-mark" aria-hidden="true">
        <img
          src={inverse ? "/assets/logo-white.png" : "/assets/logo-white.png"}
          alt=""
          width="996"
          height="639"
        />
      </span>
      {withWordmark ? (
        <span className="brand-name">
          <strong>ZHIFAN</strong>
          <small>周芝帆 / DIGITAL MEDIA ART</small>
        </span>
      ) : null}
    </AppLink>
  );
}
