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
              AI를 단순한 개발 도구로 쓰지 않고,{' '}
              <strong>개발 워크플로 자체를 AI 중심으로 다시 짠</strong> 프론트엔드 개발자입니다.
              스펙 작성부터 구현, 디자인 시스템, 코드 리뷰까지 AI 에이전트와 함께 진행하고, 설계와
              규약, 검증 기준은 제가 정합니다. 커리어는 금융·공공 SI에서 시작해 대규모 B2C 서비스와
              백오피스, 디자인 시스템 구축을 거쳤습니다.
            </>,
            <>
              현재 <strong>서브원</strong>(2026.06~) 프로덕트개발팀 선임으로, 레거시(Thymeleaf) HTML
              357장을 90개 화면 그룹·67개 라우트·20개 모달의 React 화면과 디자인 시스템으로
              재구성했습니다. 2명이 약 3개월 만에 구현해 2026.11.05 오픈했습니다. 실무에서 부딪히는
              문제는 AI로 해결책을 직접 만들어 풀어 가고 있습니다.
            </>,
            <>
              이전에는 <strong>여기어때컴퍼니</strong>(2022.03~2026.06)에서 항공·패키지 모바일 웹뷰,
              해외 숙소 공급사 관리 시스템, 광고센터 구축과 디자인 시스템 적용을 맡았고,{' '}
              <strong>인우기술</strong>(2019.02~2022.03)에서 금융·공공·제조 고객사의 상담 시스템을
              구축했습니다. React · Next.js · TypeScript를 주력으로 Vue.js까지 다룹니다.
            </>,
            <>
              AI를 쓰며 부딪힌 한계마다 해결책을 직접 만들어 오픈소스로 공개했습니다.{' '}
              <strong>fe-rail</strong>은 스펙 → 구현 → 리뷰 → PR을 역할별 서브에이전트가 나눠 맡고
              구현 전에 사람의 승인을 받는 Claude Code 플러그인, <strong>self-improvement</strong>는
              재발 지점과 증거가 확인된 규약 공백만 규약으로 고치는 자가개선 루프,{' '}
              <strong>e2e-rail</strong>은 변경이 닿는 부분만 검증하는 에이전틱 E2E 플러그인,{' '}
              <strong>showpiece</strong>는 웹 화면을 요청에서 검수된 코드까지 끌고 가는 디자인 스킬,{' '}
              <strong>railhead</strong>는 에이전트가 환각 없이 일관된 코드를 쓰도록 설계한 React SPA
              템플릿입니다.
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
