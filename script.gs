=========================================
   TRIPMATE
   Main stylesheet
========================================= */

:root {

  --black: #111111;
  --dark: #151515;
  --dark-2: #202020;

  --white: #ffffff;
  --cream: #f6f3ed;
  --light: #efede7;

  --orange: #ff5a36;
  --orange-dark: #e84928;

  --green: #a8e063;
  --blue: #6cb7ff;

  --text: #181818;
  --muted: #727272;
  --border: #dedbd4;

  --radius: 18px;
  --radius-large: 30px;

  --container: 1180px;

}


/* =========================================
   RESET
========================================= */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}


html {
  scroll-behavior: smooth;
}


body {
  font-family: "DM Sans", sans-serif;
  background: var(--cream);
  color: var(--text);
  line-height: 1.5;
}


body.modal-open {
  overflow: hidden;
}


a {
  color: inherit;
  text-decoration: none;
}


button,
input,
select,
textarea {
  font: inherit;
}


button {
  cursor: pointer;
}


img {
  max-width: 100%;
  display: block;
}


.container {
  width: min(
    calc(100% - 40px),
    var(--container)
  );

  margin-inline: auto;
}


/* =========================================
   TYPOGRAPHY
========================================= */

h1,
h2,
h3,
.logo {
  font-family: "Space Grotesk", sans-serif;
}


h1 {
  font-size: clamp(3.8rem, 7vw, 7.4rem);
  line-height: 0.91;
  letter-spacing: -0.075em;
}


h1 span,
h2 span {
  color: var(--orange);
}


h2 {
  font-size: clamp(2.8rem, 5vw, 5rem);
  line-height: 0.96;
  letter-spacing: -0.055em;
}


h3 {
  line-height: 1.05;
}


.section-label {
  display: inline-block;

  margin-bottom: 18px;

  font-size: 0.72rem;
  font-weight: 700;

  letter-spacing: 0.18em;

  color: var(--orange);
}


.large-text {
  font-size: 1.25rem;
  font-weight: 600;
}


/* =========================================
   NAVIGATION
========================================= */

.navbar {
  position: fixed;

  top: 0;
  left: 0;
  right: 0;

  z-index: 1000;

  background: rgba(246, 243, 237, 0.9);

  backdrop-filter: blur(18px);

  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}


.nav-inner {
  height: 78px;

  display: flex;
  align-items: center;
  justify-content: space-between;
}


.logo {
  display: flex;
  align-items: center;
  gap: 9px;

  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.04em;
}


.logo-mark {
  width: 32px;
  height: 32px;

  display: grid;
  place-items: center;

  border-radius: 9px;

  background: var(--black);
  color: var(--white);

  font-size: 0.9rem;
}


.logo-accent {
  color: var(--orange);
}


.desktop-nav {
  display: flex;
  gap: 34px;
}


.desktop-nav a {
  font-size: 0.88rem;
  font-weight: 600;

  transition: color 0.2s ease;
}


.desktop-nav a:hover {
  color: var(--orange);
}


.nav-actions {
  display: flex;
  align-items: center;
  gap: 18px;
}


.nav-link {
  font-weight: 700;
  font-size: 0.88rem;
}


.menu-button {
  display: none;

  border: 0;
  background: none;

  font-size: 1.4rem;
}


.mobile-menu {
  display: none;

  padding: 20px;

  flex-direction: column;
  gap: 16px;

  border-top: 1px solid var(--border);
}


.mobile-menu a {
  font-weight: 700;
}


/* =========================================
   BUTTONS
========================================= */

.btn {
  min-height: 54px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 0 25px;

  border-radius: 100px;

  border: 1px solid transparent;

  font-weight: 700;
  font-size: 0.92rem;

  transition:
    transform 0.2s ease,
    background 0.2s ease,
    color 0.2s ease;
}


.btn:hover {
  transform: translateY(-2px);
}


.btn-primary {
  background: var(--orange);
  color: white;
}


.btn-primary:hover {
  background: var(--orange-dark);
}


.btn-secondary {
  border-color: rgba(255,255,255,0.25);
  color: white;
}


.hero .btn-secondary {
  border-color: rgba(0,0,0,0.15);
  color: var(--black);
}


.outline-button {
  min-height: 52px;

  padding: 0 24px;

  border: 1px solid var(--border);
  border-radius: 100px;

  background: transparent;

  font-weight: 700;

  transition: 0.2s ease;
}


.outline-button:hover {
  background: var(--black);
  border-color: var(--black);
  color: white;
}


/* =========================================
   HERO
========================================= */

.hero {
  min-height: 850px;

  position: relative;

  overflow: hidden;

  padding-top: 150px;
  padding-bottom: 100px;
}


.hero-background {
  position: absolute;

  width: 900px;
  height: 900px;

  right: -280px;
  top: -200px;

  border-radius: 50%;

  background:
    radial-gradient(
      circle,
      rgba(255,90,54,0.15),
      rgba(255,90,54,0) 68%
    );
}


.hero-grid {
  position: relative;
  z-index: 1;

  min-height: 650px;

  display: grid;
  grid-template-columns: 1fr 0.9fr;

  align-items: center;

  gap: 80px;
}


.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;

  margin-bottom: 28px;

  padding: 8px 13px;

  border: 1px solid var(--border);

  border-radius: 100px;

  background: rgba(255,255,255,0.5);

  font-size: 0.75rem;
  font-weight: 700;
}


.eyebrow-dot {
  width: 7px;
  height: 7px;

  border-radius: 50%;

  background: var(--green);
}


.hero-text {
  max-width: 570px;

  margin-top: 30px;

  font-size: 1.15rem;

  color: var(--muted);
}


.hero-buttons {
  display: flex;
  gap: 12px;

  margin-top: 36px;
}


.hero-trust {
  display: flex;
  align-items: center;
  gap: 13px;

  margin-top: 42px;
}


.avatars {
  display: flex;
}


.avatars span {
  width: 32px;
  height: 32px;

  display: grid;
  place-items: center;

  margin-left: -7px;

  border: 2px solid var(--cream);
  border-radius: 50%;

  background: var(--black);
  color: white;

  font-size: 0.65rem;
  font-weight: 700;
}


.avatars span:first-child {
  margin-left: 0;
}


.hero-trust strong,
.hero-trust small {
  display: block;
}


.hero-trust strong {
  font-size: 0.78rem;
}


.hero-trust small {
  color: var(--muted);
  font-size: 0.7rem;
}


/* Hero phone */

.hero-visual {
  position: relative;

  min-height: 600px;

  display: grid;
  place-items: center;
}


.phone-card {
  width: 330px;

  padding: 10px;

  border-radius: 36px;

  background: #111;

  box-shadow:
    0 35px 70px rgba(0,0,0,0.2),
    0 10px 30px rgba(0,0,0,0.1);

  transform: rotate(4deg);
}


.phone-top {
  height: 32px;

  padding: 0 15px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  color: white;

  font-size: 0.6rem;
}


.phone-image {
  height: 350px;

  position: relative;

  overflow: hidden;

  border-radius: 27px;

  background:
    linear-gradient(
      160deg,
      #7898a0 0%,
      #bfd1cc 38%,
      #4b716e 70%,
      #243e43 100%
    );
}


.phone-image::after {
  content: "";

  position: absolute;

  inset: 0;

  background:
    linear-gradient(
      transparent 40%,
      rgba(0,0,0,0.65)
    );
}


.phone-image-overlay {
  position: absolute;

  z-index: 1;

  bottom: 20px;
  left: 20px;
  right: 20px;

  color: white;
}


.trip-tag {
  display: inline-block;

  margin-bottom: 8px;

  padding: 5px 8px;

  border-radius: 5px;

  background: var(--orange);

  font-size: 0.55rem;
  font-weight: 700;
}


.phone-image-overlay h3 {
  font-size: 1.55rem;
}


.phone-image-overlay p {
  margin-top: 4px;

  opacity: 0.8;

  font-size: 0.72rem;
}


.phone-details {
  padding: 15px 10px 8px;

  background: #111;
  color: white;
}


.phone-detail-row {
  display: flex;
  align-items: center;

  gap: 12px;

  padding: 9px 4px;
}


.phone-detail-row > span {
  width: 34px;
  height: 34px;

  display: grid;
  place-items: center;

  border-radius: 10px;

  background: #292929;
}


.phone-detail-row strong,
.phone-detail-row small {
  display: block;
}


.phone-detail-row strong {
  font-size: 0.72rem;
}


.phone-detail-row small {
  color: #8c8c8c;
  font-size: 0.58rem;
}


.phone-button {
  width: 100%;

  margin-top: 7px;

  height: 45px;

  border: 0;
  border-radius: 100px;

  background: var(--orange);
  color: white;

  font-weight: 700;
}


.floating-card {
  position: absolute;

  display: flex;
  align-items: center;
  gap: 11px;

  padding: 12px 15px;

  border-radius: 14px;

  background: white;

  box-shadow:
    0 15px 35px rgba(0,0,0,0.12);

  z-index: 3;
}


.floating-card-top {
  top: 100px;
  right: 20px;
}


.floating-card-bottom {
  bottom: 80px;
  left: 15px;
}


.mini-icon {
  width: 34px;
  height: 34px;

  display: grid;
  place-items: center;

  border-radius: 10px;

  background: var(--green);

  font-weight: 800;
}


.mini-icon.orange {
  background: var(--orange);
  color: white;
}


.floating-card strong,
.floating-card small {
  display: block;
}


.floating-card strong {
  font-size: 0.72rem;
}


.floating-card small {
  color: var(--muted);
  font-size: 0.62rem;
}


.hero-scroll {
  position: absolute;

  bottom: 30px;
  left: 50%;

  transform: translateX(-50%);

  display: flex;
  align-items: center;
  gap: 12px;

  color: #999;

  font-size: 0.58rem;
  font-weight: 700;

  letter-spacing: 0.15em;
}


.scroll-line {
  width: 45px;
  height: 1px;

  background: #bbb;
}


/* =========================================
   STATS
========================================= */

.stats-section {
  background: var(--black);
  color: white;
}


.stats-grid {
  min-height: 150px;

  display: grid;
  grid-template-columns: repeat(4, 1fr);

  align-items: center;
}


.stat {
  padding: 20px 30px;

  border-right: 1px solid #333;
}


.stat:last-child {
  border-right: 0;
}


.stat strong,
.stat span {
  display: block;
}


.stat strong {
  margin-bottom: 5px;

  font-family: "Space Grotesk", sans-serif;

  font-size: 2rem;
}


.stat span {
  color: #999;

  font-size: 0.7rem;
}


/* =========================================
   SECTIONS
========================================= */

.section {
  padding: 120px 0;
}


.section-heading {
  margin-bottom: 55px;
}


.section-heading.centered {
  max-width: 750px;
  margin-inline: auto;
  text-align: center;
}


.section-heading p {
  max-width: 430px;

  margin-top: 22px;

  color: var(--muted);
}


.section-heading.centered p {
  margin-inline: auto;
}


.split-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;

  gap: 40px;
}


/* =========================================
   SEARCH
========================================= */

.search-box {
  display: grid;

  grid-template-columns:
    1.2fr
    1fr
    1fr
    auto;

  gap: 0;

  margin-bottom: 45px;

  overflow: hidden;

  border: 1px solid var(--border);

  border-radius: 16px;

  background: white;
}


.search-field {
  min-height: 78px;

  display: flex;
  align-items: center;
  gap: 13px;

  padding: 0 20px;

  border-right: 1px solid var(--border);
}


.search-field > span {
  font-size: 1.25rem;
}


.search-field label {
  display: block;

  margin-bottom: 3px;

  color: #999;

  font-size: 0.58rem;
  font-weight: 700;

  letter-spacing: 0.12em;
}


.search-field input,
.search-field select {
  width: 100%;

  border: 0;
  outline: 0;

  background: transparent;

  font-size: 0.85rem;
  font-weight: 600;
}


.search-button {
  min-width: 130px;

  border: 0;

  background: var(--orange);
  color: white;

  font-weight: 700;
}


/* =========================================
   TRIP CARDS
========================================= */

.trip-grid {
  display: grid;

  grid-template-columns: repeat(3, 1fr);

  gap: 20px;
}


.trip-card {
  overflow: hidden;

  border: 1px solid var(--border);

  border-radius: var(--radius);

  background: white;

  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}


.trip-card:hover {
  transform: translateY(-5px);

  box-shadow:
    0 20px 45px rgba(0,0,0,0.08);
}


.trip-image {
  height: 270px;

  position: relative;

  overflow: hidden;
}


.trip-image::before {
  content: "";

  position: absolute;

  inset: 0;

  opacity: 0.95;
}


.trip-image::after {
  content: "";

  position: absolute;

  inset: 0;

  background:
    linear-gradient(
      transparent 45%,
      rgba(0,0,0,0.35)
    );
}


.trip-image-1::before {
  background:
    linear-gradient(
      140deg,
      #b8c9c4,
      #6e8e8b 40%,
      #2f575c
    );
}


.trip-image-2::before {
  background:
    linear-gradient(
      145deg,
      #b5a98c,
      #68765e 45%,
      #263b35
    );
}


.trip-image-3::before {
  background:
    linear-gradient(
      145deg,
      #b9c6cc,
      #62808c 45%,
      #263e4d
    );
}


.trip-badge {
  position: absolute;

  z-index: 2;

  top: 16px;
  left: 16px;

  padding: 7px 10px;

  border-radius: 6px;

  background: var(--orange);
  color: white;

  font-size: 0.58rem;
  font-weight: 800;

  letter-spacing: 0.06em;
}


.trip-badge.green {
  background: var(--green);
  color: var(--black);
}


.trip-badge.blue {
  background: var(--blue);
  color: var(--black);
}


.heart-button {
  position: absolute;

  z-index: 2;

  top: 12px;
  right: 12px;

  width: 40px;
  height: 40px;

  border: 0;
  border-radius: 50%;

  background: rgba(255,255,255,0.9);

  font-size: 1.2rem;
}


.heart-button.saved {
  color: var(--orange);
}


.trip-card-content {
  padding: 24px;
}


.trip-location {
  margin-bottom: 8px;

  color: var(--orange);

  font-size: 0.6rem;
  font-weight: 800;

  letter-spacing: 0.12em;
}


.trip-card h3 {
  font-size: 1.45rem;
}


.trip-card-content > p {
  min-height: 52px;

  margin-top: 10px;

  color: var(--muted);

  font-size: 0.78rem;
}


.trip-meta {
  display: flex;
  gap: 10px;

  margin-top: 17px;
}


.trip-meta span {
  padding: 6px 9px;

  border-radius: 6px;

  background: var(--light);

  font-size: 0.6rem;
  font-weight: 600;
}


.trip-footer {
  display: flex;
  align-items: end;
  justify-content: space-between;

  margin-top: 25px;

  padding-top: 18px;

  border-top: 1px solid var(--border);
}


.trip-footer small,
.trip-footer strong {
  display: block;
}


.trip-footer small {
  color: #999;

  font-size: 0.55rem;
  font-weight: 700;
}


.trip-footer strong {
  margin-top: 2px;

  font-size: 1.05rem;
}


.trip-footer em {
  color: var(--muted);

  font-size: 0.6rem;

  font-style: normal;
  font-weight: 400;
}


.view-trip {
  border: 0;

  background: none;

  color: var(--orange);

  font-weight: 700;

  font-size: 0.75rem;
}


.center-button {
  margin-top: 45px;

  text-align: center;
}


/* =========================================
   DARK SECTION
========================================= */

.dark-section {
  background: var(--black);
  color: white;
}


.dark-section .section-label {
  color: var(--green);
}


.section-heading.white p {
  color: #999;
}


.steps-grid {
  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 1px;

  background: #333;
}


.step-card {
  min-height: 300px;

  position: relative;

  padding: 32px;

  background: var(--black);
}


.step-number {
  position: absolute;

  top: 28px;
  right: 28px;

  color: #555;

  font-size: 0.7rem;
  font-weight: 700;
}


.step-icon {
