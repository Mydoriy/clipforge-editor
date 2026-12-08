# TIÊU CHUẨN HIỆU ỨNG VIDEO SẮC SẢO & ĐIỆN ẢNH (ELITE VIDEO PRODUCTION GUIDE)
*Bộ nguyên tắc bất biến dành cho Hàng ngũ 6 (Media Studio) - Tự động thích ứng & tối ưu hóa liên tục.*

---

## 1. NGUYÊN LÝ VẬT LÝ & ĐƯỜNG CONG DIỄN HOẠT (SPRING PHYSICS & CINEMATIC EASING)
- **Cấm tuyệt đối chuyển động tuyến tính (No Linear Timing):** Tuyệt đối không dùng `linear` cho chuyển động thị giác.
- **Remotion Spring Physics:** Mọi thẻ bài, tem nhãn, chữ phóng to/thu nhỏ bắt buộc dùng hàm lò xo:
  ```ts
  const scale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 }
  });
  ```
- **CSS Cubic Bezier:** Khi dùng CSS transitions, bắt buộc dùng đường cong `cubic-bezier(0.16, 1, 0.3, 1)` (out-expo) để tạo cảm giác giật tốc dứt khoát rồi hãm phanh mượt mà.

---

## 2. ÁNH SÁNG, ĐỘ SÂU & ĐỔ BÓNG ĐA TẦNG (MICRO-LAYERING SHADOWS)
- **Loại bỏ bóng thô đen kịt:** Không dùng `box-shadow: 0 0 10px #000`.
- **Đổ bóng đa lớp tự nhiên (Natural Ambient Occlusion):**
  ```css
  box-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.08),
    0 8px 16px rgba(0, 0, 0, 0.12),
    0 20px 40px rgba(0, 0, 0, 0.25);
  ```
- **Phối màu kính mờ (Frosted Glassmorphism):**
  - Viền mỏng 1px với gradient trắng trong suốt: `border: 1px solid rgba(255, 255, 255, 0.25)`.
  - Độ mờ hậu cảnh: `backdrop-filter: blur(20px) saturate(180%)`.

---

## 3. KHỚP NHỊP ÂM THANH MỨC TỪ (WORD-LEVEL AUDIO SYNC)
- Bắt buộc đồng bộ thời gian từ mô hình Whisper / Speech-to-Text:
  - Khi người nói phát âm từ khóa $\to$ Thẻ bài nảy lên đúng mili-giây đó.
  - Phụ đề (Kinetic Subtitles): Xuất hiện theo cụm 3-5 từ hoặc karaoke highlight đổi màu đúng frame âm thanh.

---

## 4. CHỐNG CẢM GIÁC "RẺ TIỀN" (ANTI-PLASTIC FILTER)
- **Film Grain & Texture hữu cơ:** Bề mặt màn hình luôn giữ 2-3% noise hạt phim (SVG fractalNoise) để hình ảnh ấm áp, có chiều sâu cơ học, triệt tiêu hoàn toàn cảm giác "hoạt họa phẳng rẻ tiền".
- **Typography tương phản cao:** Phối hợp 1 font hiển thị tiêu đề cực mạnh (Bebas Neue / Montserrat 900) với 1 font nội dung sắc nét (Inter / Plus Jakarta Sans).
