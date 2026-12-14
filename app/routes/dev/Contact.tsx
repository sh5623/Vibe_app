export default function Contact() {
  return (
    <>
      <section
        id="contact"
        className="dv-frame dv-contact"
        data-nav="contact"
        data-sel="frame · contact"
        aria-labelledby="dv-contact-title"
      >
        <span className="dv-flabel">contact</span>
        <h2 id="dv-contact-title" className="dv-h2">
          Let&apos;s work
          <br />
          together
        </h2>
        <div className="dv-cta">
          <a className="dv-btn dv-btn--dark" href="mailto:sh5623789@naver.com">
            Email
          </a>
          <a
            className="dv-btn dv-btn--line"
            href="https://github.com/sh5623"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </section>
      <footer className="dv-foot">
        <span>© 2026 이승호</span>
        <span>Built with React Router 7 + Tailwind</span>
        <span>커서 연출은 미리 짠 장면입니다 · 요소를 누르면 잠시 멈춰요</span>
      </footer>
    </>
  )
}
