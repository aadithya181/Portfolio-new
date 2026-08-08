import os
import shutil

src_files = [
    ("/Users/aadithyar/.gemini/antigravity-ide/brain/9b54622b-f653-40d5-a59e-2d08d6addf8f/volunteer_system_preview_1786188829406.png", "/Users/aadithyar/Desktop/portfolio/public/images/volunteer_system.png"),
    ("/Users/aadithyar/.gemini/antigravity-ide/brain/9b54622b-f653-40d5-a59e-2d08d6addf8f/student_system_preview_1786188852182.png", "/Users/aadithyar/Desktop/portfolio/public/images/student_system.png"),
    ("/Users/aadithyar/.gemini/antigravity-ide/brain/9b54622b-f653-40d5-a59e-2d08d6addf8f/corporate_booking_preview_1786188872763.png", "/Users/aadithyar/Desktop/portfolio/public/images/corporate_booking.png"),
    ("/Users/aadithyar/.gemini/antigravity-ide/brain/9b54622b-f653-40d5-a59e-2d08d6addf8f/api_hub_preview_1786188896298.png", "/Users/aadithyar/Desktop/portfolio/public/images/api_hub.png"),
]

os.makedirs("/Users/aadithyar/Desktop/portfolio/public/images", exist_ok=True)

for src, dst in src_files:
    if os.path.exists(src):
        shutil.copy(src, dst)
        print(f"Copied {src} -> {dst}")
    else:
        print(f"Source not found: {src}")
