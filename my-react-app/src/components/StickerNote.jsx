const DEFAULT_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <rect width="120" height="120" rx="12" fill="#f3ede4"/>
      <circle cx="60" cy="46" r="20" fill="#d3c6b6"/>
      <path d="M24 104 C28 78, 92 78, 96 104" fill="#d3c6b6"/>
    </svg>`,
  );

/**
 * Component tờ note sticker có thể tái sử dụng.
 * - Khi variant="tab": hiển thị ô sticker nhỏ dán trên trang sổ (bấm để mở).
 * - Khi variant="expanded": hiển thị sticker trải xuống gồm ảnh avatar và thông tin cá nhân.
 */
export default function StickerNote({
  avatar,
  name,
  role,
  instagram,
  color = "#fff3a1",
  isOpen = false,
  onToggle,
  index,
  variant = "tab",
}) {
  const avatarSrc = avatar || DEFAULT_AVATAR;

  if (variant === "expanded") {
    return (
      <div
        className="sticker-note sticker-note--expanded"
        style={{ backgroundColor: color }}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="sticker-note__tape" aria-hidden="true" />
        <img
          src={avatarSrc}
          alt={name || "Avatar thành viên"}
          className="sticker-note__avatar sticker-note__avatar--large"
          decoding="async"
        />
        <div className="sticker-note__info">
          <p className="sticker-note__row">
            <span className="sticker-note__label">Họ và tên:</span>{" "}
            <strong className="sticker-note__value">{name}</strong>
          </p>
          <p className="sticker-note__row">
            <span className="sticker-note__label">Chức vụ:</span>{" "}
            <span className="sticker-note__value">{role}</span>
          </p>
          <p className="sticker-note__row">
            <span className="sticker-note__label">Instagram:</span>{" "}
            <span className="sticker-note__value">{instagram}</span>
          </p>
        </div>
        {onToggle && (
          <button
            type="button"
            className="sticker-note__close"
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            aria-label="Gấp sticker lại"
          >
            ×
          </button>
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      className={`sticker-note sticker-note--tab ${
        isOpen ? "sticker-note--active" : ""
      }`}
      style={{ backgroundColor: color }}
      onClick={(e) => {
        e.stopPropagation();
        if (onToggle) onToggle();
      }}
      aria-expanded={isOpen}
      title={name}
    >
      <span className="sticker-note__tape sticker-note__tape--small" aria-hidden="true" />
      <img
        src={avatarSrc}
        alt={name || `Thành viên ${index + 1}`}
        className="sticker-note__avatar"
        decoding="async"
      />
      <span className="sticker-note__short-name">
        {name ? name.split(" ").slice(-1)[0] : `#${index + 1}`}
      </span>
    </button>
  );
}
