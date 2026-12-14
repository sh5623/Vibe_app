import { motion } from 'framer-motion'
import { CountUp, fadeUp, gradientText, SectionTitle, stagger, VIEWPORT } from './motion'

export default function About() {
  return (
    <section
      id="about"
      className="px-12 py-32 border-b border-[rgba(79,70,229,0.07)] relative max-[768px]:px-6 max-[768px]:py-20"
    >
      <SectionTitle index="01" title="ABOUT" />

      <div className="grid grid-cols-[1.1fr_0.9fr] gap-20 items-start max-[1024px]:gap-12 max-[768px]:grid-cols-1 max-[768px]:gap-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.1)}
        >
          {[
            <>
              단순한 화면 구현을 넘어,{' '}
              <strong>복잡한 비즈니스 요구사항을 이해하고 유지보수 가능한 코드 구조로 전환</strong>
              하는 프론트엔드 개발자입니다. 총 7년의 경력 동안 금융·공공 SI부터 대규모 B2C 서비스,
              백오피스·폐쇄몰 커머스까지 성격이 다른 프론트엔드 환경을 경험했습니다.
            </>,
            <>
              현재 프로젝트 전용 AI 에이전트와 개발 규약을 정의해 AI 기반 개발 프로세스를
              표준화하고, AI 디자인 도구로 UI/UX 개선 작업도 함께 진행하고 있습니다.
            </>,
            <>
              React / Next.js를 주력으로, Vue.js까지 유연하게 활용합니다. TypeScript 환경의 디자인
              시스템 도입, Dynamic Import를 통한 빌드 최적화, OS별 웹뷰 브릿지 공통화 등 기술적 문제
              해결에 강점을 가지고 있습니다.
            </>,
            <>
              <strong>fe-rail</strong>, <strong>self-improvement</strong>, <strong>e2e-rail</strong>
              , <strong>showpiece</strong>, <strong>parallel-worktree</strong>를 직접 설계하고
              구현해 오픈소스로 공개했습니다. fe-rail은 spec → build → review → PR 사이클을
              자동화하는 Claude Code 플러그인이고, self-improvement는 규약이나 문서에 물린 지점을
              증거를 근거로 스스로 고치는 자가개선 루프입니다. e2e-rail은 변경이 닿을 수 있는
              Playwright spec만 근거와 함께 고르고 검증 기록을 코드 지문에 묶는 플러그인이고,
              showpiece는 실제 사이트를 레퍼런스로 시안 두세 개를 그려 사람이 고른 하나만 구현하고
              브라우저로 검수하는 디자인 스킬입니다. parallel-worktree는 격리된 워크트리에서
              서브에이전트를 병렬로 돌리고 작업을 잃지 않는 순서로 수확하는 오케스트레이션
              스킬입니다. 외부 교차 리뷰에서 재현된 지적은 회귀 테스트로 고정한 뒤에 릴리스합니다.
              AI를 개발 프로세스 안에 내재화하는 일에 관심이 있습니다.
            </>,
          ].map((text, i) => {
            return (
              <motion.p
                // biome-ignore lint/suspicious/noArrayIndexKey: static text-only array, no stable ID available
                key={i}
                variants={fadeUp}
                className="text-[clamp(1rem,1.4vw,1.1rem)] leading-[1.85] text-[#64748b] mb-5 [&_strong]:text-[#0f172a] [&_strong]:font-bold"
              >
                {text}
              </motion.p>
            )
          })}
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.08, 0.1)}
        >
          {[
            { num: '7+', label: 'Years Exp' },
            { num: '10+', label: 'Projects' },
            { num: 'FE', label: 'Role' },
            { num: '3', label: 'Companies' },
          ].map(({ num, label }) => (
            // transition-all 대신 속성을 좁힌다 — framer 가 쓰는 transform·opacity 에 CSS 전환이 끼면 등장이 끈적해진다
            <motion.div
              key={label}
              variants={fadeUp}
              className="relative bg-white border border-[rgba(79,70,229,0.12)] rounded-[16px] p-8 py-8 px-7 transition-[translate,box-shadow,border-color] duration-[250ms] overflow-hidden before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-[3px] before:bg-linear-to-r before:from-[#4f46e5] before:to-[#06b6d4] before:scale-x-0 before:origin-left before:transition-transform before:duration-[350ms] before:rounded-tl-[16px] before:rounded-tr-[16px] hover:border-[rgba(79,70,229,0.25)] hover:-translate-y-[5px] hover:shadow-[0_16px_40px_rgba(79,70,229,0.1)] hover:before:scale-x-100"
            >
              <div className="text-[2.5rem] font-extrabold leading-[1] mb-2" style={gradientText}>
                <CountUp value={num} />
              </div>
              <div
                className="text-[0.68rem] tracking-[0.2em] text-[#94a3b8] uppercase"
                style={{ fontFamily: 'var(--font-mono), monospace' }}
              >
                {label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
