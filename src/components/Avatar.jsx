/** Круглый портрет персонажа, общий для допросов, списка подозреваемых и разбора дела. */
export default function Avatar({ person, large = false }) {
  return (
    <div
      className={`avatar avatar-${person.accent}${large ? ' avatar-large' : ''}`}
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
          <span className="avatar-head" />
          <span className="avatar-body" />
          <span className="avatar-initials">{person.initial}</span>
        </>
      )}
    </div>
  );
}
