import { useRef, useState } from 'react'

/*
  [HERO-VISUAL] 경력 타임라인 — 커리어의 네 지점을 잇는 별자리.

  자동 재생은 없다. 사용자가 직접 1→2→3→NEXT 순서로 점을 이어야 선이 나타난다.
  - 이어질 차례인 점(원점)을 마우스/터치로 누른 채 다음 점까지 끌면,
    선이 손끝을 따라오다 다음 점의 판정 범위에 닿는 순간 이어진다.
  - 손을 떼지 않고 계속 끌면 한 번의 동작으로 다음 점들까지 연달아 이을 수 있다.
  - 드래그 대신 다음 차례의 점을 클릭(또는 포커스 후 Enter/Space)해도 같은 방식으로 이어진다.
  - 아직 차례가 아닌 점을 눌러도 선은 그어지지 않지만, 그 점의 이야기는 미리 볼 수 있다.
  - 파트론→키즈노트→Sip Sap 은 지나온 경력이라 실선으로,
    Sip Sap→실비아헬스는 아직 오지 않은 다음 경로라 점선으로 표시한다.
*/

/*
  markerDy / nameDy — 라벨을 노드의 '선이 지나가지 않는 쪽'에 붙인다.
  1번과 3번은 아래가 비어 있어 이름을 아래에 두지만,
  2번과 4번은 연결선이 아래로 지나가므로 위에 둔다.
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
    title: '불량 데이터를 비교할 수 있는 형태로 정리하다',
    desc: '일별·월별 불량 데이터를 제품별로 정리하고 그래프로 시각화해, 기간에 따른 변화를 확인하기 쉽게 만들었습니다.',
  },
  {
    order: 2,
    marker: '2',
    cx: 150,
    cy: 90,
    name: '키즈노트',
    title: '기업의 강점이 작동할 시장을 선택하다',
    desc: '학원시장과 요양시장을 비교하고, 시장 규모뿐 아니라 기존 역량의 적합성을 기준으로 요양시장 우선 검토를 제안했습니다.',
  },
  {
    order: 3,
    marker: '3',
    cx: 260,
    cy: 160,
    name: 'Sip Sap',
    title: '매력적인 아이디어의 실제 이용 조건을 다시 묻다',
    desc: '친환경이라는 가치만으로 사업성을 가정하지 않고, 제품 형태와 사용자 맥락에 따라 타깃과 제안 구조를 다시 검토했습니다.',
  },
  {
    order: 4,
    marker: 'NEXT',
    cx: 345,
    cy: 70,
    name: '실비아헬스',
    title: '연구의 가능성을 실제 이용과 사업으로 연결하다',
    desc: '연구의 가능성을 과장하지 않으면서, 다양한 이용 조건을 가진 고령자가 자신에게 맞는 경로로 인지건강 관리를 이어가도록 돕고 싶습니다.',
    upcoming: true, // 아직 오지 않은 지점
  },
]

/* 지나온 구간은 실선(past), 앞으로의 구간은 점선(future) */
const SEGMENTS = NODES.slice(0, -1).map((from, i) => {
  const to = NODES[i + 1]
  return {
    key: `${from.order}-${to.order}`,
    from,
    to,
    future: Boolean(to.upcoming),
    length: Math.hypot(to.cx - from.cx, to.cy - from.cy),
  }
})

/*
  터치/드래그 판정 반경 (SVG 좌표계).
  캔버스가 가장 좁아지는 360px 화면에서도 화면상 지름이 44px 이상이 된다.
  노드 사이 최단 거리는 124 라 판정이 겹치지 않는다.
*/
const HIT_RADIUS = 30

export default function CareerConstellation() {
  const svgRef = useRef(null)
  const [progress, setProgress] = useState(0) // 이어진 연결선 수 (0 ~ SEGMENTS.length)
  const [selected, setSelected] = useState(NODES[0].order)
  const [isDragging, setIsDragging] = useState(false)
  const [dragPos, setDragPos] = useState(null)

  const chainEnd = NODES[progress] // 지금 이어져 있는 마지막 점
  const nextNode = NODES[progress + 1] ?? null // 다음 차례 점 (없으면 완주)
  const complete = progress === SEGMENTS.length

  /* 화면 좌표(clientX/Y) → SVG viewBox 좌표로 변환 */
  const toSvgPoint = (clientX, clientY) => {
    const svg = svgRef.current
    const ctm = svg?.getScreenCTM()
    if (!svg || !ctm) return { x: 0, y: 0 }
    const pt = svg.createSVGPoint()
    pt.x = clientX
    pt.y = clientY
    const { x, y } = pt.matrixTransform(ctm.inverse())
    return { x, y }
  }

  /* 주어진 지점이 다음 점의 판정 반경 안이면 한 칸 이어준다 */
  const tryAdvance = (point) => {
    if (!nextNode) return
    const dist = Math.hypot(point.x - nextNode.cx, point.y - nextNode.cy)
    if (dist <= HIT_RADIUS) {
      setProgress((p) => Math.min(p + 1, SEGMENTS.length))
      setSelected(nextNode.order)
    }
  }

  const endDrag = () => {
    setIsDragging(false)
    setDragPos(null)
  }

  /* 이어질 차례인 점(원점)을 누르면 드래그를 시작한다 */
  const handlePointerDown = (event, node) => {
    setSelected(node.order)
    if (!nextNode || node.order !== chainEnd.order) return
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
    setDragPos({ x: node.cx, y: node.cy })
  }

  /* 드래그 중 손끝을 따라 선을 그리고, 다음 점에 닿으면 이어붙인다 */
  const handlePointerMove = (event) => {
    if (!isDragging) return
    const point = toSvgPoint(event.clientX, event.clientY)
    setDragPos(point)
    tryAdvance(point)
  }

  /* 드래그 없이 다음 차례 점을 바로 클릭(탭)해도 같은 방식으로 연결한다 */
  const handlePointerUp = (event, node) => {
    if (!isDragging && node.order === nextNode?.order) {
      tryAdvance({ x: node.cx, y: node.cy })
    }
    endDrag()
  }

  const handleKeyDown = (event, node) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    setSelected(node.order)
    if (node.order === nextNode?.order) {
      tryAdvance({ x: node.cx, y: node.cy })
    }
  }

  const replay = () => {
    setProgress(0)
    setSelected(NODES[0].order)
    endDrag()
  }

  const current = NODES.find((n) => n.order === selected)

  return (
    <div className="constellation">
      <div className="constellation__frame">
        <svg
          ref={svgRef}
          className="constellation__canvas"
          viewBox="0 0 400 300"
          aria-label="파트론, 키즈노트, Sip Sap 을 지나 실비아헬스로 이어지는 경력 타임라인. 점을 1번부터 순서대로 끌어 이어보세요."
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
        >
          {/* 연결선 레이어 — 전부 장식용이라 스크린리더에서 숨긴다 */}
          <g className="constellation__lines" aria-hidden="true">
            {SEGMENTS.map(({ key, from, to, future, length }, i) =>
              progress > i ? (
                <line
                  key={key}
                  className={
                    future
                      ? 'constellation__line constellation__line--future'
                      : 'constellation__line constellation__line--past'
                  }
                  x1={from.cx}
                  y1={from.cy}
                  x2={to.cx}
                  y2={to.cy}
                  style={{ '--line-length': length }}
                />
              ) : null
            )}

            {/* 드래그 중인 미리보기 선 — 다음 점에 닿기 전까지 손끝을 따라온다 */}
            {isDragging && dragPos && (
              <line
                className="constellation__line--preview"
                x1={chainEnd.cx}
                y1={chainEnd.cy}
                x2={dragPos.x}
                y2={dragPos.y}
              />
            )}
          </g>

          {/* 노드 레이어 */}
          <g className="constellation__stars">
            {NODES.map((node) => {
              const { order, marker, cx, cy, name, title, upcoming } = node
              const isSelected = order === selected
              const isNext = nextNode?.order === order
              const isOrigin = order === chainEnd.order && Boolean(nextNode)
              return (
                <g
                  key={order}
                  className={[
                    'constellation__star',
                    upcoming ? 'constellation__star--upcoming' : 'constellation__star--past',
                    isSelected ? 'constellation__star--selected' : '',
                    isNext ? 'constellation__star--next' : '',
                    isOrigin ? 'constellation__star--origin' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  data-order={order}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${name} — ${title}${isNext ? ', 다음 연결 지점' : ''}`}
                  onPointerDown={(e) => handlePointerDown(e, node)}
                  onPointerUp={(e) => handlePointerUp(e, node)}
                  onKeyDown={(e) => handleKeyDown(e, node)}
                >
                  {/* 투명 터치 영역 — 판정 반경과 실제 터치 영역을 일치시킨다 */}
                  <circle className="constellation__hit" cx={cx} cy={cy} r={HIT_RADIUS} aria-hidden="true" />

                  {/* 선택된 노드를 감싸는 빛 효과 */}
                  {isSelected && (
                    <circle className="constellation__glow" cx={cx} cy={cy} r="14" aria-hidden="true" />
                  )}

                  {/* 다음 차례 점 — 여기로 이어야 한다는 표시 */}
                  {isNext && !isSelected && (
                    <circle className="constellation__next-ring" cx={cx} cy={cy} r="11" aria-hidden="true" />
                  )}

                  {/* 실비아헬스는 이중 테두리의 바깥 원을 하나 더 얹는다 */}
                  {upcoming && (
                    <circle className="constellation__future-ring" cx={cx} cy={cy} r="11" aria-hidden="true" />
                  )}

                  <circle className="constellation__node" cx={cx} cy={cy} r="7" aria-hidden="true" />
                  <text className="constellation__marker" x={cx} y={cy - 18} textAnchor="middle">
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

      <p className="constellation__headline">
        {complete
          ? '경력의 점들이 하나의 방향으로 이어졌습니다.'
          : '점을 1 → 2 → 3 → NEXT 순서로 직접 이어보세요.'}
      </p>

      {/* 선택된 노드의 이야기 — 스크린리더에도 변경을 알린다 */}
      <div className="constellation__detail" aria-live="polite">
        <p className="constellation__detail-name">{current.name}</p>
        <p className="constellation__detail-title">{current.title}</p>
        <p className="constellation__detail-desc">{current.desc}</p>
      </div>

      <div className="constellation__actions">
        <p className="constellation__hint">
          {complete
            ? '각 점을 눌러 연결된 경험을 다시 확인해보세요.'
            : '현재 연결된 점에서 다음 점까지 끌거나, 다음 점을 클릭하세요.'}
        </p>
        <button type="button" className="constellation__reset" onClick={replay}>
          처음부터 다시 긋기
        </button>
      </div>
    </div>
  )
}
