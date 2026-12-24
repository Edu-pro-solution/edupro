// CSS inside the CBT shadow root only.
export default `* {
  box-sizing: border-box;
}
:host {
  --ion-color-primary: #293e95;
  --ion-font-family: system-ui, sans-serif;
}
.frame {
  background: #e5eaf4;
  font: 16px system-ui;
  color: #18234a;
}
.shell {
  width: min(100%, 620px);
  height: 100%;
  margin: auto;
  display: flex;
  flex-direction: column;
  background: #f6f8fe;
  padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom);
}
main {
  flex: 1;
  overflow: auto;
  padding: 20px 5% 34px;
}
header,
nav,
.split,
strong,
button,
b {
  display: flex;
  align-items: center;
  gap: 8px;
}
header,
nav,
.split {
  justify-content: space-between;
}
header,
nav {
  background: white;
  padding: 10px 5%;
  box-shadow: 0 1px 10px #14236509;
}
header img {
  width: 36px;
}
strong {
  font-size: 18px;
  letter-spacing: 0.4px;
  font-weight: 900;
  color: #243479;
}
button,
input,
select {
  font: inherit;
  border: none;
  color: #293e88;
  background: transparent;
}
button {
  cursor: pointer;
  font-weight: 650;
  font-size: 14px;
  min-height: 42px;
  padding: 6px;
}
button:disabled:not(.option) {
  opacity: 0.45;
}
header button:last-child {
  background: #eff2fc;
  border-radius: 24px;
  padding: 8px 12px;
  max-width: 53%;
  overflow: hidden;
}
.glyph {
  font-size: 21px;
  flex: none;
}
nav button {
  flex: 1;
  flex-direction: column;
  color: #67738d;
  font-size: 12px;
  gap: 4px;
}
nav .active {
  color: #263d93;
  background: #edf1ff;
  border-radius: 16px;
}
small,
p {
  color: #63708b;
  line-height: 1.55;
  font-weight: 400;
  display: block;
}
small {
  font-size: 13px;
}
.eyebrow,
article small {
  font-weight: 750;
  font-size: 11px;
  letter-spacing: 1.6px;
  color: #5369b5;
}
h1 {
  font-size: 27px;
  margin: 4px 0 18px;
  letter-spacing: -0.9px;
}
h2 {
  font-size: 18px;
  margin: 23px 0 12px;
}
h3 {
  line-height: 1.5;
  font-size: 18px;
}
article {
  background: linear-gradient(124deg, #1d2c72, #435dc1);
  color: white;
  padding: 23px 6%;
  border-radius: 23px;
  position: relative;
  box-shadow: 0 12px 24px #1b33851a;
}
article img {
  position: absolute;
  width: 34%;
  right: 2%;
  bottom: 8%;
  pointer-events: none;
}
article small,
article p {
  color: #e1e7ff;
}
article p {
  font-size: 13px;
  margin: 6px 0 20px;
}
article h2 {
  font-size: clamp(17px, 5vw, 25px);
  margin: 10px 0 0;
  letter-spacing: -0.5px;
  max-width: 74%;
}
article button,
.solid {
  background: white;
  padding: 12px 17px;
  border-radius: 13px;
}
.solid {
  background: #293e95;
  color: white;
}
section,
.row,
.option,
input,
select {
  background: white;
  padding: 16px;
  border-radius: 16px;
  border: 1px solid #e1e6f2;
  width: 100%;
  margin-bottom: 10px;
  text-align: left;
  line-height: 1.5;
  color: #18234a;
}
.stats {
  display: flex;
  text-align: center;
  padding: 18px 0;
  font-size: 21px;
  color: #293e88;
  font-weight: 750;
}
.stats div {
  flex: 1;
}
.stats div + div {
  border-left: 1px solid #e1e6f2;
}
.row span {
  flex: 1;
  overflow-wrap: anywhere;
}
.row {
  font-size: 16px;
  gap: 12px;
}
.row b,
.option b,
.grid button {
  justify-content: center;
  background: #eef2ff;
  color: #304899;
  min-width: 40px;
  height: 40px;
  border-radius: 12px;
  padding: 4px;
}
.row b {
  background: #e1f7f2;
  color: #116657;
}
label {
  display: block;
  font-weight: 650;
  margin-top: 20px;
}
select {
  margin-top: 7px;
  font-weight: 400;
}
.action {
  --border-radius: 14px;
  --box-shadow: none;
  height: 50px;
  margin: 20px 0 10px;
  text-transform: none;
  font-size: 16px;
}
.option {
  font-weight: 500;
  gap: 12px;
  padding: 12px;
  font-size: 15px;
  opacity: 1;
}
.selected,
.grid .selected {
  background: #e6ecff;
  border-color: #324ea8;
}
.selected b,
.grid .selected {
  background: #324ea8;
  color: white;
}
.right {
  background: #dcf7ed;
  border-color: #239671;
}
.wrong {
  background: #ffebec;
  border-color: #be4354;
}
.split {
  margin: 14px 0;
}
progress {
  width: 100%;
  accent-color: #334faa;
  height: 9px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(42px, 1fr));
  gap: 9px;
}
.grid .current {
  outline: 2px solid #293e88;
}
.grid .flag {
  box-shadow: inset 0 -5px #ffb234;
}
.choices,
.switch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.choices button,
.switch button {
  background: white;
  border: 1px solid #d7def4;
  border-radius: 12px;
  padding: 12px;
  display: block;
  text-align: left;
  overflow-wrap: anywhere;
}
.switch button {
  font-size: 12px;
  padding: 8px;
}
.choices .selected,
.switch .selected {
  background: #293e95;
  color: white;
}
.sticky {
  position: sticky;
  top: -20px;
  background: #f6f8fe;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  z-index: 2;
}
.rich {
  display: block;
  max-width: 100%;
  overflow: auto;
  overflow-wrap: anywhere;
  min-width: 0;
}
.rich p {
  color: inherit;
  margin: 4px 0;
  font-weight: inherit;
}
.rich img {
  max-width: 100%;
  height: auto;
}
.rich table,
.rich td,
.rich th {
  border: 1px solid;
  border-collapse: collapse;
  padding: 4px;
}
.option .rich {
  flex: 1;
}
.row span {
  min-width: 0;
}
article p {
  max-width: 68%;
}
:host {
  --ion-color-primary: #072c56;
}
.shell {
  background: #f6f8fb;
  color: #232831;
}
main h1 {
  font-size: 23px;
  font-weight: 600;
  letter-spacing: -0.5px;
  overflow-wrap: anywhere;
}
main h2 {
  font-weight: 550;
  font-size: 18px;
}
section h2 {
  margin-top: 0;
}
main p {
  font-size: 14px;
  color: #374152;
}
.solid,
.action {
  --border-radius: 8px;
  --background: #062b55;
}
.solid {
  background: #062b55;
  border-radius: 8px;
}
.intro,
.tools,
.clock {
  display: flex;
  gap: 12px;
  align-items: center;
}
.intro span {
  background: #e4f5eb;
  color: #14743b;
  padding: 10px;
  border-radius: 8px;
  font-size: 14px;
}
.tiles {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 16px 0 26px;
}
.tiles button {
  border-radius: 11px;
  box-shadow: 0 4px 11px #172a4417;
  min-height: 108px;
  flex-direction: column;
  justify-content: center;
  background: #fff;
  color: #162236;
  font-size: 13px;
  font-weight: 520;
  padding: 8px;
}
.tiles button span {
  font-size: 25px;
}
.tiles button:active {
  background: #e2edff;
}
.check {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 500;
  margin: 0;
}
input[type="checkbox"],
input[type="radio"] {
  width: 18px;
  height: 18px;
  flex: none;
  accent-color: #092e56;
  margin: 0;
  padding: 0;
}
.subject {
  border-radius: 8px;
  background: #eff1f4;
  padding: 14px;
  margin: 9px 0;
  font-size: 15px;
}
.subject:has(:checked) {
  background: #dbeaff;
  color: #062653;
}
.clock label {
  flex: 1;
  font-weight: 500;
  font-size: 14px;
}
.clock select,
section select {
  padding: 10px;
  border-radius: 7px;
}
footer {
  padding: 10px 5%;
  background: white;
  box-shadow: 0 -4px 14px #15263d0e;
}
footer .action,
footer select {
  margin: 6px 0;
  padding: 0;
}
footer select {
  padding: 6px;
}
textarea {
  width: 100%;
  height: 50vh;
  padding: 15px;
  border-radius: 12px;
  border: 1px solid #ccd6e3;
  background: white;
  color: #162236;
}
.tools {
  justify-content: space-between;
}
.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
}
.keys button,
.grid button {
  justify-content: center;
  background: #e5effe;
  color: #142a46;
  border-radius: 5px;
}
output {
  display: block;
  text-align: right;
  font-size: 22px;
  overflow: auto;
}
.switch {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.switch button,
.switch button.selected {
  background: none;
  border: none;
  border-radius: 0;
  font-size: 14px;
  font-weight: 500;
  padding: 6px;
  color: #062b55;
}
.switch button.selected {
  border-bottom: 3px solid #062b55;
}
main h3 {
  box-shadow: 0 4px 8px #12233f15;
  background: #fff;
  border-radius: 10px;
  padding: 14px;
  font-weight: 500;
  font-size: 16px;
  margin-top: 10px;
}
.option {
  border-radius: 8px;
  border: none;
  font-weight: 400;
}
.option:enabled {
  color: #bd2b20;
}
.option.selected {
  color: #062b55;
  box-shadow: inset 0 0 0 1px #3268b0;
}
.grid .current {
  background: #062b55;
  color: white;
}
@media (max-width: 350px) {
  .tiles {
    grid-template-columns: repeat(2, 1fr);
  }
}

.gate {
  height: 100dvh;
  overflow: auto;
  background: #edf2fc;
  color: #142853;
  font:
    16px system-ui,
    sans-serif;
}
.gateInner {
  margin: auto;
  width: min(100%, 510px);
  min-height: 100%;
  background: white;
  padding: calc(18px + env(safe-area-inset-top)) 6%
    calc(18px + env(safe-area-inset-bottom));
  padding-inline: min(6%, 30px);
}
.brand,
.modes,
.dots,
.secret {
  display: flex;
  align-items: center;
}
.brand {
  font-weight: 900;
  font-size: 18px;
  letter-spacing: 0.4px;
  gap: 10px;
  color: #25357e;
  margin-bottom: 24px;
}
.brand img {
  width: 39px;
}
.brand button {
  margin-left: auto;
}
.gate h1 {
  font-size: 29px;
  line-height: 1.16;
  margin: 15px 0 10px;
}
.gate p {
  font-size: 15px;
  margin: 8px 0 20px;
}
.welcome {
  text-align: center;
}
.art {
  background: linear-gradient(138deg, #172b74, #455cc2);
  border-radius: 30px;
  height: clamp(190px, 35dvh, 330px);
  display: grid;
  place-items: center;
  overflow: hidden;
}
.art svg,
.art img {
  width: 100%;
  height: 100%;
  min-height: 0;
  max-height: clamp(190px, 35dvh, 330px);
}
.art img {
  padding: 18px;
}
.dots {
  gap: 7px;
  justify-content: center;
  margin: 26px 0;
}
.dots i {
  height: 7px;
  width: 7px;
  border-radius: 9px;
  background: #d7dff1;
}
.dots i.on {
  width: 28px;
  background: #31469b;
}
.cta,
.link {
  width: 100%;
  justify-content: center;
  font-size: 16px;
  min-height: 51px;
}
.cta {
  border-radius: 13px;
  background: #203982;
  color: #fff;
  margin-top: 20px;
}
.link {
  margin-top: 6px;
}
.modes {
  background: #edf2fc;
  padding: 4px;
  border-radius: 13px;
  gap: 4px;
  margin: 18px 0;
}
.modes button {
  flex: 1;
  justify-content: center;
}
.license .modes button:first-child {
  flex: 2;
}
.modes .active {
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 5px #10245316;
}
.gate label,
.license label {
  font-size: 14px;
  display: block;
  margin: 13px 0 0;
}
.gate input,
.license input {
  display: block;
  margin: 6px 0 0;
  border-radius: 11px;
  padding: 10px 13px;
  font: 16px/1.5 system-ui;
  background: #fafbff;
}
.secret {
  position: relative;
}
.secret input {
  padding-right: 65px;
}
.secret button {
  position: absolute;
  right: 8px;
  bottom: 2px;
}
p[role="alert"] {
  color: #a53121;
  font-size: 14px;
}
p[role="status"] {
  color: #116c59;
}
.license code {
  display: block;
  overflow-wrap: anywhere;
  margin: 9px 0;
  user-select: all;
}
.license small {
  margin-top: 12px;
}
.unlock,
.trial {
  border-radius: 11px;
  background: #e5ecff;
  color: #213c87;
  padding: 12px;
}
.trial {
  width: 100%;
  margin: 10px 0;
  justify-content: center;
}
.gate {
  height: 100vh;
  height: 100dvh;
}
@media (max-height: 840px) {
  .gate form h1 {
    font-size: 25px;
    margin: 6px 0;
  }
  .gate .brand {
    margin-bottom: 13px;
  }
  .gate form p {
    margin: 6px 0 12px;
  }
  .gate .modes {
    margin: 10px 0;
  }
  .gate label {
    margin-top: 8px;
  }
  .gate input {
    padding: 8px 12px;
  }
  .gate .secret input {
    padding-right: 65px;
  }
  .gate .cta {
    margin-top: 15px;
  }
}
.license {
  max-width: 560px;
  margin: auto;
}
.license code {
  font-size: 16px;
  color: #203982;
  letter-spacing: 0.5px;
}
.license label {
  font-weight: 600;
}
.license section {
  border: 1px solid #dbe4f4;
}
.notice {
  padding: 12px 16px;
  background: #e6effe;
  border-radius: 10px;
  color: #163669;
  margin: 0 0 15px;
  text-align: left;
  line-height: 1.5;
}
main p.free {
  font-size: 14px;
  color: #52607c;
}
.gate .cta,
.license .cta {
  background: #092e58;
}
.gate input:focus,
.license input:focus {
  outline: 2px solid #3358bd;
}
@media (min-width: 850px) {
  .gate {
    display: flex;
    padding: 32px;
    background:
      radial-gradient(ellipse at top left, #d7e4ff, transparent 60%), #f2f6ff;
  }
  .gateInner {
    position: relative;
    min-height: 0;
    max-width: 100%;
    width: 990px;
    padding: 40px 50px 50px;
    border-radius: 26px;
    box-shadow: 0 18px 60px #152f6414;
  }
  .gateInner .brand {
    margin-bottom: 32px;
  }
  .welcomeGate .welcome {
    display: grid;
    text-align: left;
    grid-template-columns: 1fr 1fr;
    column-gap: 52px;
    align-items: center;
  }
  .welcomeGate .art {
    grid-column: 2;
    grid-row: 1/6;
    height: 100%;
    min-height: 380px;
    border-radius: 22px;
  }
  .welcomeGate .dots {
    justify-content: flex-start;
    margin: 10px 0;
  }
  .welcomeGate h1 {
    font-size: 42px;
    letter-spacing: -1.4px;
  }
  .welcomeGate p {
    font-size: 17px;
    line-height: 1.7;
  }
  .signinGate .gateInner {
    padding-left: calc(min(100vw - 64px, 990px) * 0.46);
    min-height: 570px;
  }
  .signinGate .gateInner:before {
    content: "";
    position: absolute;
    inset: 0 59% 0 0;
    border-radius: 26px 0 0 26px;
    background:
      url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNzAgMTgwIj4KPGNpcmNsZSBjeD0iOTQiIGN5PSI5NyIgcj0iNzIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9Ii4wNyIvPgo8cGF0aCBmaWxsPSIjZmZkNjdkIiBkPSJNMjQgNDJsMyAxMCAxMCAzLTEwIDMtMyAxMC0zLTEwLTEwLTMgMTAtM3pNMTQ0IDEzbDIgNyA3IDItNyAyLTIgNy0yLTctNy0yIDctMnoiLz4KPGcgdHJhbnNmb3JtPSJyb3RhdGUoLTkgODggMTA1KSI+CjxwYXRoIGQ9Ik0xNDMgMTQ0SDQ4UTI2IDEzMiA0OCAxMTdIMTQzIiBzdHJva2U9IiM3MGRjYzQiIHN0cm9rZS13aWR0aD0iOCIgZmlsbD0iI2VmZmZmOCIvPgo8cGF0aCBkPSJNMzAgMTE0SDEzMFExNTIgMTAxIDEzMCA4OEgzMCIgc3Ryb2tlPSIjZmZiNTUxIiBzdHJva2Utd2lkdGg9IjgiIGZpbGw9IiNmZmY0ZGUiLz4KPHBhdGggZD0iTTYwIDEyM3YzMWw5LTcgOSA3di0zMSIgZmlsbD0iI2YwNzg2MSIvPgo8cGF0aCBkPSJNNTMgNDJ2MjZxMzMgMjcgNjggMFY0MiIgZmlsbD0iIzkxYTZlZiIvPgo8cGF0aCBkPSJNMTYgMzhMODYgMTAgMTYwIDM4IDg2IDY3WiIgZmlsbD0iI2Y1ZjVmZiIvPgo8cGF0aCBkPSJNODcgMzhsNTkgMTJ2MzEiIHN0cm9rZT0iI2ZmYmE0OSIgc3Ryb2tlLXdpZHRoPSI1IiBmaWxsPSJub25lIi8+PGNpcmNsZSBjeD0iMTQ2IiBjeT0iODEiIHI9IjYiIGZpbGw9IiNmZmJhNDkiLz48L2c+PC9zdmc+Cg==") center 42% / 62% auto no-repeat,
      linear-gradient(145deg, #092e58, #334fb3);
  }
  .signinGate .gateInner:after {
    position: absolute;
    content: "UTME  /  PRACTICE";
    color: white;
    letter-spacing: 3px;
    font-weight: 700;
    font-size: 13px;
    left: 0;
    width: 41%;
    text-align: center;
    bottom: 14%;
  }
  .signinGate .gateInner form:has(input[name="fullname"]) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 12px;
  }
  .signinGate form > * {
    grid-column: 1/-1;
  }
  .signinGate form label {
    grid-column: auto;
    min-width: 0;
  }
  .signinGate form input {
    min-width: 0;
  }
}
.timerNote {
  max-width: 560px;
  margin: 16px auto;
}
.Setup main .notice {
  font-size: 14px;
}
.loading[role="status"] {
  animation: showDelay 0.18s step-end;
}
@keyframes showDelay {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.workspace {
  display: flex;
  flex: 1;
  min-height: 0;
  flex-direction: column;
  min-width: 0;
}
aside,
.top {
  display: none;
}
.badge {
  background: #ffda33;
  border-radius: 50%;
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  font-weight: 600;
  margin-bottom: 8px;
}
.paper {
  font-size: 94px;
  filter: drop-shadow(0 3px 6px #0002);
}
.large .rich {
  font-size: 21px;
}
.dashboard section {
  margin-top: 20px;
}
@media (min-width: 850px) {
  .frame,
  .shell {
    background: #f6f8fb;
  }
  .shell {
    width: 100%;
    flex-direction: row;
    color: #22272e;
  }
  header,
  nav,
  .Exam .tools,
  .Exam .grid + .action {
    display: none;
  }
  aside {
    display: flex;
    flex-direction: column;
    gap: 8px;
    background: white;
    width: clamp(210px, 20vw, 252px);
    padding: 20px;
    margin-top: 65px;
    border-right: 1px solid #eee;
    overflow: auto;
  }
  aside button {
    color: #42464a;
    padding: 12px 14px;
    gap: 14px;
    font-weight: 450;
    text-align: left;
    border-radius: 10px;
    min-height: 46px;
  }
  aside button:hover,
  .highlight {
    background: #edf3ff;
    color: #062b55;
  }
  aside .glyph {
    font-size: 18px;
  }
  aside button span {
    font-weight: 600;
  }
  aside button small {
    margin-top: 4px;
    color: #737980;
  }
  aside button span + .glyph,
  aside button:has(span) .glyph {
    font-size: 38px;
  }
  .user {
    padding: 0;
    margin-bottom: 18px;
    color: #202631;
  }
  .user i {
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    background: #e2e5ec;
    border-radius: 50%;
    font-style: normal;
    flex: none;
  }
  .user b {
    overflow-wrap: anywhere;
    flex: 1;
  }
  main {
    padding: 31px clamp(26px, 3.3vw, 62px) 48px;
    position: relative;
  }
  .top {
    display: flex;
    justify-content: space-between;
    margin-bottom: 15px;
  }
  .top button {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 9px 13px;
    font-weight: 400;
    color: #242a30;
  }
  .Home .top {
    float: right;
  }
  main h1,
  main h2 {
    font-weight: 500;
    letter-spacing: 0;
  }
  main h1 {
    font-size: 24px;
    margin: 0 0 25px;
  }
  main p {
    font-size: 16px;
    line-height: 1.8;
    color: #282e35;
  }
  .intro {
    margin-bottom: 30px;
  }
  .intro button,
  .intro span {
    min-height: 46px;
    padding: 12px 16px;
    font-weight: 450;
    font-size: 15px;
  }
  .dashboard,
  .practice {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 34px;
    max-width: 1100px;
    align-items: start;
  }
  .dashboard section,
  .practice section,
  section {
    padding: 24px;
    border: none;
    border-radius: 12px;
    margin: 0 0 18px;
  }
  .dashboard section h2,
  .practice h2 {
    font-size: 23px;
  }
  .tiles {
    gap: 18px;
    margin: 30px 0 36px;
  }
  .tiles button {
    background: #f5f5f5;
    font-size: 15px;
    min-height: 120px;
    padding: 16px;
    font-weight: 400;
    gap: 5px;
    color: #111;
  }
  .tiles button span {
    font-size: 23px;
  }
  .dashboard section:last-child .action {
    --background: white;
    --color: #243444;
    border: 1px solid #ccc;
    border-radius: 8px;
  }
  .practice {
    grid-template-columns: 1fr 1.07fr;
    max-width: 930px;
  }
  .practice > section p {
    font-size: 14px;
    margin-top: 25px;
  }
  .practice select {
    border: 1px solid #899199;
    border-radius: 3px;
  }
  .practice .clock {
    max-width: 230px;
  }
  .practice section {
    padding: 20px;
  }
  .action {
    height: 42px;
    --border-radius: 6px;
    font-weight: 400;
  }
  .Setup main > * {
    max-width: 520px;
  }
  .subject {
    background: #f0f1f2;
    padding: 12px;
    margin: 13px 0;
  }
  footer {
    display: flex;
    gap: 18px;
    align-items: center;
    padding: 8px 3vw;
  }
  footer .action {
    width: 240px;
    margin-left: auto;
  }
  footer select {
    width: 140px;
  }
  .Exam aside {
    background: #eff1f4;
    margin: 0;
    width: 260px;
    padding: 16px;
    gap: 16px;
  }
  .Exam aside section {
    padding: 16px;
    margin: 0;
  }
  .Exam .user {
    margin: 10px 0 25px;
    width: 100%;
  }
  .leave,
  .send {
    width: 100%;
    background: #ef464c;
    color: white;
    justify-content: center;
    border-radius: 6px;
  }
  .leave:hover {
    background: #c52d32;
  }
  .send {
    background: #9fc6ff;
    margin-top: auto;
    color: #14243b;
  }
  .timer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .timer b {
    color: #123c91;
    background: #e6efff;
    padding: 14px;
    border-radius: 7px;
  }
  .actions button {
    width: 100%;
    font-size: 14px;
    padding: 8px 0;
  }
  .actions textarea {
    height: 90px;
  }
  .Exam main {
    background: #f4f6f9;
  }
  .switch {
    border-bottom: 1px solid #ddd;
  }
  .switch button {
    font-size: 16px;
    padding: 10px;
  }
  .Exam .split {
    margin: 5px 0 15px;
  }
  .Exam .split b {
    font-weight: 400;
    font-size: 14px;
  }
  .Exam h3 {
    font-weight: 400;
    padding: 17px;
  }
  .option {
    margin-bottom: 12px;
    font-size: 16px;
    padding: 14px;
  }
  .option:enabled {
    color: #d42d1c;
  }
  .grid {
    grid-template-columns: repeat(10, 1fr);
  }
  .grid button {
    font-weight: 400;
  }
  .Exam main > h2 {
    font-size: 14px;
    color: #53657b;
  }
}
@media (min-width: 850px) and (max-width: 1080px) {
  .dashboard {
    grid-template-columns: 1fr;
  }
  .grid {
    grid-template-columns: repeat(8, 1fr);
  }
}
.loading,
.warning {
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: #f5f8ffff;
  font: 600 17px system-ui;
  color: #072c56;
  padding: 24px;
  gap: 15px;
}
.warning {
  bottom: auto;
  color: #952726;
  background: #fff2de;
}
.loading button,
.warning button {
  background: #072c56;
  color: white;
  border-radius: 7px;
  padding: 10px;
}
.Setup main > * {
  max-width: 1200px;
}
.Setup main h1 {
  margin: 0 0 8px;
}
.Setup main p {
  margin: 0 0 15px;
}
.catalog {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  align-items: start;
}
.finder {
  position: relative;
  display: flex;
  gap: 12px;
  margin-bottom: 14px;
}
.finder input {
  margin: 0;
  max-width: 480px;
  padding: 11px 14px;
  border-radius: 9px;
}
.item {
  border: 1px solid #dae2ee;
  background: white;
  border-radius: 9px;
}
.item.picked {
  border-color: #3767af;
  background: #edf4ff;
}
.subject-item,
.topics label,
.option {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  cursor: pointer;
  font-size: 15px;
  font-weight: 450;
}
.subject-item {
  padding: 14px 13px;
  min-height: 50px;
}
.subject-item:has(:disabled) {
  color: #778397;
}
.item:hover {
  border-color: #698ec3;
}
.focus {
  margin: 0 10px 8px;
  padding: 0 8px;
  min-height: 32px;
  border-radius: 7px;
  background: white;
  color: #103c78;
  font-size: 13px;
}
.topics {
  padding: 10px;
  max-height: 235px;
  overflow: auto;
  background: white;
  border-radius: 9px;
}
.topics label {
  margin: 10px 0;
  font-size: 14px;
  overflow-wrap: anywhere;
}
.chosen {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  flex: 1;
}
.chosen button {
  background: #edf4ff;
  padding: 6px 9px;
  min-height: 30px;
  color: #0d3b6d;
  border-radius: 7px;
  font-size: 13px;
}
footer .action {
  flex-shrink: 0;
}
.option {
  margin-bottom: 12px;
  line-height: 1.65;
  border: 1px solid #e9edf5;
}
.Exam .option:hover {
  border-color: #7294c2;
}
.Exam .option.selected {
  background: #eaf3ff;
}
.option strong {
  font-size: 15px;
  color: inherit;
}
.question-box {
  overflow-wrap: anywhere;
}
.rich {
  white-space: normal;
}
.rich p {
  font-size: inherit;
  color: inherit;
}
.switch button {
  font-size: 15px;
}
.switch button.selected {
  color: #062656;
}
.Exam .grid .current {
  outline: 2px solid #193568;
  outline-offset: 2px;
}
.Exam .grid .selected:not(.current) {
  background: #c5f0e2;
  color: #074d39;
}
.Exam main {
  scrollbar-gutter: stable;
}
@media (min-width: 1250px) {
  .catalog {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
@media (max-width: 1040px) {
  .catalog {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 540px) {
  .catalog {
    grid-template-columns: 1fr;
  }
  .subject-item {
    padding: 12px;
  }
  .chosen button {
    font-size: 12px;
  }
  .Setup main {
    padding-bottom: 18px;
  }
}
@media (min-width: 1250px) {
  .item {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }
  .item .subject-item {
    flex: 1;
    min-width: 0;
  }
  .item .focus {
    margin: 0 8px 0 0;
    padding: 3px 7px;
    font-size: 12px;
  }
  .item .topics {
    width: 100%;
  }
}
.Setup .subject-item:has(:disabled) {
  color: #536277;
}
.Setup .subject-item {
  overflow-wrap: anywhere;
}
@media (max-width: 540px) {
  .Setup .catalog {
    gap: 7px;
  }
  .Setup .subject-item {
    min-height: 46px;
  }
}

:host{display:block;text-align:left;isolation:isolate;letter-spacing:normal;color-scheme:light}
.frame{height:100vh;height:100dvh;overflow:hidden}
.glyph{width:1em;height:1em;display:inline-flex;flex:none}
.glyph svg{width:100%;height:100%}
.action{display:flex;justify-content:center;width:100%;background:var(--background,#062b55);color:var(--color,white);border-radius:var(--border-radius,8px);padding:8px 14px}
.gate,.shell,.loading{font-family:system-ui,sans-serif;line-height:normal;text-align:left}
button:disabled{cursor:default;opacity:.55}
`;
