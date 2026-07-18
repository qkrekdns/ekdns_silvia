/* [SEC-3-WHY-SILVIA] */

/*
  [WHY-CARDS] 지원동기를 origin → possibility → contribution 순서로 배치한다.
  각 카드는 사실과 해석을 구분해 쓰고, 근거가 있는 카드에는 출처를 하단에 별도로 표시한다.
*/
const WHY_CARDS = [
  {
    key: 'origin',
    label: '01 · ORIGIN',
    title: '공주님과 함께 걷던 시간',
    body: [
      '학창 시절 보건 선생님과 함께 치매 어르신들이 계신 센터를 방문했습니다. 자신을 공주님이라고 불러달라던 어르신과 손을 잡고 걷고 이야기했던 시간이 오래 남았습니다.',
      '그 경험은 지금까지도 인지건강 기술이 사람의 삶과 관계에 어떻게 닿아야 하는지를 고민하게 합니다.',
    ],
  },
  {
    key: 'possibility',
    label: '02 · POSSIBILITY',
    title: '오래 품어온 질문과 만난 곳',
    body: [
      '저는 기술이 얼마나 빠르게 발전하는가보다 실제로 누구에게 어떤 경로로 닿는지가 더 중요하다고 생각합니다.',
      '실비아헬스가 앱뿐 아니라 선별검사, 키오스크, 전문가용 도구와 기관 프로그램 등 여러 이용 접점을 구축해가는 모습에서, 제가 오래 고민해온 질문을 실제 서비스와 사업으로 풀어갈 가능성을 보았습니다.',
    ],
    source: '출처: 실비아헬스 공식 홈페이지 및 서비스 관련 공개자료',
  },
  {
    key: 'contribution',
    label: '03 · CONTRIBUTION',
    title: '여러 경로를 실제 이용으로 연결하는 일',
    body: [
      '시장·정책 자료와 채널별 이용 데이터, 현장 피드백을 함께 구조화해 각 경로가 누구에게 잘 닿고, 어떤 지원이 지속적인 이용을 돕는지 살펴보고 싶습니다.',
      '다양한 이용 조건을 가진 고령자가 자신에게 맞는 방식으로 인지건강 관리를 이어가도록 접점 간 연결을 구체화하는 데 기여하고 싶습니다.',
    ],
  },
]

/*
  [WHY-DATA] 카드 3개와 마무리 문장 사이에 넣는 컴팩트한 데이터 인사이트 블록.
  지원자가 회사를 알아보며 생긴 질문을 공개자료로 조금 더 구체화한 과정을 보여준다.
*/
const DIGITAL_ACCESS_DATA = [
  {
    group: '고령층 전체',
    ownership: 94.4,
    appUse: 52.2,
  },
  {
    group: '70대 이상',
    ownership: 86.8,
    appUse: 26.5,
  },
]

export default function WhySilvia() {
  return (
    <section id="why-silvia" className="section why">
      <div className="container">
        <p className="section__label">WHY 실비아헬스</p>
        <h2 className="section__title why__title">
          기술이 누구에게 닿고, 어떻게 이어지는지
        </h2>

        <ul className="why__cards">
          {WHY_CARDS.map(({ key, label, title, body, source }) => (
            <li key={key} className="why__card">
              <p className="why__card-label">{label}</p>
              <h3 className="why__card-title">{title}</h3>
              {body.map((paragraph, i) => (
                <p key={i} className="why__card-body">
                  {paragraph}
                </p>
              ))}
              {source && <p className="why__card-source">{source}</p>}
            </li>
          ))}
        </ul>

        <div className="why-data">
          <div className="why-data__copy">
            <p className="why-data__label">실비아헬스를 알아보며 생긴 질문</p>
            <h3 className="why-data__title">
              여러 이용 접점은 서로 다른 디지털 이용 조건을 가진 고령자에게 어떻게 닿고 이어질 수 있을까?
            </h3>
            <p className="why-data__intro">
              이 질문을 더 알아보기 위해 고령층의 모바일 스마트기기 보유율과 필요한 앱 설치·이용
              가능 비율을 살펴봤습니다.
            </p>
          </div>

          <figure className="why-data__chart">
            <div className="why-data__groups">
              {DIGITAL_ACCESS_DATA.map(({ group, ownership, appUse }) => (
                <div key={group} className="why-data__group">
                  <h4 className="why-data__group-name">{group}</h4>

                  <div className="why-data__bar-row">
                    <div className="why-data__bar-label">
                      <span className="why-data__bar-metric">모바일 스마트기기 보유</span>
                      <span className="why-data__bar-value">{ownership}%</span>
                    </div>
                    <div className="why-data__bar-track">
                      <div
                        className="why-data__bar-fill why-data__bar-fill--ownership"
                        style={{ width: `${ownership}%` }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="why-data__bar-row">
                    <div className="why-data__bar-label">
                      <span className="why-data__bar-metric">필요한 앱 설치·이용 가능</span>
                      <span className="why-data__bar-value">{appUse}%</span>
                    </div>
                    <div className="why-data__bar-track">
                      <div
                        className="why-data__bar-fill why-data__bar-fill--appuse"
                        style={{ width: `${appUse}%` }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <figcaption className="why-data__caption">
              <p className="why-data__insight">
                이 차이를 보며, 여러 이용 접점이 각기 다른 디지털 이용 조건을 가진 고령자에게
                어떤 방식으로 닿고 이어질 수 있을지 더 궁금해졌습니다.
              </p>
              <p className="why-data__measurement">
                ※ 앱 설치·이용 가능 비율은 해당 활동을 스스로 할 수 있다고 응답한 비율입니다.
              </p>
              <p className="why-data__source">
                출처: 「2025 디지털정보격차 실태조사 보고서」 그림 3(86쪽), 표 3(91쪽)
              </p>
            </figcaption>
          </figure>
        </div>

        <div className="why__closing">
          <p className="why__closing-text">
            한 사람과 함께 걷던 기억에서 시작된 관심을, 더 많은 고령자가 자신에게 맞는 경로로
            인지건강 관리를 이어가도록 돕는 일로 넓혀가고 싶습니다.
          </p>
        </div>
      </div>
    </section>
  )
}
