import { useState } from "react";
import defaultBg from "../assets/hop_doi.png";

/**
 * Component lớn bao bọc bên ngoài quyển nhật ký:
 * - Hiển thị ảnh nền (mặc định là hop_doi.png hoặc truyền qua prop backgroundImage)
 * - Ban đầu quyển nhật ký nằm bẹp xuống mặt bàn, khi click vào sẽ nâng lên để đọc.
 */
export default function DiaryScene({
  backgroundImage,
  notice = "Đã đến giờ họp Đội. Sau đây xin nhờ các Ban triển khai công việc tới bạn !",
  children,
}) {
  const [isRaised, setIsRaised] = useState(false);
  const bgSrc = backgroundImage || defaultBg;

  return (
    <main
      className={`diary-scene ${
        isRaised ? "diary-scene--raised" : "diary-scene--flat"
      }`}
    >
      <img
        src={bgSrc}
        alt=""
        aria-hidden="true"
        className="diary-scene__bg-img"
      />
      <div className="diary-scene__backdrop" aria-hidden="true" />

      {!isRaised && notice && (
        <div className="diary-scene__notice" role="status">
          {notice}
        </div>
      )}

      <div
        className="diary-scene__book-slot"
        onClick={() => {
          if (!isRaised) setIsRaised(true);
        }}
        role={!isRaised ? "button" : undefined}
        tabIndex={!isRaised ? 0 : undefined}
        aria-label={!isRaised ? "Nhấn để nhấc quyển nhật ký lên" : undefined}
        onKeyDown={(e) => {
          if (!isRaised && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            setIsRaised(true);
          }
        }}
      >
        {children}
      </div>

      {!isRaised ? (
        <p className="diary-scene__prompt">Nhấn vào quyển sổ để mở xem</p>
      ) : (
        <button
          type="button"
          className="diary-scene__put-down-btn"
          onClick={() => setIsRaised(false)}
        >
          Đặt sổ xuống
        </button>
      )}
    </main>
  );
}
