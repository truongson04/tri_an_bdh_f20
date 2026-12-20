import { useState, useRef, useEffect } from "react";
import "./LazyDiaryImage.css";

/**
 * Thẻ ảnh dùng chung cho DiaryPage và DiaryGalleryPage.
 * Hiển thị dòng chữ "Chờ chút cho ảnh load nhé 😊" trên khung ảnh khi chưa tải xong,
 * và tự ẩn ngay cả khi ảnh đã có sẵn trong cache trình duyệt.
 */
export default function LazyDiaryImage({
  src,
  alt,
  className = "",
  loading = "lazy",
  decoding = "async",
  placeholderText = "Chờ chút cho ảnh load nhé 😊",
}) {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [errorSrc, setErrorSrc] = useState(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoadedSrc(src);
    }
  }, [src]);

  const isLoaded = loadedSrc === src;
  const hasError = errorSrc === src;

  return (
    <div className="lazy-diary-img">
      {!isLoaded && !hasError && (
        <div className="lazy-diary-img__loading" role="status">
          <span>{placeholderText}</span>
        </div>
      )}

      {hasError && (
        <div className="lazy-diary-img__loading lazy-diary-img__loading--error">
          <span>Không tải được ảnh</span>
        </div>
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`${className} lazy-diary-img__el ${
          isLoaded ? "lazy-diary-img__el--loaded" : ""
        }`}
        loading={loading}
        decoding={decoding}
        onLoad={() => setLoadedSrc(src)}
        onError={() => setErrorSrc(src)}
      />
    </div>
  );
}
