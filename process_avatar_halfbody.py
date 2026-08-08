from PIL import Image
import os

input_path = "/Users/aadithyar/.gemini/antigravity-ide/brain/9b54622b-f653-40d5-a59e-2d08d6addf8f/aadithya_cutout_avatar_1786190778847.png"
output_path = "/Users/aadithyar/Desktop/portfolio/public/avatar_halfbody_transparent.png"

img = Image.open(input_path).convert("RGBA")
width, height = img.size

# 1. Turn black pixels transparent
datas = img.getdata()
newData = []
for item in datas:
    # If pixel is dark/black (R < 25 and G < 25 and B < 25)
    if item[0] < 25 and item[1] < 25 and item[2] < 25:
        newData.append((0, 0, 0, 0))  # Fully transparent
    else:
        newData.append(item)

img.putdata(newData)

# 2. Crop to half body (Upper 56% of the character)
crop_box = (0, 0, width, int(height * 0.56))
half_img = img.crop(crop_box)

half_img.save(output_path, "PNG")
print("Successfully generated transparent half-body avatar at:", output_path)
