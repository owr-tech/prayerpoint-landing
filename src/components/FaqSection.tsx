import { FAQ_ITEMS, LABELS } from '../lib/i18n';
import { useLocale } from '../lib/locale';

export function FaqSection() {
  const { locale } = useLocale();
  const labels = LABELS[locale];

  return (
    <section
      className="flex flex-col gap-10 bg-white px-5 py-16 text-center sm:px-20 sm:py-[72px] xl:h-[940px]"
    >
      <h2 style={{ margin: 0, textAlign: 'center', font: '700 40px Poppins, sans-serif' }}>
        {labels.faqTitle}
      </h2>
      <div
        style={{
          width: 880,
          maxWidth: '100%',
          alignSelf: 'center',
          borderTop: '1px solid #E3E3E3',
          textAlign: 'left',
        }}
      >
        {FAQ_ITEMS[locale].map((item, index) => (
          <details
            key={item.question}
            name="faq"
            open={index === 0}
            style={{ borderBottom: '1px solid #E3E3E3' }}
          >
            <summary
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 24,
                padding: '22px 8px',
                listStyle: 'none',
                cursor: 'pointer',
                font: '600 19px/1.3 Poppins, sans-serif',
              }}
            >
              <span>{item.question}</span>
              <svg
                className="pm"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                aria-hidden="true"
                style={{ flex: 'none', color: '#D62828', transition: 'transform .2s' }}
              >
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </summary>
            <p
              style={{
                margin: 0,
                padding: '0 56px 24px 8px',
                fontSize: 16,
                lineHeight: 1.55,
                color: '#6B6B6B',
              }}
            >
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
