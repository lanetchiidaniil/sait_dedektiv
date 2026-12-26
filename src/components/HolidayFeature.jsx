import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

function TreeArt() {
  return (
    <svg
      className="holiday-tree-art"
      viewBox="0 0 220 230"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="holiday-tree-star"
        d="m110 5 8 17 18 2-13 12 4 18-17-9-16 9 3-18-13-12 18-2z"
      />
      <path
        className="holiday-tree-shape"
        d="m110 35-29 45h18L70 116h21l-39 58h116l-39-58h21l-29-36h18z"
      />
      <path
        className="holiday-tree-garland"
        d="M88 75q24 16 47 0M75 111q35 20 69 1M60 151q50 24 98 1"
      />
      <path
        className="holiday-tree-trunk"
        d="M99 170h22v31H99z"
      />
      <g className="holiday-tree-ornaments">
        <circle
          cx="93"
          cy="89"
          r="5"
        />
        <circle
          cx="128"
          cy="97"
          r="5"
        />
        <circle
          cx="108"
          cy="112"
          r="5"
        />
        <circle
          cx="82"
          cy="131"
          r="5"
        />
        <circle
          cx="139"
          cy="135"
          r="5"
        />
        <circle
          cx="108"
          cy="150"
          r="5"
        />
        <circle
          cx="90"
          cy="159"
          r="4"
        />
        <circle
          cx="128"
          cy="161"
          r="4"
        />
      </g>
      <g className="holiday-tree-lights">
        <circle
          cx="104"
          cy="76"
          r="2.5"
        />
        <circle
          cx="124"
          cy="80"
          r="2.5"
        />
        <circle
          cx="88"
          cy="113"
          r="2.5"
        />
        <circle
          cx="127"
          cy="117"
          r="2.5"
        />
        <circle
          cx="69"
          cy="151"
          r="2.5"
        />
        <circle
          cx="151"
          cy="151"
          r="2.5"
        />
      </g>
    </svg>
  );
}

export default function HolidayFeature({ t }) {
  const [letterOpen, setLetterOpen] = useState(false);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [noteVisible, setNoteVisible] = useState(false);
  const [envelopeDropped, setEnvelopeDropped] = useState(false);

  useEffect(() => {
    if (!letterOpen) return undefined;
    const openTimer = window.setTimeout(() => setEnvelopeOpened(true), 80);
    const noteTimer = window.setTimeout(() => setNoteVisible(true), 900);
    const dropTimer = window.setTimeout(() => setEnvelopeDropped(true), 1750);
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(noteTimer);
      window.clearTimeout(dropTimer);
    };
  }, [letterOpen]);

  useEffect(() => {
    if (!letterOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setLetterOpen(false);
        setEnvelopeOpened(false);
        setNoteVisible(false);
        setEnvelopeDropped(false);
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [letterOpen]);

  const closeLetter = () => {
    setLetterOpen(false);
    setEnvelopeOpened(false);
    setNoteVisible(false);
    setEnvelopeDropped(false);
  };

  return (
    <section
      className="holiday-feature"
      aria-labelledby="holiday-feature-title"
    >
      <div className="holiday-feature-copy">
        <span className="section-kicker">{t('НОВОГОДНЕЕ ПОЗДРАВЛЕНИЕ')}</span>
        <h2 id="holiday-feature-title">{t('Тёплая весточка')}</h2>
      </div>
      <div className="holiday-tree-scene">
        <TreeArt />
        <div className="holiday-gifts">
          <span className="holiday-gift gift-tiny gift-back-left">
            <i />
          </span>
          <span className="holiday-gift gift-small">
            <i />
          </span>
          <button
            className="holiday-envelope-button"
            type="button"
            aria-label={t('Открыть новогоднее поздравление')}
            onClick={() => {
              setNoteVisible(false);
              setEnvelopeOpened(false);
              setEnvelopeDropped(false);
              setLetterOpen(true);
            }}
          >
            <span className="holiday-envelope-flap" />
            <span className="holiday-envelope-paper" />
            <span className="holiday-envelope-front" />
          </button>
          <span className="holiday-gift gift-large">
            <i />
          </span>
          <span className="holiday-gift gift-tiny gift-back-right">
            <i />
          </span>
        </div>
      </div>
      <p className="holiday-envelope-hint">{t('Нажми на конверт — внутри поздравление')}</p>

      {letterOpen && (
        <div
          className={`holiday-letter-backdrop${envelopeOpened ? ' envelope-open' : ''}${noteVisible ? ' note-visible' : ''}${envelopeDropped ? ' envelope-dropped' : ''}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLetter();
          }}
        >
          <div className="holiday-letter-stage">
            <div
              className="holiday-envelope-animation"
              aria-hidden="true"
            >
              <span className="animation-envelope-paper">
                <span />
              </span>
              <span className="animation-envelope-flap" />
              <span className="animation-envelope-front" />
            </div>
            <article
              className={`holiday-letter-card${noteVisible ? ' is-visible' : ''}`}
              role="dialog"
              aria-modal="true"
              aria-hidden={!noteVisible}
              aria-labelledby="holiday-letter-title"
            >
              <button
                className="holiday-letter-close"
                type="button"
                onClick={closeLetter}
                aria-label={t('Закрыть')}
              >
                <Icon name="x" />
              </button>
              <span className="section-kicker">{t('ОТ ДЕТЕКТИВНОГО БЮРО')}</span>
              <h2 id="holiday-letter-title">{t('С Новым годом!')}</h2>
              <p>
                {t(
                  'Пусть в новом году загадки раскрываются, хорошие новости приходят чаще, а рядом всегда будут надёжные люди.',
                )}
              </p>
              <p>
                {t(
                  'Желаем тепла, здоровья, вдохновения и побольше поводов для радости. Спасибо, что расследуешь вместе с нами!',
                )}
              </p>
              <span className="holiday-letter-signature">{t('С теплом, команда Дедектива')}</span>
            </article>
          </div>
        </div>
      )}
    </section>
  );
}
