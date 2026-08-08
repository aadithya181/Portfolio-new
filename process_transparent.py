from PIL import Image

input_path = "/Users/aadithyar/.gemini/antigravity-ide/brain/9b54622b-f653-40d5-a59e-2d08d6addf8f/aadithya_cutout_avatar_1786190778847.png"
output_path = "/Users/aadithyar/Desktop/portfolio/public/avatar_transparent.png"

img = Image.open(input_path).convert("RGBA")
datas = img.getdata()

newData = []
for item in datas:
    # Check if pixel is close to solid black
    if item[0] < 22 and item[1] < 22 and item[2] < 22:
        # Make transparent
        newData.append((255, 255, 255, 0))
    else:
        newData.append(item)

img.putdata(newData)
img.save(output_path, "PNG")
print("Saved transparent PNG to", output_path)
