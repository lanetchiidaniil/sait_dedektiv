/** Квадратная карточка-силуэт персонажа, общая для всех экранов дела. */
export default function Avatar({ person, large = false, masked = false, expression = 'neutral' }) {
  const hairDescription = (person.hair || '').toLocaleLowerCase();
  const outfitDescription = (person.outfit || '').toLocaleLowerCase();
  const mainHairDescription = hairDescription.split(/[,.;]/, 1)[0];
  const mainOutfitDescription = outfitDescription.split(/[,.;]/, 1)[0];
  const hairStyle = /кос|braid/.test(mainHairDescription)
    ? 'braid'
    : /хвост|ponytail/.test(mainHairDescription)
      ? 'ponytail'
      : /пуч|bun/.test(mainHairDescription)
        ? 'bun'
        : /длин|long/.test(mainHairDescription)
          ? 'long'
          : /кудр|curl|волнист|wavy/.test(mainHairDescription)
            ? 'curly'
            : /шап|cap|hat/.test(mainHairDescription)
              ? 'covered'
              : 'short';
  const hairTone = /сед|сер|grey|gray/.test(mainHairDescription)
    ? 'silver'
    : /светл|рус|blond|light/.test(mainHairDescription)
      ? 'light'
      : 'dark';
  const outfitTone = /син|голуб|blue|navy/.test(mainOutfitDescription)
    ? 'blue'
    : /зел|олив|хаки|green|olive|khaki/.test(mainOutfitDescription)
      ? 'green'
      : /красн|бордо|wine|red/.test(mainOutfitDescription)
        ? 'red'
        : /бирюз|teal|turquoise/.test(mainOutfitDescription)
          ? 'teal'
          : /фиолет|purple|violet/.test(mainOutfitDescription)
            ? 'purple'
            : /охр|горч|желт|yellow|gold/.test(mainOutfitDescription)
              ? 'ochre'
              : /корич|каштан|brown|beige|бежев/.test(mainOutfitDescription)
                ? 'earth'
                : /бел|светл|white|light/.test(mainOutfitDescription)
                  ? 'light'
                  : '';
  const facialHair = /бород|усы|усат|beard|mustache|moustache/.test(hairDescription);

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
          {facialHair && <span className="avatar-facial-hair" />}
          <span className={`avatar-expression avatar-expression-${expression}`}>
            <i className="avatar-eye avatar-eye-left" />
            <i className="avatar-eye avatar-eye-right" />
            <i className="avatar-brow avatar-brow-left" />
            <i className="avatar-brow avatar-brow-right" />
            <i className={`avatar-mouth avatar-mouth-${expression}`} />
            {expression === 'angry' && (
              <svg
                className="avatar-anger"
                viewBox="0 0 18 18"
                aria-hidden="true"
              >
                <path d="M14 2 9 7l5 2-7 7M12 2 6 3M5 8 2 5" />
              </svg>
            )}
            {expression === 'sad' && <i className="avatar-tear" />}
          </span>
        </>
      )}
      {masked && (
        <svg
          className="avatar-mask"
          viewBox="0 0 72 36"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M2 5C13 1 25 2 33 8c2 2 4 2 6 0 8-6 20-7 31-3l-1 11c-1 13-10 19-20 14l-10-5c-2-1-4-1-6 0l-10 5C13 35 4 29 3 16L2 5Zm12 9c6-4 13-3 19 2-4 5-12 6-17 2-2-1-3-2-2-4Zm44 0c-6-4-13-3-19 2 4 5 12 6 17 2 2-1 3-2 2-4Z"
          />
        </svg>
      )}
    </div>
  );
}
