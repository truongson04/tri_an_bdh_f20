import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import "./LyricsStickyNote.css";

const DEFAULT_TITLE = "Lời bài hát sát cánh bên nhau";

const DEFAULT_LYRICS = `Tình yêu sẽ luôn luôn còn mãi.
Tình bạn sẽ luôn luôn còn hoài.
Để ta sẽ mãi mãi khắc ghi 1 thời thơ ấu dấu yêu.

Một điều ước tuy thật nhỏ bé,
ta sẽ ước có nhau suốt đời.
Tình bạn sẽ mãi mãi không phai, không phai bạn ơi.

Hãy nắm tay nhau bạn ơi bạn ơi
Để cho những ước mơ bay thật xa.
Hãy nắm tay nhau bạn ơi bạn ơi
Để cho ta mãi luôn luôn gần nhau.

Hãy hát lên đi bạn ơi bạn ơi
Để nụ cười sẽ luôn trên bờ môi.
Hãy hát lên đi bạn ơi bạn ơi
Để cho cuộc sống thêm bao niềm vui.

Dù mai có nhọc nhằn, có những gian nan
Và cũng có giận hờn với những mưu toan,
Bạn hiền ơi hãy vững tin cùng nhau vượt qua điều đó.

Và trên bước đường đời sẽ thấy vui hơn
Vì ta có bạn bè sát cánh bên nhau...

Cùng nhau vượt qua ngàn cơn bão tố phong ba

ĐK:
Tình yêu sẽ luôn luôn còn mãi.
Tình bạn sẽ luôn luôn còn hoài.
Để ta sẽ mãi mãi khắc ghi 1 thời thơ ấu dấu yêu.

Một điều ước tuy thật nhỏ bé,
ta sẽ ước có nhau suốt đời.
Tình bạn sẽ mãi mãi không phai, không phai bạn ơi.

***
Tay trong tay nào ta cùng vui ta cùng ca hát.
Tay trong tay nào ta cùng vui ta cùng quay đều.
Tay trong tay nào ta cùng vui theo nhịp chân bước hấy hây hầy...`;

/**
 * Component tờ giấy dán ghi chú có thể tái sử dụng.
 * Khi đóng: hiện tờ giấy note dán băng dính kèm tiêu đề.
 * Khi bấm vào: mở tờ giấy note lớn chứa đầy đủ nội dung (cuộn mượt trên cả iOS và desktop).
 */
export default function LyricsStickyNote({
  title = DEFAULT_TITLE,
  lyrics = DEFAULT_LYRICS,
  hint = "Nhấn để mở",
}) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const stanzas = lyrics
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <>
      <button
        type="button"
        className="lyrics-note-tab"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(true);
        }}
        aria-expanded={isOpen}
      >
        <span className="lyrics-note-tab__tape" aria-hidden="true" />
        <span className="lyrics-note-tab__title">{title}</span>
      </button>

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="lyrics-note-modal"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(false);
            }}
          >
            <article
              className="lyrics-note-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="lyrics-note-sheet__tape" aria-hidden="true" />

              <header className="lyrics-note-sheet__header">
                <h2 className="lyrics-note-sheet__title">{title}</h2>
                <button
                  type="button"
                  className="lyrics-note-sheet__close"
                  onClick={() => setIsOpen(false)}
                  aria-label="Đóng tờ ghi chú"
                >
                  ×
                </button>
              </header>

              <div className="lyrics-note-sheet__body">
                {stanzas.map((stanza, index) => (
                  <p key={index} className="lyrics-note-sheet__stanza">
                    {stanza}
                  </p>
                ))}
              </div>

              <footer className="lyrics-note-sheet__footer">
                <button
                  type="button"
                  className="lyrics-note-sheet__done-btn"
                  onClick={() => setIsOpen(false)}
                >
                  Gấp giấy lại
                </button>
              </footer>
            </article>
          </div>,
          document.body,
        )}
    </>
  );
}
