import React, { useEffect, useMemo, useRef, useState } from "react";

const profile = {
  name: "VALENTINA GODOVETS",
  subtitle: "Game Designer · Level Designer",
  email: "godovets.valya@gmail.com",
  socials: [
    { label: "LINKEDIN", href: "https://www.linkedin.com/in/valenandia/" },
    { label: "BACKLOGGERY", href: "https://www.backloggery.com/valenandia" },
    { label: "X / TW", href: "https://x.com/valenandia" },
  ],
};

const navModals = [
  {
    id: "about",
    label: "ABOUT",
    title: "Valentina Godovets",
    accent: "purple",
    body: (
      <>
        <p>Hi! My name is <strong>Valentina</strong>, and I’m a <strong>game designer</strong> focused on <strong>gameplay systems</strong>, <strong>level design</strong>, <strong>combat design</strong>, exploration, encounters, and <strong>player experience</strong>.</p>
        <p>I enjoy building mechanics that create readable goals, <strong>strong gameplay loops</strong>, and memorable player moments.</p>
        <p>Currently, I’m also expanding my expertise in <strong>AI systems in games</strong> and how they can support gameplay architecture and emergent interactions.</p>

        <div className="community-grid">
          <div className="community-card" style={{background:"#fbf9f9"}}>
            <img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202025-06-06%20150254.png" alt="Community membership badge" />
          </div>
          <div className="community-card" style={{background:"#fbf9f9"}}>
            <img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202025-06-30%20212941.png" alt="Community membership badge" />
          </div>
          <div className="community-card" style={{background:"#1c306b"}}>
            <img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/Screenshot%202025-08-28%20220716.png" alt="Community membership badge" />
          </div>
          <div className="community-card" style={{background:"#4321aa"}}>
            <img src="https://raw.githubusercontent.com/valenandia/valen.github.io/main/images.jpeg" alt="Community membership badge" />
          </div>
        </div>

        <div className="resume-contact-divider" />

        <div className="contact-panel resume-contact-panel">
          <h3>Contact</h3>
          <p>I’m open to collaborations, creative projects, game design work, and professional opportunities.</p>
          <div className="contact-actions">
            <a className="contact-button" href="https://t.me/valenandia" target="_blank" rel="noreferrer">Telegram</a>
            <a className="contact-button" href={`mailto:${profile.email}`}>Email</a>
            <a className="contact-button" href="https://www.linkedin.com/in/valenandia/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <form className="contact-form" action={`mailto:${profile.email}`} method="POST" encType="text/plain">
            <label>Your name<input name="name" type="text" placeholder="Name" /></label>
            <label>Your email<input name="email" type="email" placeholder="email@example.com" /></label>
            <label>Message<textarea name="message" rows="5" placeholder="Write your message..." /></label>
            <button type="submit" className="contact-button contact-submit">Send message</button>
          </form>
        </div>
      </>
    ),
  },
  {
    id: "resume",
    label: "RESUME",
    title: "CV / Resume",
    accent: "purple",
    body: (
      <>
        <div className="resume-list">
          <article className="press-card">
            <span className="press-year">June 2025 – Present</span>
            <strong>Middle Game Designer — NDA</strong>
            <p>NDA</p>
          </article>

          <article className="press-card">
            <span className="press-year">Apr 2025 – Present</span>
            <strong>Game Designer &amp; Level Designer — Drakaura Games</strong>
            <p>Designed and interconnected core and meta systems, balanced mechanics, created UX documentation, and worked on player customization features.</p>
            <div className="chips" style={{marginTop:"8px"}}>
              {["SYSTEM DESIGN","LEVEL DESIGN","ENVIRONMENTAL PUZZLES","UNREAL ENGINE"].map(c=><span className="chip" key={c}>{c}</span>)}
            </div>
          </article>

          <article className="press-card">
            <span className="press-year">Dec 2024 – Present</span>
            <strong>Game Designer — Eriars</strong>
            <p>Prototyped core gameplay systems, designed magic combat and movement mechanics, and collaborated with narrative and art teams.</p>
            <div className="chips" style={{marginTop:"8px"}}>
              {["COMBAT DESIGN","ENCOUNTER DESIGN","GAME AI","UNREAL ENGINE","ARTICY"].map(c=><span className="chip" key={c}>{c}</span>)}
            </div>
          </article>
        </div>

        <p className="resume-experience-note">Nearly 10+ years of experience creating mods for various games and platforms, covering content, cosmetics and NSFW+</p>

        <div className="resume-actions">
