import base64

avatar_path = "/Users/aadithyar/.gemini/antigravity-ide/brain/9b54622b-f653-40d5-a59e-2d08d6addf8f/aadithya_avatar_yellow_1786189808548.png"
portrait_path = "/Users/aadithyar/.gemini/antigravity-ide/brain/9b54622b-f653-40d5-a59e-2d08d6addf8f/aadithya_portrait_photo_1786189834754.png"

with open(avatar_path, "rb") as f:
    avatar_b64 = base64.b64encode(f.read()).decode("utf-8")

with open(portrait_path, "rb") as f:
    portrait_b64 = base64.b64encode(f.read()).decode("utf-8")

content = f'''export const USER_AVATAR_IMAGE = "data:image/png;base64,{avatar_b64}";
export const USER_PORTRAIT_IMAGE = "data:image/png;base64,{portrait_b64}";
'''

with open("/Users/aadithyar/Desktop/portfolio/src/data/userImages.ts", "w") as f:
    f.write(content)

print("Generated src/data/userImages.ts successfully!")
