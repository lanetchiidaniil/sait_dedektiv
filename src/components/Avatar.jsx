/** Квадратная карточка-силуэт персонажа, общая для всех экранов дела. */
export default function Avatar({ person, large = false, masked = false }) {
  const hairDescription = (person.hair || '').toLocaleLowerCase();
  const outfitDescription = (person.outfit || '').toLocaleLowerCase();
  const hairStyle = /кос|braid/.test(hairDescription)
    ? 'braid'
    : /хвост|ponytail/.test(hairDescription)
      ? 'ponytail'
      : /пуч|bun/.test(hairDescription)
        ? 'bun'
        : /длин|long/.test(hairDescription)
          ? 'long'
          : 'short';
  const hairTone = /сед|сер|grey|gray/.test(hairDescription)
    ? 'silver'
    : /светл|рус|blond|light/.test(hairDescription)
      ? 'light'
      : 'dark';
  const outfitTone = /син|голуб|blue|navy/.test(outfitDescription)
    ? 'blue'
    : /зел|green/.test(outfitDescription)
      ? 'green'
      : /красн|бордо|wine|red/.test(outfitDescription)
        ? 'red'
        : /бел|светл|white|light/.test(outfitDescription)
          ? 'light'
          : '';

  return (
    <div
      className={`avatar avatar-${person.accent} avatar-hair-${hairStyle} avatar-hair-tone-${hairTone}${outfitTone ? ` avatar-outfit-${outfitTone}` : ''}${masked ? ' avatar-masked' : ''}${large ? ' avatar-large' : ''}`}
      aria-hidden="true"
    >
      {person.imageUrl ? (
        <img
          className="avatar-image"
          src={person.imageUrl}
          alt=""
        />
      ) : (
        <>
          <span className="avatar-body" />
          <span className="avatar-hair" />
          <span className="avatar-head" />
        </>
      )}
      {masked && <span className="avatar-mask" />}
    </div>
  );
}
