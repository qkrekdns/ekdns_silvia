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
      '학창시절 보건 선생님을 따라 치매 어르신들이 계신 센터를 방문한 경험이 있습니다. 자신을 공주님이라고 불러달라던 어르신과 손을 잡고 산책하고 이야기를 나누던 시간이 무척 좋았고, 그 기억이 오래 남았습니다.',
      '그때 시작된 관심은 지금, 인지건강 기술이 사람의 삶과 관계에 어떤 방식으로 닿을 수 있는가라는 질문으로 이어졌습니다.',
    ],
  },
  {
    key: 'possibility',
    label: '02 · POSSIBILITY',
    title: '오래 품어온 질문과 만난 곳',
    body: [
      '저는 기술이 얼마나 빠르게 발전하는가보다, 실제로 누구에게 어떤 경로로 닿는지가 더 중요하다고 생각해왔습니다.',
      '실비아헬스가 개인용 앱뿐 아니라 모바일 선별검사, 키오스크, 전문가용 평가 도구와 기관용 프로그램 등 다양한 이용 경로를 제시하는 방식은 이러한 문제의식과 맞닿아 있었습니다. 고령자의 인지건강 관리를 개인의 독립적인 스마트폰 사용에만 맡기지 않고 기관과 현장 접점으로 넓혀가는 방향에서, 제가 오래 고민해온 질문이 실제 서비스와 사업으로 이어질 수 있는 가능성을 보았습니다.',
    ],
    source: '출처: 실비아헬스 공식 홈페이지 및 서비스 관련 공개자료',
  },
  {
    key: 'contribution',
    label: '03 · CONTRIBUTION',
    title: '여러 경로를 실제 이용으로 연결하는 일',
    body: [
      '저는 실비아헬스의 여러 이용 경로가 각각 어떤 고령자에게 더 잘 도달하고, 어떤 지원 환경에서 참여와 지속적인 이용으로 이어지는지 살펴보고 싶습니다.',
      '시장·정책 자료와 채널별 이용 데이터, 현장 피드백을 함께 구조화해 다양한 디지털 이용 조건을 가진 고령자가 자신에게 맞는 경로로 인지건강 관리에 참여할 수 있도록, 온·오프라인 접점이 연결되는 방식을 구체화하는 일에 기여하고 싶습니다.',
    ],
  },
]

export default function WhySilvia() {
  return (
    <section id="why-silvia" className="section why">
      <div className="container">
        <p className="section__label">WHY 실비아헬스</p>
        <h2 className="section__title why__title">
          기술이 누구에게 닿고,<br className="why__title-break" />
          어떻게 이어지는지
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

        <div className="why__closing">
          <p className="why__closing-text">
            한 사람과 함께 걷던 즐거운 기억에서 시작된 관심을, 이제는 더 많은 고령자가 자신에게 맞는 경로로
            인지건강 관리를 이어갈 수 있도록 만드는 일로 확장하고 싶습니다.
          </p>
        </div>
      </div>
    </section>
  )
}
