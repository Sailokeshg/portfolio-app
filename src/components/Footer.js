import React from "react";
import { personalInfo } from "../data/portfolio";

const Footer = () => (
  <footer className="container-page flex flex-wrap justify-between gap-x-6 gap-y-2 pb-11 pt-9 text-[13px] text-mute">
    <p>
      © {new Date().getFullYear()} {personalInfo.name}
    </p>
    <p className="font-mono">{personalInfo.location}</p>
  </footer>
);

export default Footer;
