import { useState } from 'react'
import { useNavigate } from 'react-router'
import { BirthdayModal } from '@/components/BirthdayModal'
import { HomeCard } from '@/components/HomeCard'
import type { Route } from './+types/home'

export function meta(_: Route.MetaArgs) {
  return [{ title: 'Vibe App' }, { name: 'description', content: '이승호의 포트폴리오' }]
}

export default function Home() {
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleConfirm = (birthday: string): boolean => {
    if (birthday === import.meta.env.VITE_BIRTHDAY) {
      void navigate('/letter')
      return true
    }
    return false
  }

  return (
    <div className="min-h-screen flex items-center justify-center flex-wrap p-5 gap-5 max-[768px]:flex-col">
      <HomeCard
        title={
          <>
            Stillflow<span>답을 기다리는 AI 작업을 찾아주는 Mac 앱</span>
          </>
        }
        buttonText="보러가기"
        onClick={() => window.location.assign('/stillflow')}
      />
      <HomeCard
        title={
          <>
            Tactpin<span>여러 AI 에이전트가 함께 쓰는 업무 지식 폴더</span>
          </>
        }
        buttonText="보러가기"
        onClick={() => window.location.assign('/tactpin')}
      />
      <HomeCard
        title={
          <>
            fe-rail<span>Claude Code Plugin</span>
          </>
        }
        buttonText="보러가기"
        onClick={() => void navigate('/fe-rail')}
      />
      <HomeCard
        title={
          <>
            self-improvement<span>Claude Code Plugin</span>
          </>
        }
        buttonText="보러가기"
        onClick={() => void navigate('/self-improvement')}
      />
      <HomeCard
        title={
          <>
            parallel-worktree<span>Claude Code Skill</span>
          </>
        }
        buttonText="보러가기"
        onClick={() => void navigate('/parallel-worktree')}
      />
      <HomeCard
        title={
          <>
            e2e-rail<span>Claude Code Plugin</span>
          </>
        }
        buttonText="보러가기"
        onClick={() => void navigate('/e2e-rail')}
      />
      <HomeCard
        title={
          <>
            showpiece<span>Claude Code · Codex Skill</span>
          </>
        }
        buttonText="보러가기"
        onClick={() => void navigate('/showpiece')}
      />
      <HomeCard
        title="이승호 Portfolio"
        buttonText="보러가기"
        onClick={() => void navigate('/dev')}
      />
      <HomeCard
        title="Bambi Portfolio"
        buttonText="보러가기"
        onClick={() => void navigate('/portfolio')}
      />
      <HomeCard
        title="초대장이 도착했습니다."
        buttonText="보러가기"
        onClick={() => void navigate('/invitation')}
      />
      <HomeCard
        title="편지가 도착했습니다."
        buttonText="보러가기"
        onClick={() => setIsModalOpen(true)}
      />
      <HomeCard
        title="주식 대시보드"
        buttonText="보러가기"
        onClick={() => void navigate('/stock')}
      />
      <HomeCard
        title={
          <>
            Morning Signal<span>뉴스 대시보드</span>
          </>
        }
        buttonText="보러가기"
        onClick={() => void navigate('/morning-signal')}
      />
      <BirthdayModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirm}
      />
    </div>
  )
}
