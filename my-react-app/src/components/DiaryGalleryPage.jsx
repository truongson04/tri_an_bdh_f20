import LazyDiaryImage from "./LazyDiaryImage";
import "./DiaryGalleryPage.css";

const DEFAULT_PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220">
      <rect width="320" height="220" fill="#f7f2ea"/>
      <rect x="10" y="10" width="300" height="200" rx="6" fill="none" stroke="#d8cfc2" stroke-width="2" stroke-dasharray="7 5"/>
      <text x="160" y="116" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#9c8f80">Ảnh kỷ niệm</text>
    </svg>`,
  );

/**
 * Component trang nhật ký riêng hỗ trợ chèn NHIỀU ảnh trên cùng một trang.
 * Tương thích trực tiếp với <DiaryBook> (tự nhận props side và pageNumber).
 *
 * Prop `images` có thể truyền mảng gồm:
 * - Đường dẫn / biến ảnh đã import: `[anh1, anh2, anh3]`
 * - Hoặc object kèm chú thích: `[{ src: anh1, caption: "Khoảnh khắc đẹp" }, ...]`
 */
export default function DiaryGalleryPage({
  pageNumber,
  date,
  weather,
  mood,
  title,
  content,
  images = [],
  columns = 2,
  quote,
  note,
  side = "right",
  children,
  isFull,
}) {
  const paragraphs = Array.isArray(content)
    ? content
    : typeof content === "string"
      ? content.split("\n").filter((line) => line.trim() !== "")
      : [];

  const normalizedImages = images.map((item, index) => {
    if (typeof item === "string") {
      return { src: item, caption: "", alt: title || `Ảnh ${index + 1}` };
    }
    return {
      src: item?.src || DEFAULT_PLACEHOLDER,
      caption: item?.caption || "",
      alt: item?.alt || item?.caption || title || `Ảnh ${index + 1}`,
    };
  });

  const count = normalizedImages.length;
  const layoutClass =
    count === 1
      ? "diary-gallery--single"
      : count === 3 && columns === 2
        ? "diary-gallery--featured-three"
        : `diary-gallery--cols-${Math.min(Math.max(columns, 1), 3)}`;

  return (
    <article className={`diary-page diary-page--${side} diary-gallery-page`}>
      {/* Lề đỏ đặc trưng của sổ tay */}
      <div className="diary-page__margin-line" aria-hidden="true" />

      {/* Phần đầu trang */}
      <header className="diary-page__header">
        <div className="diary-page__meta">
          {date && <span className="diary-page__date">{date}</span>}
          {(weather || mood) && (
            <div className="diary-page__tags">
              {weather && <span className="diary-page__tag">{weather}</span>}
              {mood && <span className="diary-page__tag">{mood}</span>}
            </div>
          )}
        </div>
      </header>

      {/* Phần thân trang chứa chữ và lưới nhiều ảnh */}
      <div className="diary-page__body diary-gallery-page__body">
        {title && <h2 className="diary-page__title">{title}</h2>}

        {paragraphs.map((text, index) => (
          <p key={index} className="diary-page__paragraph">
            {text}
          </p>
        ))}

        {count > 0 && (
          <div className={`diary-gallery ${layoutClass}`}>
            {normalizedImages.map((img, index) => (
              <figure key={index} className="diary-gallery__item">
                <span className="diary-gallery__tape" aria-hidden="true" />
                <LazyDiaryImage
                  src={img.src}
                  alt={img.alt}
                  className={`${isFull ? "full_img" : "diary-gallery__img"}`}
                />
                {img.caption && (
                  <figcaption className="diary-gallery__caption">
                    {img.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}

        {children}

        {quote && (
          <blockquote className="diary-page__quote">“{quote}”</blockquote>
        )}

        {note && (
          <aside className="diary-page__sticky-note">
            <span className="diary-page__sticky-label">Ghi chú nhỏ:</span>
            <p>{note}</p>
          </aside>
        )}
      </div>

      {/* Số trang */}
      <footer className="diary-page__footer">
        {pageNumber !== undefined && (
          <span className="diary-page__number">- {pageNumber} -</span>
        )}
      </footer>
    </article>
  );
}
