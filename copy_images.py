import os
import shutil

brain_dir = "/Users/aadithyar/.gemini/antigravity-ide/brain/9b54622b-f653-40d5-a59e-2d08d6addf8f"
public_dir = "/Users/aadithyar/Desktop/portfolio/public"

src_files = [
    (os.path.join(brain_dir, "aadithya_cutout_avatar_1786190778847.png"), os.path.join(public_dir, "second-avatar.png")),
    (os.path.join(brain_dir, "aadithya_avatar_yellow_1786189808548.png"), os.path.join(public_dir, "my-avatar.png")),
    (os.path.join(brain_dir, "media__1786191066371.jpg"), os.path.join(public_dir, "my-portrait.png")),
    (os.path.join(brain_dir, "volunteer_system_preview_1786188829406.png"), os.path.join(public_dir, "images", "volunteer_system.png")),
    (os.path.join(brain_dir, "student_system_preview_1786188852182.png"), os.path.join(public_dir, "images", "student_system.png")),
    (os.path.join(brain_dir, "corporate_booking_preview_1786188872763.png"), os.path.join(public_dir, "images", "corporate_booking.png")),
    (os.path.join(brain_dir, "api_hub_preview_1786188896298.png"), os.path.join(public_dir, "images", "api_hub.png")),
]

os.makedirs(os.path.join(public_dir, "images"), exist_ok=True)

for src, dst in src_files:
    if os.path.exists(src):
        shutil.copy(src, dst)
        print(f"Copied {src} -> {dst}")
    else:
        print(f"Source not found: {src}")
