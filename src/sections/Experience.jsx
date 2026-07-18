/* [SEC-EXPERIENCE] 실무 역량 — 파트론 */

/* 데이터 정리·시각화 흐름 — 입력에서 추이 비교까지 */
const FLOW = [
  '불량 데이터 입력',
  '제품·기간별 정리',
  '입력 수치 확인',
  '그래프 시각화',
  '변화 추이 비교',
]

const WORK_STYLE = [
  '입력 기준과 데이터 형식을 일정하게 유지합니다.',
  '같은 데이터도 일별·월별로 나누어 비교합니다.',
  '입력한 수치와 그래프가 일치하는지 다시 확인합니다.',
  '기간별 변화 흐름이 한눈에 보이도록 정리합니다.',
]

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <p className="section__label">실무 역량 · 데이터 정리와 시각화</p>
        <h2 className="section__title">
          불량 데이터를 한눈에 비교할 수 있도록 정리했습니다.
        </h2>

        <div className="exp__meta">
          <p className="exp__company">(주)파트론</p>
          <p className="exp__period">2019.07 ~ 현재</p>
        </div>

        <div className="experience__copy">
          <p className="section__body exp__body">
            일별·월별 불량 데이터를 제품별로 Excel에 정리하고 그래프로
            시각화해, 기간별 변화 추이를 확인할 수 있도록 했습니다.
            입력한 수치와 그래프가 일치하는지 다시 확인하고, 같은 형식으로
            데이터를 누적해 기간별 흐름을 비교하기 쉽게 정리했습니다.
          </p>
        </div>

        {/* 데이터 정리·시각화 흐름 */}
        <div className="exp__style">
          <h3 className="exp__style-title">데이터를 정리하는 과정</h3>
          <ol className="exp__flow">
            {FLOW.map((step, i) => (
              <li key={step} className="exp__flow-step">
                <span className="exp__flow-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="exp__flow-label">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* 데이터를 다루는 기준 */}
        <div className="exp__style">
          <h3 className="exp__style-title">데이터를 다루는 기준</h3>
          <ul className="exp__style-list">
            {WORK_STYLE.map((w) => (
              <li key={w} className="exp__style-item">
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
