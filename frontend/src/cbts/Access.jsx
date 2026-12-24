import React, { useState } from "react";
import { loadManifest } from "./utils/jambData";

import { cap, books } from "./assets";

const slides = [
  [
    "Welcome to Edu Pro Solution",
    "Edu Pro Solution provides the best way to prepare for your exam with materials you need readily available.",
  ],
  [
    "Get practice material",
    "A wide collection of past questions and materials spanning many years is available.",
  ],
  [
    "Ask Questions",
    "Explore past questions and check the explanations to understand how each answer works.",
  ],
];
const hex = (bytes) =>
  Array.from(bytes, (x) => x.toString(16).padStart(2, "0")).join("");
const random = () => hex(crypto.getRandomValues(new Uint8Array(16)));
async function derive(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  return hex(
    new Uint8Array(
      await crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: encoder.encode(salt),
          iterations: 600000,
          hash: "SHA-256",
        },
        key,
        256,
      ),
    ),
  );
}
const guest = { id: "guest", name: "Guest" };
export function Access({ children }) {
  const [account, enter] = useState(null);
  const [step, show] = useState(localStorage.getItem("cbts:introDone") ? 3 : 0);
  const [msg, say] = useState(""),
    [success, notice] = useState(""),
    [pending, busy] = useState(false),
    [visible, reveal] = useState(false);
  const [email, remember] = useState("");
  const signup = step === 4;
  function route(n) {
    if (pending) return;
    if (n >= 3) localStorage.setItem("cbts:introDone", "1");
    say("");
    notice("");
    reveal(false);
    show(n);
  }

  async function submit(e) {
    e.preventDefault();
    if (pending) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const address = data.email.trim().toLowerCase(),
      key = "cbts:student:" + address;
    busy(true);
    say("");
    notice("");
    try {
      const profile = JSON.parse(localStorage.getItem(key));
      if (signup) {
        if (!data.fullname.trim() || !data.username.trim())
          return say("Enter your full name and username.");
        if (data.password !== data.confirm)
          return say("Passwords do not match.");
        if (profile)
          return say("This email is already registered on this browser.");
        const salt = random(),
          hash = await derive(data.password, salt);
        localStorage.setItem(
          key,
          JSON.stringify({
            salt,
            hash,
            id: random(),
            name: data.username.trim(),
            fullname: data.fullname.trim(),
            phone: data.phone,
          }),
        );
        remember(address);
        show(3);
        reveal(false);
        notice("Account created. Log in to start practising.");
      } else {
        if (
          !profile ||
          (await derive(data.password, profile.salt)) !== profile.hash
        )
          return say(
            "Check your email and password. Use an account created on this browser.",
          );
        enter({ id: profile.id, name: profile.name });
      }
    } catch {
      say(
        "Could not access secure device storage. Try again or continue as guest.",
      );
    } finally {
      busy(false);
    }
  }
  if (account)
    return children(account, () => {
      enter(null);
      route(3);
      remember("");
    });
  return (
    <div
      className={step < 3 ? "gate welcomeGate" : "gate signinGate"}
      key={step}
    >
      <div className="gateInner">
        <div className="brand">
          <img src={cap} alt="" /> EDU PRO{" "}
          {step > 0 && (
            <button
              disabled={pending}
              onClick={() => route(signup ? 3 : step === 3 ? 0 : step - 1)}
            >
              ← Back
            </button>
          )}
        </div>
        {step < 3 ? (
          <div className="welcome">
            <div className="art">
              {step === 1 ? (
                <img src={books} alt="" />
              ) : (
                <svg viewBox="0 0 300 210" aria-hidden="true">
                  <circle cx="150" cy="105" r="94" fill="#ffffff12" />
                  <path
                    fill="#ffc95d"
                    d="M45 55l5 13 13 5-13 5-5 13-5-13-13-5 13-5zm202 87 4 9 9 4-9 4-4 9-4-9-9-4 9-4z"
                  />
                  {step === 0 ? (
                    <g transform="rotate(-9 150 100)">
                      <path d="M92 92v45q58 46 116 0V92" fill="#9fb7ff" />
                      <path d="M39 83l111-45 111 45-111 45z" fill="white" />
                      <path
                        d="M150 83l90 18v43"
                        stroke="#ffbe54"
                        strokeWidth="7"
                        fill="none"
                      />
                      <circle cx="240" cy="147" r="10" fill="#ffbe54" />
                    </g>
                  ) : (
                    <>
                      <path
                        d="M75 39h117q15 0 15 15v67q0 15-15 15h-81l-32 26v-26q-18 0-18-15V54q0-15 14-15"
                        fill="white"
                      />
                      <text
                        x="115"
                        y="114"
                        fontSize="76"
                        fill="#233c86"
                        fontWeight="800"
                      >
                        ?
                      </text>
                      <rect
                        x="162"
                        y="99"
                        width="89"
                        height="63"
                        rx="20"
                        fill="#7ce2cb"
                      />
                      <path
                        d="M187 129l14 13 23-26"
                        stroke="#163775"
                        strokeWidth="8"
                        fill="none"
                      />
                    </>
                  )}
                </svg>
              )}
            </div>
            <div className="dots">
              {slides.map((_, i) => (
                <i key={i} className={i === step ? "on" : ""} />
              ))}
            </div>
            <h1>{slides[step][0]}</h1>
            <p>{slides[step][1]}</p>
            <button
              className="cta"
              onClick={() => route(step === 2 ? 4 : step + 1)}
            >
              {step === 2 ? "Get Started" : "Next"}
            </button>
            <button className="link" onClick={() => route(3)}>
              Skip this step
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h1>{signup ? "Create your account" : "Welcome back"}</h1>
            <p>
              {signup
                ? "Save your practice and results on this browser."
                : "Log in with your account on this browser."}
            </p>
            <div className="modes">
              {["Log in", "Sign up"].map((l, i) => (
                <button
                  type="button"
                  key={l}
                  disabled={pending}
                  className={step === 3 + i ? "active" : ""}
                  onClick={() => route(3 + i)}
                >
                  {l}
                </button>
              ))}
            </div>
            {signup && (
              <>
                <label>
                  Full name
                  <input
                    name="fullname"
                    autoComplete="name"
                    maxLength={80}
                    required
                  />
                </label>
                <label>
                  Username
                  <input
                    name="username"
                    autoComplete="username"
                    maxLength={24}
                    required
                  />
                </label>
              </>
            )}
            <label>
              Email address
              <input
                type="email"
                autoComplete="email"
                name="email"
                defaultValue={email}
                required
              />
            </label>
            {signup && (
              <label>
                Phone number
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  pattern="[0-9]{10,15}"
                  placeholder="10 to 15 digits"
                  maxLength={15}
                  required
                />
              </label>
            )}
            <label>
              Password
              <div className="secret">
                <input
                  type={visible ? "text" : "password"}
                  name="password"
                  required
                  minLength={signup ? 8 : 6}
                  autoComplete={signup ? "new-password" : "current-password"}
                  placeholder={signup ? "At least 8 characters" : ""}
                />
                <button type="button" onClick={() => reveal(!visible)}>
                  {visible ? "Hide" : "Show"}
                </button>
              </div>
            </label>
            {signup && (
              <label>
                Confirm password
                <input
                  type={visible ? "text" : "password"}
                  name="confirm"
                  autoComplete="new-password"
                  required
                />
              </label>
            )}
            {msg && <p role="alert">{msg}</p>}
            {success && <p role="status">{success}</p>}
            <button disabled={pending} className="cta">
              {pending ? "Please wait…" : signup ? "Sign up" : "Log in"}
            </button>
            <button
              type="button"
              disabled={pending}
              className="link"
              onClick={() => enter(guest)}
            >
              Continue as guest
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function productKey() {
  let key = localStorage.getItem("cbts:product.web");
  if (!key) {
    key = random()
      .toUpperCase()
      .match(/.{1,5}/g)
      .join("-");
    localStorage.setItem("cbts:product.web", key);
  }
  return key;
}

export function Activate({ unlock }) {
  const [mode, set] = useState(0),
    [msg, say] = useState(""),
    [waiting, busy] = useState(false);
  const key = productKey();
  async function submit(e) {
    e.preventDefault();
    if (waiting) return;
    const f = new FormData(e.currentTarget);
    const value = f.get("code").trim().toUpperCase();
    if (!value) return say("Enter your code.");
    busy(true);
    say("");
    try {
      const data = mode
        ? { pin: value, phoneNumber: f.get("phone").trim() }
        : { activationKey: value };
      const response = await fetch("https://eduproapi.vercel.app/api/user/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, productKey: key }),
        redirect: "error",
        signal: AbortSignal.timeout(20000)
      });
      const body = await response.json();
      if (response.ok && body.status === true) {
        localStorage.setItem("cbts:licensed.web", key);
        await loadManifest();
        unlock();
      } else
        say(
          typeof body?.message === "string"
            ? body.message
            : "Activation was not confirmed. Check the code and try again.",
        );
    } catch (err) {
      say(err.message || "Unable to reach the activation service.");
    } finally {
      busy(false);
    }
  }
  return (
    <div className="license">
      <h1>Activate App</h1>
      <p>
        Unlock full tests and study materials for all users on this browser.
      </p>
      <section>
        <small>Product key</small>
        <code>{key}</code>
      </section>
      <div className="modes">
        {["Activation key", "PIN", "Buy"].map((t, i) => (
          <button
            key={t}
            disabled={waiting}
            className={mode === i ? "active" : ""}
            onClick={() => {
              set(i);
              say("");
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {mode === 2 ? (
        <section>
          <h2>Get an activation code</h2>
          <p>
            Contact your Edu Pro sales point for the current price and payment
            instructions. Have your product key ready.
          </p>
          <button onClick={() => set(1)}>I have a PIN →</button>
        </section>
      ) : (
        <form onSubmit={submit} key={mode}>
          <label>
            {mode ? "PIN" : "Activation key"}
            <input required autoComplete="off" name="code" maxLength={128} />
          </label>
          {mode === 1 && (
            <label>
              Phone number
              <input
                required
                name="phone"
                pattern="[0-9]{10,15}"
                type="tel"
                placeholder="Phone used for purchase"
              />
            </label>
          )}
          <small>
            Activation sends your product key and entered details to Edu Pro
            over the internet.
          </small>
          {msg && <p role="alert">{msg}</p>}
          <button className="cta" disabled={waiting}>
            {waiting ? "Checking…" : "Activate App"}
          </button>
        </form>
      )}
    </div>
  );
}
