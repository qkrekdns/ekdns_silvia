/* [SEC-KIZNOTE-STRATEGY] 키즈노트 — 전략 제안과 검증 조건 */

/*
  기간 기반 로드맵(1·3·5년) 대신, '어떤 조건이 확인되면 다음 판단으로
  넘어갈 수 있는가'를 보여주는 체크포인트 구조로 구성한다.
*/
const CHECKPOINTS = [
  {
    key: 'field',
    label: '현장 적합성',
    items: ['실제 도입률', '이용 지속률', '현장 업무 부담', '보호자 피드백'],
  },
  {
    key: 'business',
    label: '사업성',
    items: ['기관 재계약 의향', '지불 의사', '운영 효율', '공공사업 적합성'],
  },
  {
    key: 'scale',
    label: '확장 가능성',
    items: ['모바일 사용성', '분산된 돌봄 인력 지원 가능성', '파트너 역량', '서비스 지속성'],
  },
]

const VALUE_POINTS = [
  '시설의 일상과 활동 기록 전달',
  '정보 부족에서 오는 보호자의 불안 완화',
  '기관과 보호자의 지속적 소통 지원',
  '기존 키즈노트 기능과 브랜드 자산 활용',
]

export default function KiznoteStrategy() {
  return (
    <section id="kiznote-strategy" className="section section--alt">
      <div className="container">
        <p className="section__label">키즈노트 · 전략 제안</p>
        <h2 className="section__title">
          누구부터, 무엇을, 어떤 조건에서 검증할 것인가
        </h2>

        <div className="kz-strategy">
          {/* 블록 1 — 누구부터 */}
          <div className="kz-strategy__block">
            <p className="kz-strategy__step">STEP 01</p>
            <h3 className="kz-strategy__block-title">누구부터 검증할 것인가</h3>
            <p className="kz-strategy__lead">
              치매전담형 및 중소형 요양시설을{' '}
              <strong>초기 검증 후보</strong>로 제안했습니다.
            </p>
            <ul className="bullet-list">
              <li>보호자 소통과 활동 기록에 대한 필요가 상대적으로 클 수 있음</li>
              <li>기관 단위로 실제 도입과 사용성을 확인할 수 있음</li>
            </ul>
          </div>

          {/* 블록 2 — 무엇을 */}
          <div className="kz-strategy__block">
            <p className="kz-strategy__step">STEP 02</p>
            <h3 className="kz-strategy__block-title">무엇을 제안할 것인가</h3>
            <div className="kz-strategy__service">
              <p className="kz-strategy__service-name">패밀리노트</p>
              <p className="kz-strategy__service-desc">
                보호자와 시설의 신뢰 형성을 돕는 커뮤니케이션 SaaS
                <span className="kz-strategy__service-note">
                  팀 프로젝트에서 제안한 서비스 콘셉트
                </span>
              </p>
            </div>
            <ul className="bullet-list">
              {VALUE_POINTS.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>

          {/* 블록 3 — 무엇이 확인되어야 확장 */}
          <div className="kz-strategy__block">
            <p className="kz-strategy__step">STEP 03</p>
            <h3 className="kz-strategy__block-title">
              무엇이 확인되어야 확장할 수 있는가
            </h3>
            <p className="section__body kz-strategy__checkpoint-intro">
              확장 시점을 먼저 정하기보다, 현장 적합성·사업성·확장 가능성을 확인한 뒤
              다음 단계로 넘어가도록 구성했습니다.
            </p>
            <ul className="kz-strategy__checkpoints">
              {CHECKPOINTS.map(({ key, label, items }) => (
                <li key={key} className="kz-strategy__checkpoint">
                  <p className="kz-strategy__checkpoint-label">{label}</p>
                  <ul className="kz-strategy__checkpoint-items">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 키즈노트 프로젝트는 다음 프로젝트를 예고하지 않고 자체 결론으로 끝난다 */}
        <p className="kz-strategy__closing">
          제안의 핵심은 기존 기능을 그대로 옮기는 것이 아니라, 키즈노트의 강점이
          요양 현장에서도 실제로 작동하는지를 확인하는 데 있었습니다.
        </p>
      </div>
    </section>
  )
}
