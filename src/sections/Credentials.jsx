/* [SEC-4-CREDENTIALS] */

/* [CRED-EXPERIENCE] 파트론 실무 */
const EXPERIENCE_POINTS = [
  '일별·월별 수율 데이터 확인',
  '불량 유형과 발생 흐름 분석',
  '반복되는 문제의 원인 파악',
  '업무 프로세스 개선 제안',
]

/* [CRED-CERTS] 전략·데이터 관련 강조 자격증 3개 */
const KEY_CERTS = [
  { name: '데이터분석준전문가(ADsP)', date: '2026.03', note: '데이터 해석의 기본기' },
  { name: 'SQL 개발자', date: '2026.06', note: '데이터를 직접 꺼내 확인' },
  { name: '협상전문가 2급', date: '2026.06', note: '이해관계자 조율' },
]

/* [CRED-SIDE-PROJECTS] 보조 프로젝트 */
const SIDE_PROJECTS = [
  {
    key: 'sipsap',
    name: 'Sip Sap 신사업 확장 전략',
    meta: '경영기획실무 · 6인 팀',
    body: '친환경 비료, 호텔 협업, 체험형 공간까지 신사업 아이디어를 기획하며 브랜드 확장 전략을 다뤘습니다.',
  },
  {
    key: 'youtube',
    name: '유튜브 채널 성과관리 웹 프로그램',
    meta: '기획 · 구현',
    body: '채널 성과를 확인할 수 있도록 대시보드와 차트를 기획하고 직접 구현했습니다.',
    href: 'https://qkrekdns.github.io/daun-yt-channel-manager',
  },
]

export default function Credentials() {
  return (
    <section id="credentials" className="section section--alt">
      <div className="container">
        <p className="section__label">Credentials</p>
        <h2 className="section__title">역량 근거</h2>

        <div className="cred">
          {/* [CRED-EXPERIENCE] 파트론 실무 경력 */}
          <div className="cred__block">
            <h3 className="cred__block-title">실무 경력</h3>
            <div className="card cred__exp-card">
              <div className="cred__exp-head">
                <p className="card__title">(주)파트론</p>
                <p className="cred__exp-meta">2019.07 ~ 현재</p>
              </div>
              <p className="section__body">
                품질 데이터를 매일 들여다보며, 숫자에서 반복되는 문제를 찾아
                원인까지 좁혀 들어가는 일을 해왔습니다.
              </p>
              <ul className="bullet-list">
                {EXPERIENCE_POINTS.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* [CRED-CERTS] 자격증 — 강조 3개 + 축약 표기 */}
          <div className="cred__block">
            <h3 className="cred__block-title">자격증</h3>

            {/* 강조 영역 */}
            <ul className="cred__certs-key">
              {KEY_CERTS.map(({ name, date, note }) => (
                <li key={name} className="card cred__cert-card">
                  <p className="card__title">{name}</p>
                  <p className="cred__cert-date">{date}</p>
                  <p className="cred__cert-note">{note}</p>
                </li>
              ))}
            </ul>

            {/* 축약 표기 영역 */}
            <div className="cred__certs-minor">
              <ul className="cred__certs-minor-list">
                <li className="chip">회계·전산 실무 자격 다수 보유</li>
              </ul>
            </div>
          </div>

          {/* [CRED-SIDE-PROJECTS] 보조 프로젝트 */}
          <div className="cred__block">
            <h3 className="cred__block-title">보조 프로젝트</h3>
            <ul className="cred__side-list">
              {SIDE_PROJECTS.map(({ key, name, meta, body, href }) => (
                <li key={key} className="card cred__side-card">
                  <p className="card__title">{name}</p>
                  <p className="cred__side-meta">{meta}</p>
                  <p className="section__body">{body}</p>
                  {href && (
                    <a
                      className="cred__side-link"
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      사이트 보기 ↗
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
