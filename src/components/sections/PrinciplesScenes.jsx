import guestRaw from '../../content/guestwords.json';
import { typo } from '../../content/index.js';

/*
  Экран «Люди прежде всего»: отзывы на бирках от кофейных пакетов. Бирки подвешены на деревянную рейку
  на бечёвке; при наведении бирка раскачивается. У каждой свой материал: крафт, сливки, эспрессо, карамель.
  Тексты лежат в src/content/guestwords.json (образцы, перед запуском заменить настоящими).
*/

const list = guestRaw.items;
const TONES = ['kraft', 'cream', 'espresso', 'latte', 'espresso', 'kraft'];
const ROT = [0, 0, 0, 0, 0, 0];

function Tag({ r, i }) {
  const tone = TONES[i % TONES.length];
  return (
    <article className={`pr-tag pr-tag--${tone}`} style={{ '--i': i, '--rot': `${ROT[i % ROT.length]}deg` }}>
      <span className="pr-tag__twine" aria-hidden="true" />
      <div className="pr-tag__body">
        <span className="pr-tag__hole" aria-hidden="true" />
        <header className="pr-tag__who">
          <span className="pr-tag__ava" aria-hidden="true">
            {r.name.slice(0, 1)}
          </span>
          <span>
            <b>{r.name}</b>
            <small>{r.note}</small>
          </span>
        </header>
        <p className="pr-tag__text">{typo(r.text)}</p>
        <footer className="pr-tag__foot">
          <span>MERÀ</span>
          <span className="pr-tag__beans" aria-label={`Оценка ${r.rating || 5} из 5`}>
            {Array.from({ length: r.rating || 5 }).map((_, k) => (
              <i key={k} />
            ))}
          </span>
        </footer>
      </div>
    </article>
  );
}

export function ReviewStack() {
  const rows = [list.slice(0, 3), list.slice(3, 6)].filter((r) => r.length);
  return (
    <div className="pr-wall">
      {rows.map((row, ri) => (
        <div className="pr-wall__row" key={ri}>
          <span className="pr-wall__rail" aria-hidden="true" />
          {row.map((r, i) => (
            <Tag r={r} i={ri * 3 + i} key={r.name} />
          ))}
        </div>
      ))}
    </div>
  );
}
