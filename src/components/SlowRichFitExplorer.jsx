import { useState } from 'react'
import slowRichProduct from '../assets/slowrich-product.png'

/*
  [SIPSAP-FIT-EXPLORER] SlowRich 타깃 적합성 탐색 카드.

  같은 제품이라도 사용 환경에 따라 장점과 제약이 다르게 보일 수 있다는 점을
  보여준다. 정답 타깃을 확정하거나 사용자 검증을 마쳤다는 뜻이 아니라,
  '누구부터 검증할지' 좁혀본 과정을 시각적으로 드러내는 보조 요소다.

  카드를 조작하지 않아도 아래 본문만으로 내용이 완결되어야 하며,
  어떤 콘텐츠도 이 인터랙션 뒤에 숨기지 않는다.
*/

/* 사용자 유형 — 데이터와 렌더링 로직을 분리한다 */
const USER_TYPES = [
  {
    id: 'indoor',
    animal: 'rabbit',
    label: '실내 식물 이용자',
    reaction: 'fit',
    description: '소용량 스프레이 형태가 일상적인 식물 관리에 잘 맞을 수 있습니다.',
    ariaLabel: '실내 식물 이용자의 SlowRich 적합성 반응 확인',
  },
  {
    id: 'shop',
    animal: 'squirrel',
    label: '플랜트숍·도시농장',
    reaction: 'candidate',
    description: '제품 형태와 친환경 메시지가 실제 도입 이유로 이어지는지 확인이 필요합니다.',
    ariaLabel: '플랜트숍과 도시농장의 SlowRich 적합성 반응 확인',
  },
  {
    id: 'large-farm',
    animal: 'cat',
    label: '넓은 농지를 관리하는 사용자',
    reaction: 'needs-check',
    description: '넓은 면적에 사용하기에는 용량과 단가가 부담이 될 수 있습니다.',
    ariaLabel: '넓은 농지를 관리하는 사용자의 SlowRich 적합성 반응 확인',
  },
]

/*
  반응 표시 — 색만으로 상태를 전달하지 않도록 하트/물음표 기호와 문구를 함께 쓴다.
  성공·실패가 아니라 '장점이 될 가능성'과 '더 확인할 조건'의 구분이다.
*/
const REACTION_MARKS = {
  fit: ['heart', 'heart', 'heart'],
  candidate: ['heart', 'question'],
  'needs-check': ['question'],
}

/*
  원본 인라인 SVG — 참고 앱의 캐릭터를 복사하지 않고 새로 그린 전신 실루엣.

  세 캐릭터는 같은 화풍(둥근 flat, 동일 선 굵기, 저채도)을 공유하고,
  종은 실루엣으로 즉시 구분되게 한다.
    · 토끼   — 길고 분명한 두 귀
    · 다람쥐 — 몸보다 큰 말린 꼬리
    · 고양이 — 삼각형 귀 + 긴 꼬리
  손에 든 소품은 사용 환경의 '규모 차이'만 나타낸다
  (작은 화분 → 묘목 트레이 → 큰 물뿌리개). 특정 사용자를 희화화하지 않는다.
*/
function AnimalIcon({ type }) {
  const shapes = {
    rabbit: (
      <>
        {/* 귀 — 토끼를 한눈에 알아보게 하는 요소 */}
        <ellipse className="slowrich-animal__shape" cx="57" cy="36" rx="9" ry="27" transform="rotate(-9 57 36)" />
        <ellipse className="slowrich-animal__shape" cx="83" cy="36" rx="9" ry="27" transform="rotate(9 83 36)" />
        <ellipse className="slowrich-animal__inner" cx="57" cy="38" rx="3.6" ry="16" transform="rotate(-9 57 38)" />
        <ellipse className="slowrich-animal__inner" cx="83" cy="38" rx="3.6" ry="16" transform="rotate(9 83 38)" />
        {/* 몸 · 발 */}
        <ellipse className="slowrich-animal__shape" cx="70" cy="114" rx="31" ry="32" />
        <ellipse className="slowrich-animal__shape" cx="50" cy="142" rx="11" ry="6" />
        <ellipse className="slowrich-animal__shape" cx="90" cy="142" rx="11" ry="6" />
        {/* 머리 */}
        <circle className="slowrich-animal__shape" cx="70" cy="72" r="22" />
        {/* 작은 화분 속 잎 — 집에서 식물을 돌보는 사용자 */}
        <path className="slowrich-animal__leaf" d="M69 118 C 61 111, 60 103, 66 99 C 70 104, 72 112, 69 118 Z" />
        <path className="slowrich-animal__leaf" d="M72 118 C 80 112, 83 104, 78 100 C 73 105, 70 112, 72 118 Z" />
        {/* 작은 화분 */}
        <path className="slowrich-animal__prop" d="M56 123 L85 123 L81 143 L60 143 Z" />
        <rect className="slowrich-animal__prop" x="53" y="115" width="35" height="9" rx="3" />
        {/* 앞발 */}
        <ellipse className="slowrich-animal__shape" cx="47" cy="126" rx="7" ry="10" transform="rotate(-18 47 126)" />
        <ellipse className="slowrich-animal__shape" cx="93" cy="126" rx="7" ry="10" transform="rotate(18 93 126)" />
        {/* 얼굴 */}
        <circle className="slowrich-animal__eye" cx="61" cy="70" r="2.6" />
        <circle className="slowrich-animal__eye" cx="79" cy="70" r="2.6" />
        <path className="slowrich-animal__line" d="M66 80 Q70 84 74 80" />
      </>
    ),
    squirrel: (
      <>
        {/*
          몸보다 큰 말린 꼬리.
          같은 곡선을 굵은 선(테두리) + 조금 얇은 선(안쪽)으로 두 번 그려,
          초승달이 아니라 끝이 둥글고 도톰한 꼬리로 보이게 한다.
          꼬리 시작점은 몸 안에서 출발해 몸에 붙어 있는 것처럼 읽힌다.
        */}
        <path className="slowrich-animal__tail-outline" d="M70 130 C 112 134, 130 106, 124 80 C 119 60, 102 52, 92 62" />
        <path className="slowrich-animal__tail-fill" d="M70 130 C 112 134, 130 106, 124 80 C 119 60, 102 52, 92 62" />
        {/* 몸 · 발 */}
        <ellipse className="slowrich-animal__shape" cx="52" cy="114" rx="26" ry="29" />
        <ellipse className="slowrich-animal__shape" cx="40" cy="139" rx="10" ry="5.5" />
        <ellipse className="slowrich-animal__shape" cx="66" cy="139" rx="10" ry="5.5" />
        {/* 귀 — 고양이와 구분되도록 작고 둥근 귀 */}
        <ellipse className="slowrich-animal__shape" cx="40" cy="53" rx="6" ry="8.5" transform="rotate(-20 40 53)" />
        <ellipse className="slowrich-animal__shape" cx="64" cy="51" rx="6" ry="8.5" transform="rotate(16 64 51)" />
        {/* 머리 */}
        <circle className="slowrich-animal__shape" cx="52" cy="72" r="21" />
        {/* 묘목 새싹 — 여러 화분을 다루는 플랜트숍·도시농장 */}
        <path className="slowrich-animal__leaf" d="M38 116 C 33 106, 34 98, 40 96 C 43 103, 42 111, 40 116 Z" />
        <path className="slowrich-animal__leaf" d="M53 116 C 50 105, 51 96, 57 94 C 59 102, 58 110, 56 116 Z" />
        <path className="slowrich-animal__leaf" d="M68 116 C 66 107, 68 99, 74 98 C 75 105, 73 111, 70 116 Z" />
        {/* 묘목 트레이 */}
        <rect className="slowrich-animal__prop" x="26" y="114" width="54" height="21" rx="4" />
        <path className="slowrich-animal__line" d="M44 116 L44 133 M62 116 L62 133" />
        {/* 앞발 */}
        <ellipse className="slowrich-animal__shape" cx="24" cy="120" rx="6.5" ry="9" transform="rotate(-18 24 120)" />
        <ellipse className="slowrich-animal__shape" cx="82" cy="120" rx="6.5" ry="9" transform="rotate(18 82 120)" />
        {/* 얼굴 */}
        <circle className="slowrich-animal__eye" cx="44" cy="70" r="2.6" />
        <circle className="slowrich-animal__eye" cx="60" cy="70" r="2.6" />
        <path className="slowrich-animal__line" d="M48 80 Q52 84 56 80" />
      </>
    ),
    cat: (
      <>
        {/* 긴 꼬리 */}
        <path className="slowrich-animal__tail" d="M84 118 C 110 120, 126 106, 122 84" />
        {/* 몸 · 발 */}
        <ellipse className="slowrich-animal__shape" cx="58" cy="108" rx="27" ry="28" />
        <ellipse className="slowrich-animal__shape" cx="45" cy="134" rx="10" ry="5.5" />
        <ellipse className="slowrich-animal__shape" cx="71" cy="134" rx="10" ry="5.5" />
        {/* 삼각형 귀 */}
        <path className="slowrich-animal__shape" d="M40 52 L42 30 L58 44 Z" />
        <path className="slowrich-animal__shape" d="M76 52 L74 30 L58 44 Z" />
        {/* 머리 */}
        <circle className="slowrich-animal__shape" cx="58" cy="64" r="21" />
        {/*
          큰 물뿌리개 — 규모 차이를 나타내는 소품(화분 < 트레이 < 물뿌리개).
          주둥이(왼쪽)와 살수구를 통에 붙여 물뿌리개로 읽히게 하고,
          몸을 다 가리지 않도록 높이를 낮춘다.
        */}
        <path className="slowrich-animal__prop" d="M40 120 L14 110 L14 122 L40 132 Z" />
        <path className="slowrich-animal__prop" d="M16 106 L16 126 L7 122 L7 110 Z" />
        <rect className="slowrich-animal__prop" x="38" y="114" width="60" height="30" rx="7" />
        <path className="slowrich-animal__handle" d="M52 114 C 52 100, 82 100, 82 114" />
        {/* 통을 잡은 앞발 */}
        <ellipse className="slowrich-animal__shape" cx="46" cy="112" rx="6.5" ry="8" transform="rotate(-12 46 112)" />
        <ellipse className="slowrich-animal__shape" cx="90" cy="112" rx="6.5" ry="8" transform="rotate(12 90 112)" />
        {/* 얼굴 */}
        <circle className="slowrich-animal__eye" cx="50" cy="62" r="2.6" />
        <circle className="slowrich-animal__eye" cx="66" cy="62" r="2.6" />
        <path className="slowrich-animal__line" d="M54 72 Q58 76 62 72" />
      </>
    ),
  }

  return (
    <svg
      className="slowrich-animal__icon"
      viewBox="0 0 140 160"
      aria-hidden="true"
      focusable="false"
    >
      {shapes[type]}
    </svg>
  )
}

/* 하트 — 장점이 될 가능성 */
function HeartMark() {
  return (
    <svg className="slowrich-mark__glyph" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M8 14 C 2 10, 0.5 6.5, 2.4 4.1 C 4 2.1, 6.6 2.6, 8 4.9 C 9.4 2.6, 12 2.1, 13.6 4.1 C 15.5 6.5, 14 10, 8 14 Z" />
    </svg>
  )
}

/* 물음표 — 더 확인이 필요한 조건 */
function QuestionMark() {
  return (
    <span className="slowrich-mark__glyph slowrich-mark__glyph--text" aria-hidden="true">
      ?
    </span>
  )
}

export default function SlowRichFitExplorer() {
  const [activeUserId, setActiveUserId] = useState(null)

  const activeUser = USER_TYPES.find((user) => user.id === activeUserId) ?? null

  return (
    <div className="slowrich">
      {/* 왼쪽 — 제품과 사용자 유형이 함께 놓인 장면 */}
      <div className="slowrich-scene">
        {USER_TYPES.map((user) => {
          const isActive = user.id === activeUserId
          return (
            <button
              key={user.id}
              type="button"
              className={`slowrich-animal slowrich-animal--${user.animal}${
                isActive ? ' is-active' : ''
              }`}
              data-reaction={user.reaction}
              aria-pressed={isActive}
              aria-label={user.ariaLabel}
              onClick={() => setActiveUserId(user.id)}
            >
              <span className="slowrich-animal__figure">
                <AnimalIcon type={user.animal} />
                {isActive && (
                  <span className="slowrich-marks" aria-hidden="true">
                    {REACTION_MARKS[user.reaction].map((mark, i) => (
                      <span
                        key={`${mark}-${i}`}
                        className={`slowrich-mark slowrich-mark--${mark}`}
                        style={{ '--mark-index': i }}
                      >
                        {mark === 'heart' ? <HeartMark /> : <QuestionMark />}
                      </span>
                    ))}
                  </span>
                )}
              </span>
              <span className="slowrich-animal__label">{user.label}</span>
            </button>
          )
        })}

        {/* 가운데 — 테이블 위의 SlowRich 제품 */}
        <div className="slowrich-product-stage">
          <div className="slowrich-product">
            <img
              className="slowrich-product__image"
              src={slowRichProduct}
              alt="SlowRich 친환경 비료 스프레이 제품 목업"
              loading="lazy"
            />
          </div>
          <div className="slowrich-table" aria-hidden="true">
            <span className="slowrich-table__top" />
            <span className="slowrich-table__stem" />
            <span className="slowrich-table__base" />
          </div>
        </div>
      </div>

      {/* 오른쪽 — 선택 결과 */}
      <div className="slowrich-panel">
        <div className="slowrich-panel__result" aria-live="polite">
          {activeUser ? (
            <>
              <p className="slowrich-panel__result-label">{activeUser.label}</p>
              <p className="slowrich-panel__result-desc">{activeUser.description}</p>
            </>
          ) : (
            <p className="slowrich-panel__result-empty">아직 선택한 사용자 유형이 없습니다.</p>
          )}
        </div>

        <ul className="slowrich-legend">
          <li className="slowrich-legend__item">
            <span className="slowrich-legend__mark slowrich-legend__mark--heart">
              <HeartMark />
            </span>
            제품 형태가 장점이 될 가능성
          </li>
          <li className="slowrich-legend__item">
            <span className="slowrich-legend__mark slowrich-legend__mark--question">
              <QuestionMark />
            </span>
            추가 확인이 필요한 조건
          </li>
        </ul>

        <div className="slowrich-guide">
          <p className="slowrich-guide__text">
            같은 제품도 사용 환경에 따라 장점과 부담이 달라질 수 있습니다.
            사용자 유형을 눌러 그 차이를 살펴보세요.
          </p>
        </div>
      </div>
    </div>
  )
}
