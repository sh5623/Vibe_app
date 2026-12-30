// Stillflow 0.12.3 (31). Scope the desktop interface to this page's fictional sessions.
// The bundled UI reads window.stillflowSample instead of a native WebKit handler.
import { samples } from "./app/samples.js";

const requested = new URLSearchParams(location.search).get("lang");
const language = ["ko", "en"].includes(requested)
  ? requested
  : navigator.language.startsWith("ko")
    ? "ko"
    : "en";
const opened = Date.now();
let settings = {
  configured: true,
  language,
  theme: "light",
  sessionOrder: "newest",
  providers: { claude: true, codex: true, gemini: true, grok: true },
  menu: true,
  dock: true,
};
let checkout = "reply";
let updated = 0;
let revision = 1;
const t = (ko, en) => (settings.language === "ko" ? ko : en);
const el = (id) => document.getElementById("sample-" + id);
const dialog = el("action");

function labels() {
  document.title = t("Stillflow · 체험하기", "Stillflow · Interactive demo");
  el("reset").textContent = t("다시 시작", "Reset");
  el("status").textContent =
    checkout === "done" && settings.providers.codex
      ? t("데모 · 이력에 저장됨", "Demo · In history")
      : checkout === "running" && settings.providers.codex
        ? t("데모 · 작업 재개", "Demo · Resumed")
        : t("예시 데이터", "Sample data");
}

function snapshot() {
  const { rows, history } = samples(settings.language, opened);
  const enabled = (row) => settings.providers[row.sources[0]];
  const order = rows.find((row) => row.state === "reply");
  if (checkout !== "reply") {
    order.state = checkout;
    order.updated = updated;
    delete order.questions;
    order.canOpen = checkout === "running";
  }
  const terminal = rows.find((row) => row.sources[0] === "claude");
  terminal.canOpen = true;
  return { rows: rows.filter(enabled), history: history.filter(enabled) };
}

function transition(state) {
  checkout = state;
  updated = Date.now();
  revision++;
  labels();
  // Reuse the app's own refresh path. Only the demo's memory changes.
  window.dispatchEvent(new Event("stillflow-your-turn"));
}

function explain(item) {
  const waiting = item.state === "reply";
  const terminal = item.client === "terminal";
  el("label").textContent = t("Stillflow 데모", "Stillflow demo");
  el("title").textContent = waiting
    ? t("답변은 Codex에서 해요", "Answer in Codex")
    : terminal
      ? t("Claude가 실행 중인 터미널로 이동", "Return to Claude in the terminal")
      : t("Codex 대화로 이동", "Return to Codex");
  el("note").textContent = waiting
    ? t(
        "Mac 앱에서는 이 버튼이 원래 대화를 열어요. 여기서는 Codex에서 답변한 뒤 결제 화면 작업이 다시 진행되고 완료되는 모습을 볼 수 있어요.",
        "On a Mac, this opens the original conversation. In this demo, see how the checkout task resumes and finishes after you answer in Codex.",
      )
    : terminal
      ? t(
          "Mac 앱에서는 확인된 터미널 탭으로 이동해요. 이 데모는 예시 세션만 사용하며 실제 터미널을 열지 않아요.",
          "The Mac app takes you to the terminal tab when it can verify the session. This demo uses sample data and cannot access your terminal.",
        )
      : t(
          "Mac 앱에서는 원래 대화로 이동해요. 이 데모는 예시 세션만 사용하며 Codex에 연결하지 않아요.",
          "The Mac app opens the original conversation. This sample runs without connecting to Codex.",
        );
  el("cancel").hidden = !waiting;
  el("cancel").textContent = t("닫기", "Close");
  el("next").textContent = waiting
    ? t("답변 후 흐름 보기", "See what happens next")
    : t("돌아가기", "Back to flow");
  el("next").onclick = () => {
    dialog.close();
    if (waiting && checkout === "reply") {
      transition("running");
      setTimeout(() => transition("done"), 3200);
    }
  };
  dialog.showModal();
}

// The landing page already has a reset control above the embedded board.
el("reset").hidden = window.self !== window.top;
el("reset").addEventListener("click", () => location.reload());
el("cancel").addEventListener("click", () => dialog.close());
dialog.addEventListener("keydown", (event) => event.stopPropagation());
labels();

window.stillflowSample = {
  async postMessage({ command, ...values }) {
    switch (command) {
      case "settings":
        return settings;
      case "configure":
        settings = { ...values, configured: true };
        revision++;
        labels();
        return settings;
      case "live":
        return JSON.stringify({
          checked: Date.now(),
          rows: snapshot().rows,
          unavailable: [],
          partialSources: [],
          historyRevision: revision,
        });
      case "history":
        return { rows: snapshot().history };
      case "openSession": {
        const item = snapshot().rows.find((row) => row.id === values.id && row.canOpen);
        if (!item) return "unavailable";
        explain(item);
        return "opened";
      }
      default:
        throw Error("Unsupported sample action");
    }
  },
};

// Load after installing the in-memory bridge so the first render is the board.
await import("./app/index-BVz-yguD.js");
