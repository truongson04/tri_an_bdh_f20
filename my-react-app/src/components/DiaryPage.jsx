const DEFAULT_PAGE_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="270" viewBox="0 0 440 270">
      <rect width="440" height="270" fill="#f7f2ea"/>
      <rect x="14" y="14" width="412" height="242" rx="6" fill="none" stroke="#d8cfc2" stroke-width="2" stroke-dasharray="8 6"/>
      <text x="220" y="142" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#9c8f80">Ảnh kỷ niệm</text>
    </svg>`,
  );

/**
 * Component dùng chung cho mọi trang trong quyển nhật ký.
 * Chỉ cần truyền các props khác nhau để tạo nội dung riêng cho từng trang.
 */
export default function DiaryPage({
  pageNumber,
  date,
  weather,
  mood,
  title,
  content,
  quote,
  tasks,
  note,
  image,
  imageCaption,
  hideDefaultImage = false,
  isBlank = false,
  side = "right",
  children,
}) {
  const paragraphs = Array.isArray(content)
    ? content
    : typeof content === "string"
      ? content.split("\n").filter((line) => line.trim() !== "")
      : [];

  return (
    <article className={`diary-page diary-page--${side}`}>
      {/* Lề đỏ đặc trưng của vở học sinh / sinh viên */}
      <div className="diary-page__margin-line" aria-hidden="true" />

      {/* Phần đầu trang: Ngày tháng, thời tiết, tâm trạng bằng chữ viết tay */}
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

      {/* Phần nội dung chính trên dòng kẻ ngang */}
      <div className="diary-page__body">
        {!isBlank && (
          <>
            {title && <h2 className="diary-page__title">{title}</h2>}

            {paragraphs.map((text, index) => (
              <p key={index} className="diary-page__paragraph">
                {text}
              </p>
            ))}

            {children}

            {(image || !hideDefaultImage) && (
              <figure className="diary-page__polaroid">
                <span className="diary-page__tape" aria-hidden="true" />
                <img
                  src={image || DEFAULT_PAGE_IMAGE}
                  alt={imageCaption || title || "Ảnh kỷ niệm"}
                  className="diary-page__image img_shunShine_Bach"
                  loading="lazy"
                  decoding="async"
                />
                {imageCaption && (
                  <figcaption className="diary-page__caption">
                    {imageCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {quote && (
              <blockquote className="diary-page__quote">“{quote}”</blockquote>
            )}

            {Array.isArray(tasks) && tasks.length > 0 && (
              <ul className="diary-page__tasks">
                {tasks.map((task, idx) => (
                  <li
                    key={idx}
                    className={`diary-page__task ${
                      task.done ? "diary-page__task--done" : ""
                    }`}
                  >
                    <span>- {task.text}</span>
                  </li>
                ))}
              </ul>
            )}

            {note && (
              <aside className="diary-page__sticky-note">
                <span className="diary-page__sticky-label">Ghi chú nhỏ:</span>
                <p>{note}</p>
              </aside>
            )}
          </>
        )}
      </div>

      {/* Số trang ở góc dưới */}
      <footer className="diary-page__footer">
        {pageNumber !== undefined && (
          <span className="diary-page__number">- {pageNumber} -</span>
        )}
      </footer>
    </article>
  );
}
