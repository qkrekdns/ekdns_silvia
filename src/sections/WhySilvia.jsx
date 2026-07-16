/* [SEC-3-WHY-SILVIA] */

export default function WhySilvia() {
  return (
    <section id="why-silvia" className="section">
      <div className="container">
        <p className="section__label">Why 실비아헬스</p>
        <h2 className="section__title">
          기술이 누구에게 닿고, 누구를 남겨두는지
        </h2>

        <div className="why">
          {/*
            [WHY-TEXT]
            지원동기 텍스트 — 그 자체로 완결된 독립 블록.
            [WHY-INTERACTIVE] 였던 별자리는 경력 타임라인으로 [SEC-1-HERO] 로 옮겼다.
          */}
          <div className="why__text">
            <div className="why__text-block">
              <h3 className="why__block-title">시작은 할머니의 스마트폰이었습니다</h3>
              <p className="section__body">
                한글을 배우고 계신 할머니는 스마트폰을 혼자 쓰지 못하셨습니다.
                기기는 이미 손에 있었지만, 그 기술은 할머니에게 닿지 않았습니다.
                그때 든 생각이 지금까지 남아 있습니다. 기술의 발전 자체보다,
                그 기술이 누구에게 도달하고 누구를 남겨두는지가 중요하다는 것.
              </p>
            </div>

            <div className="why__text-block">
              <h3 className="why__block-title">실비아헬스와 맞닿은 지점</h3>
              <p className="section__body">
                인지훈련·운동·생활습관 관리에 AI 평가를 결합한 실비아헬스의
                접근은 이 문제의식과 맞닿아 있습니다. 모바일을 스스로 쓰기
                어려운 고령자에게까지 어떻게 닿을 수 있을지 — 이것이 실비아헬스와
                함께 고민하고 싶은 질문입니다.
              </p>
            </div>

            <div className="why__text-block">
              <h3 className="why__block-title">1년 후</h3>
              <p className="section__body">
                시장·정책 자료와 내부 사업 정보를 목적에 맞게 정리하고, 사실과
                해석·가정을 구분해 경영진이 의사결정에 바로 쓸 수 있는 문서를
                만드는 사람이 되어 있고자 합니다.
              </p>
            </div>

            <div className="why__text-block">
              <h3 className="why__block-title">3년 후</h3>
              <p className="section__body">
                자료를 정리하는 사람을 넘어, 데이터와 현장 사이의 간극에서
                회사가 살펴봐야 할 질문을 먼저 발견하는 Strategy Manager가
                되고자 합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
