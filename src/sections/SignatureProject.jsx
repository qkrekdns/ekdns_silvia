/* [SEC-2-SIGNATURE-PROJECT] */

/*
  [PROJ-RESEARCH] 리서치 근거.
  각 카드는 사실(리서치로 확인한 것)과 해석(그로부터 판단한 것)을 구분해 쓰고,
  출처·기준 시점을 하단에 별도로 표시한다.
*/
const RESEARCH = [
  {
    key: 'aging',
    label: '인구구조 변화',
    body: '프로젝트 수행 당시 공개된 전망에서는 65세 이상 인구 비중이 2020년 15.7%에서 2025년 20.3%로 높아질 것으로 예상됐습니다. 이를 요양 수요가 인구구조 변화에 따라 확대될 가능성을 보여주는 근거로 활용했습니다.',
    source: '출처: 통계청 장래인구추계 · 프로젝트 수행 당시 공개자료',
  },
  {
    key: 'budget',
    label: '공공재정 확대 흐름',
    body: '노인 돌봄 관련 공공재정이 확대되는 흐름을 확인하고, 민간 돌봄 서비스가 공공사업 및 기관 시장과 연계될 가능성을 검토했습니다.',
    source: '출처: 보건복지부 노인복지 예산 자료',
  },
  {
    key: 'policy',
    label: '돌봄의 지역·재가 중심 전환',
    body: '커뮤니티케어 관련 자료를 통해 돌봄 정책이 시설 중심에서 지역사회와 재가서비스를 함께 고려하는 방향으로 확장되고 있음을 파악했습니다.',
    source: '출처: 커뮤니티케어 관련 정부·정책 자료',
  },
  {
    key: 'dementia',
    label: '초기 진입 대상 후보',
    body: '치매전담형 장기요양기관의 증가 흐름과 서비스 특성을 확인하고, 보호자 소통과 활동 기록의 필요성이 상대적으로 높은 초기 검증 대상이 될 수 있다고 판단했습니다.',
    source: '출처: 치매전담형 장기요양기관 관련 통계',
  },
  {
    key: 'competitor',
    label: '경쟁 서비스와 차별화 공간',
    body: '케어닥과 시니어톡톡 등 기존 서비스가 이미 존재한다는 점을 확인했습니다. 다만 시설 공지나 입소 전 매칭을 넘어, 보호자 경험 중심의 지속적인 양방향 커뮤니케이션에서 차별화 가능성이 있다고 해석했습니다.',
    source: '출처: 경쟁 서비스 공식 자료 및 공개자료',
  },
]

/*
  [PROJ-FRAMEWORK] SWOT → STP → BM.
  프레임워크 명칭은 작은 라벨로만 두고, 큰 제목은 실무적인 언어로 쓴다.
*/
const FRAMEWORK_STEPS = [
  {
    key: 'swot',
    label: 'SWOT',
    title: '시장·기업 진단',
    points: [
      '키즈노트의 기존 강점과 요양시장의 기회·위협 정리',
      '규제, 산업 전문성, 보수적인 도입 환경 등 초기 진입장벽 확인',
      '기존 기능과 브랜드 자산을 활용할 수 있는 영역 검토',
    ],
  },
  {
    key: 'stp',
    label: 'STP',
    title: '고객과 포지셔닝',
    points: [
      '요양시설 유형과 디지털 도입 여건을 기준으로 시장 세분화',
      '치매전담형 및 중소형 요양시설을 초기 검증 후보로 선정',
      '보호자와 시설을 연결하는 신뢰 기반 커뮤니케이션으로 포지셔닝',
    ],
  },
  {
    key: 'bm',
    label: 'BM',
    title: '수익 구조 설계',
    points: [
      '시설 대상 B2B 구독형 SaaS',
      '도입 교육 및 공공 실증사업 연계',
      '이용자 동의와 데이터 거버넌스를 전제로 한 헬스케어 파트너 연계',
    ],
  },
]

/*
  [PROJ-ROADMAP] 단계별 검증 로드맵.
  확정된 실행 계획이 아니라 각 단계에서 무엇을 확인해야 다음으로 넘어가는지를
  드러낸다. metrics 는 그 단계의 검증 지표.
*/
const ROADMAP_PHASES = [
  {
    key: 'stage1',
    term: '1단계 · 초기 검증',
    period: '단기 · 1년',
    body: '치매전담형 및 중소형 요양시설에서 도입 가능성과 실제 사용성을 검증합니다.',
    metrics: ['도입률', '이용 지속률', '현장 업무 부담', '보호자 피드백'],
  },
  {
    key: 'stage2',
    term: '2단계 · 선택적 확장',
    period: '중기 · 2~3년',
    body: '초기 이용성과 지불의사가 확인될 경우 주야간보호센터와 공공 실증사업으로 확장합니다.',
    metrics: ['기관 재계약 의향', '지불의사', '운영 효율', '공공사업 적합성'],
  },
  {
    key: 'stage3',
    term: '3단계 · 인접시장 검토',
    period: '장기 · 3~5년',
    body: '운영 데이터와 파트너 역량이 축적된 이후 방문요양·가정돌봄 시장 진입 가능성을 검토합니다.',
    metrics: ['모바일 사용성', '분산 인력 운영', '파트너 역량', '서비스 지속성'],
  },
]

export default function SignatureProject() {
  return (
    <section id="signature-project" className="section section--alt">
      <div className="container">
        <p className="section__label">SIGNATURE PROJECT · 공개자료 기반 팀 프로젝트</p>
        <h2 className="section__title">키즈노트의 요양시장 진출 가설</h2>
        <p className="proj__subtitle">학원시장 비교에서 우선순위 제안까지</p>

        <div className="proj">
          {/* [PROJ-INTRO] 문제 정의/배경 */}
          <div className="proj__block">
            <h3 className="proj__block-title">문제 정의</h3>
            <p className="proj__lead">
              유아교육 플랫폼 키즈노트가 신사업으로 확장한다면, 학원시장과
              요양시장 중 어디를 우선 검토해야 하는가.
            </p>
            <p className="section__body">
              경영학과 5인 팀으로 진행한 신시장 분석 프로젝트입니다. 학원시장과
              요양시장을 비교하고, 시장 규모뿐 아니라 키즈노트의 기존 역량이
              어느 시장에서 더 크게 작동할 수 있는지를 기준으로 진입
              우선순위를 제안했습니다.
            </p>
            <p className="proj__role">
              <span className="proj__role-key">
                본인 역할 — 시장·정책 리서치 및 진입 논리 구조화
              </span>
              고령화 통계, 돌봄 관련 정책, 요양시설 중간관리자 근무 경험을
              다룬 논문과 케어닥·시니어톡톡 등 경쟁 서비스를 조사했습니다.
              수집한 자료를 바탕으로 학원시장과 요양시장을 비교할 판단 기준을
              정리하고, 팀의 진입 우선순위 제안에 기여했습니다.
            </p>
          </div>

          {/* [PROJ-RESEARCH] 리서치 근거 */}
          <div className="proj__block">
            <h3 className="proj__block-title">리서치 근거</h3>
            <p className="section__body">
              요양시장을 선택한 판단은 아래 자료 위에 세웠습니다.
            </p>
            <ul className="proj__research-list">
              {RESEARCH.map(({ key, label, body, source }) => (
                <li key={key} className="card proj__research-item">
                  <p className="proj__research-label">{label}</p>
                  <p className="proj__research-body">{body}</p>
                  <p className="proj__research-source">{source}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* [PROJ-FRAMEWORK] SWOT → STP → BM */}
          <div className="proj__block">
            <h3 className="proj__block-title">SWOT → STP → BM</h3>
            <p className="section__body">
              리서치로 모은 정보를 시장·기업 진단, 우선 고객 선정, 수익 구조
              가설의 순서로 좁혀갔습니다.
            </p>
            <p className="section__body">
              시장 규모만이 아니라, 키즈노트의 기존 역량이 어느 시장에서 더
              강하게 작동하는지를 판단 기준으로 삼았습니다.
            </p>
            <ol className="proj__framework">
              {FRAMEWORK_STEPS.map(({ key, label, title, points }) => (
                <li key={key} className="proj__framework-item">
                  <div className="card proj__framework-card">
                    <p className="proj__framework-label">{label}</p>
                    <p className="card__title">{title}</p>
                    <ul className="bullet-list">
                      {points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* [PROJ-POSITIONING-QUOTE] 전략 결론 인용구 */}
          <div className="proj__block">
            <blockquote className="proj__quote">
              {/* 팀이 제안한 가상의 서비스명 — 실제 출시 서비스로 오인되지 않도록 분리해 표기 */}
              <span className="proj__quote-name">‘패밀리노트’</span>
              요양산업의 스마트알림장 — 보호자와 시설을 잇는 신뢰형
              커뮤니케이션 SaaS
            </blockquote>
          </div>

          {/* [PROJ-ROADMAP] 단계별 검증 로드맵 — 가로 3단 타임라인 */}
          <div className="proj__block">
            <h3 className="proj__block-title">단계별 검증 로드맵</h3>
            <ol className="proj__roadmap">
              {ROADMAP_PHASES.map(({ key, term, period, body, metrics }) => (
                <li key={key} className="proj__phase">
                  {/* 타임라인 축 위의 마커 */}
                  <span className="proj__phase-marker" aria-hidden="true" />
                  <div className="proj__phase-card">
                    <p className="proj__phase-term">
                      {term}
                      <span className="proj__phase-period">{period}</span>
                    </p>
                    <p className="proj__phase-body">{body}</p>
                    <ul className="proj__phase-metrics">
                      {metrics.map((metric) => (
                        <li key={metric} className="chip chip--sm">
                          {metric}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* [PROJ-SILVIA-CONNECTION] 실비아헬스 연결 코멘트 */}
          <div className="proj__block">
            <div className="proj__connection">
              <p className="proj__connection-text">
                이 프로젝트에서 다룬 핵심 질문은 기존 기술과 역량을 고령자
                시장에 어떤 방식으로 이식할 것인가였습니다. 실비아헬스에서는 이
                질문을 연구 결과와 실제 사용자·사업 데이터를 바탕으로 더
                정교하게 다루고 싶습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
