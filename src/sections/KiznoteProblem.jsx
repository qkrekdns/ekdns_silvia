/* [SEC-KIZNOTE-PROBLEM] 키즈노트 — 문제와 나의 역할 */

export default function KiznoteProblem() {
  return (
    <section id="kiznote-problem" className="section section--alt">
      <div className="container">
        <p className="section__label section__label--project">
          <span className="project-index-badge">PROJECT 01</span>
          <span className="section__label-sub">공개자료 기반 5인 팀 프로젝트</span>
        </p>
        <h2 className="section__title kz-problem__title">
          키즈노트의 강점은 어느 신시장에서 더 잘 작동할 수 있는가
        </h2>

        {/* 문제 정의 · 나의 역할 2열 */}
        <div className="kz-problem__grid">
          <div className="kz-problem__col">
            <h3 className="kz-problem__col-title">문제 정의</h3>
            <p className="kz-problem__question">
              유아교육 플랫폼 키즈노트가 신사업으로 확장한다면, 어떤 시장을
              우선 검토해야 하는가?
            </p>
            <div className="kz-problem__copy">
              <p className="section__body">
                팀 프로젝트에서 키즈노트의 신시장 확장 방향을 검토했습니다.
              </p>
              <p className="section__body">
                여러 후보 시장 가운데 학원시장과 요양시장을 중심으로, 시장
                성장성·기존 기능의 활용 가능성·진입 여건을 비교해 우선순위를
                판단했습니다.
              </p>
            </div>
          </div>

          <div className="kz-problem__col kz-problem__col--role">
            <h3 className="kz-problem__col-title">담당 역할</h3>
            <p className="section__body">
              고령화 통계와 돌봄 정책, 요양시설 운영 자료, 경쟁 서비스를
              조사했습니다. 수집한 자료를{' '}
              <strong>시장 성장성·기업 역량 적합성·진입 장벽</strong>의 세 기준으로
              정리해, 두 시장의 우선순위를 판단할 근거를 마련했습니다.
            </p>
            <ul className="kz-problem__role-tags">
              <li className="chip chip--sm">시장 성장성</li>
              <li className="chip chip--sm">기업 역량 적합성</li>
              <li className="chip chip--sm">진입 장벽</li>
            </ul>
          </div>
        </div>

        <p className="kz-problem__emphasis">
          시장 규모 자체보다, 키즈노트의 강점이 각 시장의 요구와 얼마나 잘
          맞는지를 중심으로 비교했습니다.
        </p>
      </div>
    </section>
  )
}
