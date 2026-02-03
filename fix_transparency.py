from PIL import Image
import numpy as np

def screen_to_alpha(image_path, output_path):
    img = Image.open(image_path).convert("RGBA")
    data = np.array(img, dtype=np.float32)

    # Extract RGB channels
    rgb = data[:, :, :3]

    # Calculate Alpha based on maximum brightness of RGB (assuming additive glow on black)
    # This turns "black" into "transparent" and "bright" into "opaque"
    # alpha = max(r, g, b)
    alpha = np.max(rgb, axis=2)

    # Avoid division by zero
    mask = alpha > 0
    
    # Reconstruct RGB colors to be purely their hue, unmultiplied by the alpha
    # (e.g. if pixel was dark gray (50,50,50), new pixel is white (255,255,255) with alpha=50)
    # handling color preservation for gold parts
    
    # New RGB = Original RGB / (Alpha / 255.0)
    # This effectively "un-premultiplies" the alpha assuming black background
    normalized_alpha = alpha / 255.0
    
    new_rgb = np.zeros_like(rgb)
    new_rgb[mask] = rgb[mask] / normalized_alpha[mask, None]
    
    # Clip values to valid range
    new_rgb = np.clip(new_rgb, 0, 255)
    
    # Combine into new RGBA
    new_data = np.dstack((new_rgb, alpha))
    
    # Optional: Soft threshold to remove very dark noise (near black) entirely
    # Any alpha < 10 becomes 0
    alpha_mask = new_data[:, :, 3] < 15
    new_data[alpha_mask] = 0

    result = Image.fromarray(new_data.astype(np.uint8))
    result.save(output_path, "PNG")
    print(f"Processed {image_path} -> {output_path}")

try:
    screen_to_alpha("dervish_original.png", "dervish_pro_alpha.png")
except Exception as e:
    print(f"Error: {e}")
