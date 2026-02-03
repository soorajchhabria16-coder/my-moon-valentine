from PIL import Image

def remove_black_background(input_path, output_path):
    img = Image.open(input_path)
    img = img.convert("RGBA")
    datas = img.getdata()

    new_data = []
    for item in datas:
        # Check if the pixel is close to black
        # Adjust threshold as needed
        if item[0] < 50 and item[1] < 50 and item[2] < 50:
            # Make it transparent
            new_data.append((255, 255, 255, 0))
        else:
            # Keep the pixel, maybe adding some translucency to edges could be handled here
            # but simple thresholding is a good start for high contrast
            new_data.append(item)

    img.putdata(new_data)
    img.save(output_path, "PNG")
    print(f"Saved to {output_path}")

try:
    remove_black_background("dervish.png", "dervish_clean.png")
except Exception as e:
    print(f"Error: {e}")
