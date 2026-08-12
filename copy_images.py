import os
import shutil

brain_dir = "/Users/aadithyar/.gemini/antigravity-ide/brain/0c124955-0c89-4a08-a298-4ab1be5a7d28"
public_dir = "/Users/aadithyar/Desktop/portfolio/public"

new_avatar = os.path.join(brain_dir, "aadithya_3d_avatar_1786536991297.png")

dst_second = os.path.join(public_dir, "second-avatar.png")
dst_avatar = os.path.join(public_dir, "avatar.png")

if os.path.exists(new_avatar):
    shutil.copy(new_avatar, dst_second)
    shutil.copy(new_avatar, dst_avatar)
    print("Copied successfully!")
else:
    print("Source not found:", new_avatar)
