import React, { useState, useEffect, useRef, useMemo } from "react";
import DiaryPage from "./DiaryPage";
import "./Diary.css";

const SPIRAL_RINGS = Array.from({ length: 14 }, (_, i) => i);

/**
 * Component quyển nhật ký 3D có hiệu ứng lật trang.
 * Nhận các <DiaryPage /> làm children, tự động ghép vào 2 mặt của từng tờ giấy
 * và bọc ngoài bằng bìa trước / bìa sau màu hồng.
 */
export default function DiaryBook({
  title = "Sổ tay họp Đội",
  logo = "",
  children,
}) {
  const [currentSheet, setCurrentSheet] = useState(0);
  const [flippingIndex, setFlippingIndex] = useState(null);
  const flipTimerRef = useRef(null);

  const pages = useMemo(() => React.Children.toArray(children), [children]);

  // Ghép bìa trước, các cặp trang nội dung, và bìa sau thành danh sách các tờ (sheets)
  const sheets = useMemo(() => {
    const list = [];

    // Tờ 0: Mặt trước là Bìa hồng, mặt sau là Mặt trong bìa trước
    list.push({
      id: "cover-front",
      front: (
        <div className="diary-cover diary-cover--front">
          <div className="diary-cover__spiral" aria-hidden="true">
            {SPIRAL_RINGS.map((ring) => (
              <span key={ring} className="diary-cover__spiral-ring" />
            ))}
          </div>
          <div className="diary-cover__stitch" aria-hidden="true" />
          <div className="diary-cover__elastic" aria-hidden="true" />

          <div className="diary-cover__header">
            <h1 className="diary-cover__title">{title}</h1>
          </div>

          {logo && (
            <div className="diary-cover__logo-wrap">
              <img
                src={logo}
                alt={`Logo ${title}`}
                className="diary-cover__logo"
              />
            </div>
          )}

          <button type="button" className="diary-cover__open-btn">
            Mở sổ →
          </button>
        </div>
      ),
      back: (
        <div className="diary-inside-cover diary-inside-cover--front">
          <div className="diary-inside-cover__card">
            <p className="diary-inside-cover__heading"></p>
            <p className="diary-inside-cover__text">“HANU lu là phẳng”</p>
          </div>
        </div>
      ),
    });

    // Các tờ nội dung: mỗi tờ gồm 2 trang (trước = phải, sau = trái)
    for (let i = 0; i < pages.length; i += 2) {
      const rightPage = pages[i];
      const leftPage = pages[i + 1];

      const clonedRight = React.isValidElement(rightPage)
        ? React.cloneElement(rightPage, {
            side: "right",
            pageNumber: rightPage.props.pageNumber ?? i + 1,
          })
        : rightPage;

      const clonedLeft = leftPage ? (
        React.isValidElement(leftPage) ? (
          React.cloneElement(leftPage, {
            side: "left",
            pageNumber: leftPage.props.pageNumber ?? i + 2,
          })
        ) : (
          leftPage
        )
      ) : (
        <DiaryPage isBlank side="left" pageNumber={i + 2} />
      );

      list.push({
        id: `sheet-${i}`,
        front: clonedRight,
        back: clonedLeft,
      });
    }

    // Tờ cuối: Mặt trước là trang lót cuối, mặt sau là Bìa sau màu hồng
    list.push({
      id: "cover-back",
      front: (
        <div className="diary-inside-cover diary-inside-cover--back">
          <div className="diary-inside-cover__end-note">
            <span>Hết quyển</span>
            <p>Cảm ơn vì đã lưu giữ những kỷ niệm đẹp.</p>
          </div>
        </div>
      ),
      back: (
        <div className="diary-cover diary-cover--back">
          <div className="diary-cover__spiral" aria-hidden="true">
            {SPIRAL_RINGS.map((ring) => (
              <span key={ring} className="diary-cover__spiral-ring" />
            ))}
          </div>
          <div className="diary-cover__stitch" aria-hidden="true" />
          <div className="diary-cover__elastic" aria-hidden="true" />
          <div className="diary-cover__back-emblem">
            <small>{title}</small>
          </div>
        </div>
      ),
    });

    return list;
  }, [pages, title, logo]);

  const totalSheets = sheets.length;

  const triggerFlip = (targetSheet, movingSheetIdx) => {
    if (flipTimerRef.current) {
      clearTimeout(flipTimerRef.current);
    }
    setFlippingIndex(movingSheetIdx);
    setCurrentSheet(targetSheet);
    flipTimerRef.current = setTimeout(() => {
      setFlippingIndex(null);
    }, 850);
  };

  const handleNext = () => {
    if (currentSheet < totalSheets) {
      triggerFlip(currentSheet + 1, currentSheet);
    }
  };

  const handlePrev = () => {
    if (currentSheet > 0) {
      triggerFlip(currentSheet - 1, currentSheet - 1);
    }
  };

  const handleReset = () => {
    if (currentSheet !== 0) {
      triggerFlip(0, currentSheet - 1);
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    };
  }, []);

  const bookPositionClass =
    currentSheet === 0
      ? "diary-book--closed-front"
      : currentSheet === totalSheets
        ? "diary-book--closed-back"
        : "diary-book--open";

  return (
    <section className="diary-stage" aria-label="Quyển nhật ký">
      <div className="diary-perspective">
        <div className={`diary-book ${bookPositionClass}`}>
          {currentSheet > 0 && currentSheet < totalSheets && (
            <div
              className="diary-center-spiral"
              style={{ zIndex: totalSheets + 20 }}
              aria-hidden="true"
            >
              {SPIRAL_RINGS.map((ring) => (
                <span key={ring} className="diary-center-spiral__ring" />
              ))}
            </div>
          )}

          {sheets.map((sheet, index) => {
            const isFlipped = index < currentSheet;
            let zIndex = isFlipped ? index + 1 : totalSheets - index;
            if (index === flippingIndex) {
              zIndex = totalSheets + 10;
            }
            // Chỉ render nội dung/ảnh cho các tờ đang xem và lân cận để trang đầu tải nhanh
            const shouldRenderContent =
              Math.abs(index - currentSheet) <= 2 ||
              index === 0 ||
              index === totalSheets - 1 ||
              index === flippingIndex;

            return (
              <div
                key={sheet.id}
                className={`diary-sheet ${
                  isFlipped ? "diary-sheet--flipped" : ""
                }`}
                style={{ zIndex }}
              >
                <div
                  className="diary-sheet__face diary-sheet__face--front"
                  onClick={handleNext}
                  role="button"
                  tabIndex={index === currentSheet ? 0 : -1}
                  aria-label="Lật sang trang sau"
                >
                  {shouldRenderContent ? (
                    sheet.front
                  ) : (
                    <div className="diary-page diary-page--right" />
                  )}
                </div>

                <div
                  className="diary-sheet__face diary-sheet__face--back"
                  onClick={handlePrev}
                  role="button"
                  tabIndex={index === currentSheet - 1 ? 0 : -1}
                  aria-label="Lật về trang trước"
                >
                  {shouldRenderContent ? (
                    sheet.back
                  ) : (
                    <div className="diary-page diary-page--left" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Thanh điều khiển bên dưới */}
      <nav className="diary-controls" aria-label="Điều hướng trang nhật ký">
        <button
          type="button"
          className="diary-btn"
          onClick={handlePrev}
          disabled={currentSheet === 0}
        >
          ← Trang trước
        </button>

        <button
          type="button"
          className="diary-btn"
          onClick={handleNext}
          disabled={currentSheet === totalSheets}
        >
          Trang sau →
        </button>

        {currentSheet > 0 && (
          <button
            type="button"
            className="diary-btn diary-btn--secondary"
            onClick={handleReset}
          >
            Đóng sổ
          </button>
        )}
      </nav>
    </section>
  );
}
