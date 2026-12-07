import Reveal from '../Reveal.jsx';
import './Gallery.css';

/*
  Галерея-лента: фото в форме арок.
  Лента медленно едет сама (туда и обратно). Когда человек наводит мышь, касается или листает, она останавливается
  и снова трогается через пару секунд. Мышью ленту можно «тянуть» (с инерцией), пальцем — свайпать.
  При включённом «уменьшении движения» в системе автоскролла нет.
  Это второстепенный контент «полистать», поэтому горизонтальная прокрутка уместна на всех экранах.
*/
export default function Gallery({ id, title, images, className = "" }) {
  // фото едут по кругу без остановок: набор повторён дважды, дорожка сдвигается ровно на половину и начинает заново
  const loop = [...images, ...images];
  return (
    <section className={`light gallery ${className}`} id={id}>
      <div className="wrap">
        <Reveal as="h2" className="h2 h2--center">
          {title}
        </Reveal>
      </div>

      <div className="strip" aria-label="Галерея фотографий">
        <div className="strip__track" style={{ '--n': images.length }}>
          {loop.map((img, i) => (
            <div className="strip__item" key={img.image + i} aria-hidden={i >= images.length ? 'true' : undefined}>
              <img src={img.image} alt={i >= images.length ? '' : img.alt} loading="eager" draggable="false" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
