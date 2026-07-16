import { useEffect, useState } from 'react'

/*
  [HERO-VISUAL] 경력 타임라인 — 커리어의 네 지점을 잇는 별자리.

  동작:
  - 연결선은 순서대로(1→2→3→NEXT) 나타나며, '처음부터 보기'로 다시 재생한다.
  - 노드는 순서와 무관하게 자유롭게 클릭할 수 있고, 선택하면 아래 제목·설명이 바뀐다.
  - 파트론·키즈노트·Sip Sap 은 지나온 경력이라 실선으로,
    실비아헬스는 아직 오지 않은 지점이라 점선 + 속 빈 이중 테두리로 구분한다.

  이 컴포넌트는 Hero 의 보조 요소다. 조작하지 않아도 Hero 카피만으로
  정보가 완결되어야 하며, 어떤 콘텐츠도 이 인터랙션 뒤에 숨기지 않는다.
*/

/*
  markerDy / nameDy — 라벨을 노드의 '선이 지나가지 않는 쪽'에 붙인다.
  1번과 3번은 아래가 비어 있어 이름을 아래에 두지만,
  2번과 4번은 연결선이 아래로 지나가므로 위에 둔다.
  (기본값처럼 일괄로 아래에 두면 선이 라벨을 관통한다.)
*/
const NODES = [
  {
    order: 1,
    marker: '1',
    cx: 60,
    cy: 210,
    markerDy: -18,
    nameDy: 26,
    name: '파트론',
    title: '현장의 정확성',
    desc: '품질·운영 데이터를 확인하며 숫자의 패턴과 실제 현장의 원인이 일치하는지 검증하고, 정해진 시점 안에 필요한 판단을 내리는 실무 경험을 쌓았습니다.',
  },
  {
    order: 2,
    marker: '2',
    cx: 150,
    cy: 90,
    name: '키즈노트',
    title: '시장 선택의 기준',
    desc: '시장 규모뿐 아니라 기업이 이미 가진 핵심역량이 어느 시장에서 더 크게 작동하는지를 기준으로 신시장 진입 우선순위를 검토했습니다.',
  },
  {
    order: 3,
    marker: '3',
    cx: 260,
    cy: 160,
    name: 'Sip Sap',
    title: '가능성의 구체화',
    desc: '새로운 아이디어를 고객, 시장, 기업의 강점과 실행 조건에 연결해 검토 가능한 사업안으로 발전시켰습니다.',
  },
  {
    order: 4,
    marker: 'NEXT',
    cx: 345,
    cy: 70,
    name: '실비아헬스',
    title: '연구·사업·사용자의 연결',
    desc: '연구의 가능성을 과장하지 않으면서 실제 사용자와 사업에 닿을 수 있는 전략으로 연결하는 다음 성장을 그리고 있습니다.',
    upcoming: true, // 아직 오지 않은 지점
  },
]

/* 지나온 구간은 실선, 앞으로의 구간은 점선 */
const SEGMENTS = NODES.slice(0, -1).map((from, i) => {
  const to = NODES[i + 1]
  return {
    key: `${from.order}-${to.order}`,
    from,
    to,
    dashed: Boolean(to.upcoming),
    length: Math.hypot(to.cx - from.cx, to.cy - from.cy),
  }
})

/*
  터치 판정 반경 (SVG 좌표계).
  캔버스가 가장 좁아지는 360px 화면에서도 화면상 지름이 44px 이상이 된다.
  노드 사이 최단 거리는 124 라 판정이 겹치지 않는다.
*/
const HIT_RADIUS = 30

const REVEAL_DELAY = 250 // 첫 선이 그어지기까지
const REVEAL_STEP = 450 // 선 사이 간격

export default function CareerConstellation() {
  const [revealed, setRevealed] = useState(0) // 그려진 연결선 수
  const [selected, setSelected] = useState(NODES[0].order)
  const [playKey, setPlayKey] = useState(0)

  /* 연결선 순차 재생. '처음부터 보기'를 누르면 playKey 가 바뀌며 다시 돈다. */
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setRevealed(SEGMENTS.length) // 애니메이션 없이 결과만
      return
    }
    setRevealed(0)
    const timers = SEGMENTS.map((_, i) =>
      setTimeout(() => setRevealed(i + 1), REVEAL_DELAY + i * REVEAL_STEP)
    )
    return () => timers.forEach(clearTimeout)
  }, [playKey])

  const replay = () => setPlayKey((k) => k + 1)

  const handleKeyDown = (event, order) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    setSelected(order)
  }

  const current = NODES.find((n) => n.order === selected)

  return (
    <div className="constellation">
      <div className="constellation__frame">
        <svg
          className="constellation__canvas"
          viewBox="0 0 400 300"
          aria-label="파트론, 키즈노트, Sip Sap 을 지나 실비아헬스로 이어지는 경력 타임라인"
        >
          {/* 연결선 레이어 */}
          <g className="constellation__lines">
            {SEGMENTS.map(({ key, from, to, dashed, length }, i) =>
              revealed > i ? (
                <line
                  key={key}
                  className={
                    dashed
                      ? 'constellation__line constellation__line--dashed'
                      : 'constellation__line'
                  }
                  x1={from.cx}
                  y1={from.cy}
                  x2={to.cx}
                  y2={to.cy}
                  style={{ '--line-length': length }}
                />
              ) : null
            )}
          </g>

          {/* 노드 레이어 */}
          <g className="constellation__stars">
            {NODES.map(({ order, marker, cx, cy, name, title, upcoming }) => {
              const isSelected = order === selected
              return (
                <g
                  key={order}
                  className={[
                    'constellation__star',
                    upcoming ? 'constellation__star--upcoming' : 'constellation__star--past',
                    isSelected ? 'constellation__star--selected' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  data-order={order}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${name} — ${title}`}
                  onClick={() => setSelected(order)}
                  onKeyDown={(e) => handleKeyDown(e, order)}
                >
                  {/* 투명 터치 영역 — 판정 반경과 실제 터치 영역을 일치시킨다 */}
                  <circle className="constellation__hit" cx={cx} cy={cy} r={HIT_RADIUS} />

                  {/* 선택된 노드를 감싸는 빛 효과 */}
                  {isSelected && (
                    <circle
                      className="constellation__glow"
                      cx={cx}
                      cy={cy}
                      r="14"
                      aria-hidden="true"
                    />
                  )}

                  {/* 실비아헬스는 이중 테두리의 바깥 원을 하나 더 얹는다 */}
                  {upcoming && (
                    <circle
                      className="constellation__outer"
                      cx={cx}
                      cy={cy}
                      r="11"
                      aria-hidden="true"
                    />
                  )}

                  <circle className="constellation__dot" cx={cx} cy={cy} r="7" />
                  <text className="constellation__order" x={cx} y={cy - 18} textAnchor="middle">
                    {marker}
                  </text>
                  <text className="constellation__name" x={cx} y={cy + 26} textAnchor="middle">
                    {name}
                  </text>
                </g>
              )
            })}
          </g>
        </svg>
      </div>

      <p className="constellation__headline">경력의 점들이 하나의 방향으로 이어졌습니다.</p>

      {/* 선택된 노드의 이야기 — 스크린리더에도 변경을 알린다 */}
      <div className="constellation__detail" aria-live="polite">
        <p className="constellation__detail-name">{current.name}</p>
        <p className="constellation__detail-title">{current.title}</p>
        <p className="constellation__detail-desc">{current.desc}</p>
      </div>

      <div className="constellation__actions">
        <p className="constellation__hint">각 점을 눌러 연결된 경험을 확인해보세요.</p>
        <button type="button" className="constellation__reset" onClick={replay}>
          처음부터 보기
        </button>
      </div>
    </div>
  )
}
