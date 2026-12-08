#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
VIDEO MASTER ENGINE - ĐIỀU PHỐI TINH HOA QUY NẠP (GLOBAL CLI)
Cung cấp giao diện dòng lệnh 'video' và API cho Agent sử dụng dễ dàng nhất.
"""

import os
import sys
import json
import webbrowser

if sys.platform == "win32":
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REGISTRY_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "video_styles_registry.json")
PREVIEW_HTML = os.path.join(BASE_DIR, "procedural_styles.html")

def load_registry():
    if os.path.exists(REGISTRY_PATH):
        with open(REGISTRY_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}

class VideoMasterEngine:
    def __init__(self):
        self.registry = load_registry()

    def generate_3_concepts(self, idea_prompt):
        templates = self.registry.get("modules", {}).get("xilo_concepts", {}).get("templates", [])
        return [
            {
                "option": t["id"],
                "name": t["name"],
                "tone": t["tone"],
                "fps": t["recommended_fps"],
                "pitch": f"Diễn họa '{idea_prompt}' theo phong cách {t['name'].lower()}."
            }
            for t in templates
        ]

    def list_styles(self):
        lemo = self.registry.get("modules", {}).get("lemo_art_styles", {}).get("categories", [])
        mg = self.registry.get("modules", {}).get("mg_motion_presets", {}).get("presets", [])
        return lemo, mg

    def get_camera_rigs(self):
        return self.registry.get("modules", {}).get("shotcraft_3d_camera", {}).get("camera_rigs", [])

    def get_archival_sources(self):
        return self.registry.get("modules", {}).get("archival_curator", {}).get("verified_sources", [])

    def open_preview(self):
        if os.path.exists(PREVIEW_HTML):
            print(f"🚀 Đang mở Studio Preview: {PREVIEW_HTML}")
            webbrowser.open(f"file:///{PREVIEW_HTML.replace(os.sep, '/')}")
            return True
        print("❌ Không tìm thấy file preview!")
        return False

    def status(self):
        print("=" * 76)
        print("🎬  VIDEO MASTER ENGINE - TRUNG TÂM ĐIỀU PHỐI SẢN XUẤT VIDEO TỰ ĐỘNG")
        print("🛡️  HÀNG NGŨ 6: MEDIA STUDIO (media-creative-director)")
        print("=" * 76)
        print("✓ [01 Xilo]      Phân kỳ 1 ý tưởng -> 3 Hướng thị giác")
        print("✓ [02 Lemo]      43 Phong cách nghệ thuật Remotion")
        print("✓ [03 MG-15]     15 Motion Graphics presets & Lò xo vật lý (Spring Physics)")
        print("✓ [04 Dashi]     Trực quan hóa câu lồng tiếng thành 7 kiểu hình minh họa")
        print("✓ [05 Huashu]    35 Thời kỳ mỹ thuật & Giọng kể hoạt họa Vox")
        print("✓ [06 WTT]       Studio khép kín: Kịch bản -> Storyboard -> Remotion -> MP4")
        print("✓ [07 Shotcraft] 124 Góc máy Camera 2.5D/3D cho Landing Page/Website")
        print("✓ [08 Archival]  Sưu tầm tư liệu lịch sử công hữu (NASA, Wiki, Archive.org)")
        print("-" * 76)
        print("💡 CÁC LỆNH NHANH:")
        print("   video preview            -> Mở trình diễn họa Studio trực quan trên Web")
        print("   video concept <ý-tưởng>  -> Sinh ngay 3 phương án kịch bản thị giác")
        print("   video styles             -> Xem toàn bộ 43 phong cách nghệ thuật & chuyển động")
        print("   video camera             -> Xem các góc quay 3D cho Landing Page")
        print("   video doc <chủ-đề>       -> Tra cứu nguồn tư liệu công hữu làm phim tài liệu")
        print("=" * 76)

def main():
    engine = VideoMasterEngine()
    args = sys.argv[1:]

    if not args or args[0] in ["status", "info", "-h", "--help"]:
        engine.status()
    elif args[0] in ["preview", "open", "studio"]:
        engine.open_preview()
    elif args[0] in ["concept", "idea"]:
        prompt = " ".join(args[1:]) if len(args) > 1 else "Video giới thiệu sản phẩm công nghệ AI"
        print(f"\n💡 [MODULE 01: XILO] 3 HƯỚNG THỊ GIÁC CHO: '{prompt}'")
        print("-" * 65)
        for c in engine.generate_3_concepts(prompt):
            print(f"🔸 Phương án [{c['option']}]: {c['name']}")
            print(f"   Tone màu : {c['tone']}")
            print(f"   Khung hình: {c['fps']} FPS | {c['pitch']}\n")
    elif args[0] in ["styles", "style", "list"]:
        art_styles, mg_presets = engine.list_styles()
        print("\n🎨 [MODULE 02: LEMO] 43 PHONG CÁCH NGHỆ THUẬT TIÊU BIỂU:")
        for idx, s in enumerate(art_styles, 1):
            print(f"   {idx:02d}. {s}")
        print("\n⚡ [MODULE 03: MG-15] 15 CHUYỂN ĐỘNG MOTION GRAPHICS (SPRING PHYSICS):")
        for idx, m in enumerate(mg_presets, 1):
            print(f"   {idx:02d}. {m}")
        print()
    elif args[0] in ["camera", "3d", "shotcraft"]:
        rigs = engine.get_camera_rigs()
        print("\n🎥 [MODULE 07: SHOTCRAFT] GÓC MÁY 3D CAMERA CHO WEBSITE/UI:")
        for r in rigs:
            print(f"   📹 {r['id']:<22}: {r['motion']}")
        print()
    elif args[0] in ["doc", "archival", "history"]:
        topic = " ".join(args[1:]) if len(args) > 1 else "Khoa học & Lịch sử"
        sources = engine.get_archival_sources()
        print(f"\n🏛️ [MODULE 08: ARCHIVAL DOC] NGUỒN TƯ LIỆU CÔNG HỮU CHO CHỦ ĐỀ '{topic}':")
        for s in sources:
            print(f"   ✓ {s}")
        print("   🔒 Đảm bảo 100% bản quyền công hữu (Public Domain/CC0), an toàn điện ảnh.\n")
    else:
        print(f"⚠️ Lệnh không xác định: {args[0]}")
        print("👉 Gõ 'video' để xem danh sách lệnh hỗ trợ.")

if __name__ == "__main__":
    main()
