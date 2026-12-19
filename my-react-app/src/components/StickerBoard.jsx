import { useState } from "react";
import StickerNote from "./StickerNote";
import "./Sticker.css";

const DEFAULT_PER_ROW = 5;

/**
 * Bảng dán các tờ note sticker theo từng hàng.
 * - Có thể truyền rowCounts (ví dụ [1, 5, 5]) để tùy chỉnh số sticker mỗi hàng.
 * - Khi bấm vào một sticker, sticker đó sẽ trải xuống ngay dưới hàng của nó
 *   và các sticker khác tự động đóng lại.
 */
export default function StickerBoard({ stickers = [], rowCounts }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const rows = [];
  if (Array.isArray(rowCounts) && rowCounts.length > 0) {
    let cursor = 0;
    for (const count of rowCounts) {
      if (cursor >= stickers.length) break;
      rows.push({
        startIndex: cursor,
        items: stickers.slice(cursor, cursor + count),
      });
      cursor += count;
    }
    while (cursor < stickers.length) {
      rows.push({
        startIndex: cursor,
        items: stickers.slice(cursor, cursor + DEFAULT_PER_ROW),
      });
      cursor += DEFAULT_PER_ROW;
    }
  } else {
    for (let i = 0; i < stickers.length; i += DEFAULT_PER_ROW) {
      rows.push({
        startIndex: i,
        items: stickers.slice(i, i + DEFAULT_PER_ROW),
      });
    }
  }

  const handleToggle = (idx) => {
    setActiveIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div
      className="sticker-board"
      onClick={(e) => e.stopPropagation()}
      role="region"
      aria-label="Danh sách các tiên nữ xứ HANU"
    >
      {rows.map((row) => {
        const isSingle = row.items.length === 1;
        const activeInRow =
          activeIndex !== null &&
          activeIndex >= row.startIndex &&
          activeIndex < row.startIndex + row.items.length
            ? stickers[activeIndex]
            : null;

        return (
          <div key={row.startIndex} className="sticker-board__row-group">
            <div
              className={`sticker-board__row ${
                isSingle ? "sticker-board__row--single" : ""
              }`}
            >
              {row.items.map((item, offset) => {
                const idx = row.startIndex + offset;
                return (
                  <StickerNote
                    key={item.id ?? idx}
                    index={idx}
                    avatar={item.avatar}
                    name={item.name}
                    role={item.role}
                    instagram={item.instagram}
                    color={item.color}
                    isOpen={activeIndex === idx}
                    onToggle={() => handleToggle(idx)}
                  />
                );
              })}
            </div>

            <div
              className={`sticker-board__drawer ${
                activeInRow ? "sticker-board__drawer--open" : ""
              }`}
            >
              <div className="sticker-board__drawer-inner">
                {activeInRow && (
                  <StickerNote
                    variant="expanded"
                    avatar={activeInRow.avatar}
                    name={activeInRow.name}
                    role={activeInRow.role}
                    instagram={activeInRow.instagram}
                    color={activeInRow.color}
                    onToggle={() => setActiveIndex(null)}
                  />
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
