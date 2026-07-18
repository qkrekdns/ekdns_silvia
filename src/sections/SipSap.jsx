import SlowRichFitExplorer from '../components/SlowRichFitExplorer.jsx'

/* [PROJECT 02] Sip Sap — 신사업 아이디어의 타깃 적합성 검토 */

const IDEA_ASSUMPTIONS = [
  '자원 순환이라는 메시지가 Sip Sap의 친환경 이미지와 잘 맞을 것',
  '스프레이와 소포장 형태가 집에서 식물을 키우는 사람에게 편리할 것',
]

const RECONSIDERATIONS = [
  '소용량 스프레이는 집에서 식물을 키우는 사람에게는 편리할 수 있지만, 넓은 농지를 관리하는 사람에게는 비효율적일 수 있었습니다.',
  '감성적인 패키지와 친환경 메시지는 도시 소비자에게 매력적일 수 있지만, 농업인에게는 효과와 가격이 더 중요한 판단 기준일 수 있었습니다.',
  '친환경이라는 이미지만으로는 실제 효과와 가격 경쟁력, 재구매 이유를 충분히 설명할 수 없었습니다.',
]

const VERIFY_ITEMS = [
  '사용하기 편한가',
  '실제 효과를 느낄 수 있는가',
  '가격을 받아들일 수 있는가',
  '다시 구매할 이유가 있는가',
  '기존 제품 대신 선택할 이유가 있는가',
]

export default function SipSap() {
  return (
    <section id="sipsap" className="section section--project-start">
      <div className="container">
        <p className="section__label section__label--project">
          <span className="project-index-badge">PROJECT 02</span>
          <span className="section__label-sub">팀 프로젝트 · Sip Sap 신사업 기획</span>
        </p>
        <h2 className="section__title">좋은 아이디어는 누구에게 필요한가</h2>
        <div className="sipsap__intro">
          <p className="sipsap__subtitle">
            메리앤비의 자작나무 수액 음료 브랜드 Sip Sap을 분석하고 신사업
            아이디어를 제안한 팀 프로젝트였습니다. 그중 친환경 비료
            ‘SlowRich’의 타깃과 사용 조건을 구체화한 과정을 정리했습니다.
          </p>
        </div>

        <div className="sipsap__layout">
          {/* 사고 과정 */}
          <div className="sipsap__thinking">
            <ol className="sipsap__steps">
              <li className="sipsap__step">
                <p className="sipsap__step-flag">처음 떠올린 아이디어</p>
                <h3 className="sipsap__step-title">
                  생산 과정에서 남는 자원을 다시 활용하는 친환경 비료
                </h3>
                <p className="section__body">
                  음료 생산 후 남는 자원을 새로운 제품으로 활용할 수 있다고
                  보고, 친환경 비료 ‘SlowRich’를 제안했습니다.
                </p>
                <p className="sipsap__step-sub">처음에는 두 가지 가능성을 가정했습니다</p>
                <ul className="bullet-list">
                  {IDEA_ASSUMPTIONS.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>

              <li className="sipsap__step">
                <p className="sipsap__step-flag">다시 살펴보니</p>
                <h3 className="sipsap__step-title">
                  같은 특징이 모두에게 장점이 되는 것은 아니었습니다
                </h3>
                {RECONSIDERATIONS.map((p) => (
                  <p key={p} className="section__body">
                    {p}
                  </p>
                ))}
              </li>

              <li className="sipsap__step">
                <p className="sipsap__step-flag">다시 세운 질문</p>
                <h3 className="sipsap__step-title">
                  이 제품의 특징은 누구에게 실제 장점이 될까?
                </h3>

                <SlowRichFitExplorer />

                <p className="section__body">
                  전통 농업 전체를 넓게 겨냥하기보다, 실내 식물 이용자와
                  플랜트숍·도시농장으로 우선 검토 범위를 좁혔습니다.
                </p>
                <p className="section__body">
                  소용량 제품이 실제로 편리한지, 친환경 메시지가 기존 비료 대신
                  SlowRich를 선택할 이유가 되는지를 우선 확인할 항목으로
                  정리했습니다.
                </p>
                <p className="sipsap__step-sub">먼저 확인할 것</p>
                <ul className="sipsap__verify-tags">
                  {VERIFY_ITEMS.map((v) => (
                    <li key={v} className="chip chip--sm">
                      {v}
                    </li>
                  ))}
                </ul>
              </li>
            </ol>
          </div>
        </div>

        {/* Sip Sap 프로젝트 자체의 결론 */}
        <p className="sipsap__closing">
          SlowRich의 장점을 나열하는 대신, 그 특징이 실제 선택 이유가 될 수
          있는 사용자와 조건을 구체화했습니다.
        </p>

        {/* 두 프로젝트를 거치며 형성된 판단 기준 — 다음 섹션으로 자연스럽게 넘긴다 */}
        <p className="sipsap__transition">
          두 프로젝트에서 공통적으로 아이디어가 실제 사용자와 사용 조건에
          맞는지를 먼저 살폈습니다.
        </p>
      </div>
    </section>
  )
}
