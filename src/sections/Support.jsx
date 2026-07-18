/* [SEC-SUPPORT] 기획·구현 역량 — 사내 개선 제안과 개인 프로젝트 */

/*
  CASE 01은 실제 시스템 구축 사례가 아니라, 사내에 제출한 도입 전 단계의
  개선 제안이다. 채택·구축·효과 측정 여부가 확인되지 않았으므로
  '제안했습니다·설계했습니다·기대한 변화'처럼 제안 단계로 읽히는 표현만 쓴다.
*/
const AX_PROBLEMS = [
  'ERP·Excel 데이터를 수기로 정리',
  '전월·전년 대비 증감률을 직접 계산',
  '수식 및 복사·붙여넣기 오류 가능성',
  '담당자 경험에 따른 분석 방식의 차이',
]

const AX_PROPOSALS = [
  'ERP·개발비 데이터 자동 연계',
  '월별·연도별 증감률 자동 계산',
  '이상 변동 항목 탐지',
  '비용 변동 원인 가설 제시 지원',
  '보고 코멘트 초안 생성',
  '현황 대시보드와 시각화',
]

const AX_EXPECTED_CHANGES = [
  '반복 정리 업무 축소',
  '계산 및 검증 기준 표준화',
  '이상 변동 항목의 빠른 확인',
  '분석 방식의 편차 완화',
  '원인 분석과 개선 활동에 집중',
]

/*
  유튜브 채널 성과관리 웹 프로그램 링크는 배포 확인된 실제 주소다(200 응답).
  깨질 경우 임의 주소를 만들지 말고 이 값을 제거하면 링크가 숨겨진다.
  프로젝트 화면 캡처 이미지는 현재 저장소에 존재하지 않아 텍스트 중심으로 둔다.
*/
const YOUTUBE_URL = 'https://qkrekdns.github.io/daun-yt-channel-manager'

const YOUTUBE_FEATURES = [
  '채널별 핵심 지표 대시보드',
  '성과 추이 차트',
  '채널 관리 기능',
  '데이터 수집 이력',
  '반응형 화면 · 다크모드',
]

const CERTS = [
  { name: 'ADsP', note: '데이터 분석과 해석의 기본기' },
  { name: 'SQLD', note: '필요한 데이터를 직접 조회할 수 있는 기반' },
  { name: '협상전문가 2급', note: '협상과 이해관계 조율의 기본기' },
  { name: '회계·전산 실무 자격', note: '운영·재무 데이터 이해' },
]

function AxFlowStep({ number, title, items }) {
  return (
    <section className="ax-flow__step">
      <p className="ax-flow__number">{number}</p>
      <h4 className="ax-flow__title">{title}</h4>
      <ul className="ax-flow__list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default function Support() {
  return (
    <section id="support" className="section section--alt">
      <div className="container">
        <p className="section__label">기획·구현 역량</p>
        <h2 className="section__title">사내 개선 제안과 개인 프로젝트</h2>

        <div className="execution-cases">
          {/* CASE 01 — 사내 업무 개선 제안 (도입 전 단계) */}
          <article className="execution-case execution-case--proposal card">
            <header className="execution-case__head">
              <div>
                <p className="execution-case__kicker">CASE 01 · 사내 업무 개선 제안</p>
                <h3 className="execution-case__title">연구개발비 업무 고도화</h3>
                <p className="execution-case__subtitle">
                  반복적인 정리와 보고를 줄여 분석에 집중하기 위한 개선안
                </p>
              </div>
            </header>

            <div className="execution-case__content">
              <div className="execution-case__intro-group">
                <p className="execution-case__intro">
                  월별 연구개발비 증감률을 수기로 계산하고 보고 자료를 작성하는
                  과정에서 반복 작업이 많고, 계산 오류와 담당자별 분석 편차가
                  발생할 수 있음을 확인했습니다.
                </p>
                <p className="execution-case__intro">
                  이를 개선하기 위해 데이터 수집, 이상 변동 확인, 보고 자료
                  작성을 연결한 AX 기반 업무 개선안을 사내에 제안했습니다.
                </p>
              </div>

              <div className="ax-flow">
                <AxFlowStep number="01" title="반복되는 문제" items={AX_PROBLEMS} />
                <AxFlowStep number="02" title="제안한 개선 구조" items={AX_PROPOSALS} />
                <AxFlowStep number="03" title="기대한 변화" items={AX_EXPECTED_CHANGES} />
              </div>

              <p className="execution-case__summary">
                반복적인 정리와 보고를 줄여, 비용 변동의 원인 분석과 개선
                활동에 더 집중할 수 있도록 업무 흐름을 개선하는 방안을
                제안했습니다.
              </p>

              <p className="execution-case__note">
                사내 업무 개선을 위해 제출한 도입 전 단계의 제안안으로, 문제
                정의와 개선 구조를 중심으로 정리했습니다.
              </p>
            </div>
          </article>

          {/* CASE 02 — 유튜브 채널 성과관리 웹 프로그램 (직접 기획·구현) */}
          <article className="execution-case execution-case--build card">
            <header className="execution-case__head">
              <div>
                <p className="execution-case__kicker">CASE 02 · 개인 프로젝트</p>
                <h3 className="execution-case__title">유튜브 채널 성과관리 웹 프로그램</h3>
              </div>
              {YOUTUBE_URL && (
                <a
                  className="btn btn--primary support__project-link"
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  사이트 보기 ↗
                </a>
              )}
            </header>

            <div className="execution-case__content">
              <div className="execution-case__intro-group">
                <p className="execution-case__intro">
                  채널별 성과와 운영 현황을 한곳에서 확인하기 위해 직접
                  기획하고 구현한 개인 프로젝트입니다.
                </p>
              </div>

              <ul className="support__feature-list">
                {YOUTUBE_FEATURES.map((f) => (
                  <li key={f} className="support__feature">
                    {f}
                  </li>
                ))}
              </ul>

              <p className="support__project-desc">
                성과 데이터를 단순히 보여주는 데서 그치지 않고, 운영 판단에
                활용할 수 있도록 화면 구조를 설계했습니다.
              </p>
            </div>
          </article>
        </div>

        {/* 자격증 — 작은 리스트로 축소 */}
        <div className="support__certs">
          <h3 className="support__certs-title">자격증</h3>
          <ul className="support__certs-list">
            {CERTS.map(({ name, note }) => (
              <li key={name} className="support__cert">
                <span className="support__cert-name">{name}</span>
                <span className="support__cert-note">{note}</span>
              </li>
            ))}
          </ul>
          <p className="support__certs-desc">
            자격증 학습을 통해 데이터 해석과 조회, 이해관계 조율, 운영·재무
            이해에 필요한 기본기를 보완했습니다.
          </p>
        </div>
      </div>
    </section>
  )
}
