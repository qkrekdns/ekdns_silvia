/* [SEC-KIZNOTE-EVIDENCE] 키즈노트 — 판단 근거와 시장 비교 */

/*
  기존 리서치 근거 5개를 3개 축으로 압축한다.
  원본의 출처 표기는 통합된 카드에 그대로 옮겨 유지한다.
  '기업 역량 적합성'(feature) 카드는 판단의 핵심이라 시각 비중을 키운다.
*/
const AXES = [
  {
    key: 'market',
    title: '시장·정책 변화',
    points: [
      '고령인구 증가',
      '노인 돌봄 관련 공공재정 확대',
      '시설 중심뿐 아니라 지역사회·재가 돌봄을 함께 고려하는 정책 흐름',
    ],
    conclusion: '요양 수요가 인구구조와 정책 변화에 따라 확대될 가능성을 확인했습니다.',
    source: '출처: 통계청 장래인구추계, 보건복지부 노인복지 예산 자료, 커뮤니티케어 관련 정부·정책 자료',
  },
  {
    key: 'fit',
    title: '기업 역량 적합성',
    feature: true,
    points: [
      '키즈노트의 핵심 역량은 기관과 보호자 사이의 지속적인 정보 공유와 소통',
      '요양시설에서도 활동 기록과 공지, 보호자 신뢰 형성이 중요',
      '단순 알림을 넘어 지속적인 양방향 소통으로 확장할 수 있음',
    ],
  },
  {
    key: 'barrier',
    title: '진입 조건과 장벽',
    points: [
      '보수적인 기관 도입 환경',
      '현장 종사자의 추가 업무 부담 가능성',
      '규제와 산업 전문성 필요',
      '케어닥·시니어톡톡 등 기존 서비스 존재',
    ],
    conclusion: '성장 가능성만으로 진입을 결정하지 않고, 실제 도입 장벽도 함께 검토했습니다.',
    source: '출처: 치매전담형 장기요양기관 관련 통계, 경쟁 서비스 공식 자료 및 공개자료',
  },
]

/*
  시장 비교. 근거가 약한 학원시장 항목은 단정하지 않고 '추가 검증 필요'로 둔다.
  요양시장은 '진출 확정'이 아니라 '우선 검증 후보'로만 표현한다.
*/
const COMPARISON = [
  {
    key: 'capability',
    criterion: '기존 역량 활용',
    academy: '기존 교육기관 기능과 유사하지만 추가 차별화 확인 필요',
    care: '보호자–기관 커뮤니케이션 역량의 확장 가능성',
  },
  {
    key: 'clarity',
    criterion: '해결할 문제의 명확성',
    academy: '추가 검증 필요',
    care: '보호자 신뢰 형성과 활동 기록의 필요성 확인',
  },
  {
    key: 'barrier',
    criterion: '진입 장벽',
    academy: '경쟁 서비스 및 기능 중복 가능성 검토 필요',
    care: '규제, 산업 전문성, 현장 도입 부담이 큼',
  },
]

export default function KiznoteEvidence() {
  return (
    <section id="kiznote-evidence" className="section">
      <div className="container">
        <p className="section__label">키즈노트 · 판단 근거</p>
        <h2 className="section__title">세 가지 축으로 두 시장을 비교했습니다</h2>

        {/* 3개 핵심 카드 — 가운데(기업 역량 적합성)에 시각 비중을 더 준다 */}
        <ul className="kz-evidence__axes">
          {AXES.map(({ key, title, feature, points, conclusion, source }) => (
            <li
              key={key}
              className={
                feature
                  ? 'card kz-evidence__axis kz-evidence__axis--feature'
                  : 'card kz-evidence__axis'
              }
            >
              {feature && <p className="kz-evidence__axis-flag">핵심 판단 축</p>}
              <h3 className="kz-evidence__axis-title">{title}</h3>
              <ul className="bullet-list kz-evidence__axis-points">
                {points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {conclusion && (
                <p className="kz-evidence__axis-conclusion">{conclusion}</p>
              )}
              {source && <p className="kz-evidence__axis-source">{source}</p>}
            </li>
          ))}
        </ul>

        {/* 시장 비교 — 데스크톱은 표, 좁은 화면은 가로 스크롤 */}
        <div className="kz-evidence__compare">
          <h3 className="kz-evidence__compare-title">학원시장 · 요양시장 비교</h3>
          <div className="kz-evidence__table-scroll" role="region" aria-label="학원시장과 요양시장 비교표" tabIndex={0}>
            <table className="kz-evidence__table">
              <thead>
                <tr>
                  <th scope="col">비교 기준</th>
                  <th scope="col">학원시장</th>
                  <th scope="col" className="kz-evidence__col-care">요양시장</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(({ key, criterion, academy, care }) => (
                  <tr key={key}>
                    <th scope="row">{criterion}</th>
                    <td>{academy}</td>
                    <td className="kz-evidence__col-care">{care}</td>
                  </tr>
                ))}
                <tr className="kz-evidence__verdict">
                  <th scope="row">판단</th>
                  <td>후순위 검토</td>
                  <td className="kz-evidence__col-care">
                    <span className="kz-evidence__verdict-mark">우선 검증 후보</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="kz-evidence__closing">
          요양시장은 진입 장벽이 높았지만, 보호자 소통과 활동 기록이라는
          과제는 키즈노트의 강점과 더 잘 맞았습니다.
        </p>
      </div>
    </section>
  )
}
