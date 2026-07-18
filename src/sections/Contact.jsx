/* [SEC-CONTACT] */

/*
  실제 값이 있는 항목만 렌더링한다. 값이 없으면 '입력 예정'을 출력하지 않고
  항목 자체를 숨긴다(임의의 연락처·링크를 생성하지 않는다).

  이메일·전화번호·이력서는 실제 값을 받으면 value/href 를 채운다.
    - email  : value 'name@example.com',     href 'mailto:name@example.com'
    - phone  : value '010-0000-0000',        href 'tel:01000000000'
    - resume : value '이력서 내려받기 (PDF)', href '/이력서.pdf' (public/ 에 파일 배치)
  github 는 배포된 저장소로 확인된 공개 주소다.
*/
const CONTACT_ITEMS = [
  { key: 'email', label: '이메일', value: null, href: null },
  { key: 'phone', label: '전화번호', value: null, href: null },
  { key: 'resume', label: '이력서', value: null, href: null, download: true },
]

export default function Contact() {
  const items = CONTACT_ITEMS.filter((item) => item.value && item.href)

  return (
    <section id="contact" className="section">
      <div className="container">
        <p className="section__label">Contact</p>
        <h2 className="section__title contact__title">
          연구의 가능성이 실제 이용으로 이어지는 일에 함께하고 싶습니다.
        </h2>
        <p className="section__body contact__lead">
          다양한 이용 조건을 가진 고령자가 자신에게 맞는 방식으로 인지건강
          관리를 이어갈 수 있도록, 연구·서비스·사업을 어떻게 연결할 수 있을지
          이야기 나누고 싶습니다.
        </p>

        {items.length > 0 && (
          <ul className="contact__list">
            {items.map(({ key, label, value, href, download, external }) => (
              <li key={key} className="card contact__item">
                <p className="contact__label">{label}</p>
                <a
                  className="contact__value"
                  href={href}
                  {...(download ? { download: '' } : {})}
                  {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                >
                  {value}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
