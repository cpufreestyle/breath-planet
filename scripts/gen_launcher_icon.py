import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageCms, ImageDraw


SIZE = 1024
SCALE = 4
REPO = Path(__file__).resolve().parents[1]
ART = REPO / "design/assets/app-icon"


def mask(draw_shape):
    coverage = Image.new("L", (SIZE * SCALE,) * 2)
    draw_shape(ImageDraw.Draw(coverage))
    return coverage.resize((SIZE, SIZE), Image.Resampling.BOX)


def polygon(points, radius):
    vertices = [(x * SCALE, y * SCALE) for x, y in points]
    width = radius * SCALE * 2

    def draw_shape(draw):
        draw.polygon(vertices, fill=255)
        draw.line(vertices + vertices[:1], fill=255, width=width, joint="curve")
        for x, y in vertices:
            draw.ellipse((x - width / 2, y - width / 2, x + width / 2, y + width / 2), fill=255)

    return mask(draw_shape)


def ring(radius, width):
    center_x, center_y = 512, 468

    def draw_shape(draw):
        bounds = tuple(point * SCALE for point in (
            center_x - radius, center_y - radius, center_x + radius, center_y + radius,
        ))
        draw.ellipse(bounds, outline=255, width=width * SCALE)

    return mask(draw_shape)


def shaded(coverage, top, bottom, axis):
    start, end = map(lambda color: np.asarray(color, dtype=np.float32), (top, bottom))
    values = start + (end - start) * np.clip(axis[..., None], 0.0, 1.0)
    rgb = Image.fromarray(np.broadcast_to(values, (SIZE, SIZE, 3)).round().astype(np.uint8))
    rgb.putalpha(coverage)
    return rgb


def main():
    parser = argparse.ArgumentParser(description="Build the layered 清空 launcher artwork")
    parser.add_argument("--p3-profile", type=Path, default=Path("/System/Library/ColorSync/Profiles/Display P3.icc"))
    args = parser.parse_args()
    profile = ImageCms.getOpenProfile(args.p3_profile)
    profile_bytes = profile.tobytes()
    if ImageCms.getProfileName(profile).strip() != "Display P3":
        parser.error("Supply the Display P3 ICC profile")
    rows, columns = np.ogrid[:SIZE, :SIZE]
    radius = np.hypot(columns + 0.5 - SIZE / 2, rows + 0.5 - SIZE / 2)
    circle = np.array(mask(lambda draw: draw.ellipse((0, 0, SIZE * SCALE - 1, SIZE * SCALE - 1), fill=255)))
    circle[radius <= 511] = 255
    circle[radius >= 513] = 0
    field = shaded(Image.fromarray(circle), (27, 29, 34), (36, 39, 48), (rows - 100) / 820)
    subject = Image.new("RGBA", field.size)
    ring_axis = (0.21 * (columns - 205) + rows - 160) / 610
    subject.alpha_composite(shaded(ring(321, 12), (153, 104, 54), (244, 184, 100), ring_axis))
    subject.alpha_composite(shaded(ring(275, 26), (255, 233, 183), (183, 115, 51), ring_axis))
    subject.alpha_composite(shaded(ring(273, 4), (255, 246, 214), (252, 184, 92), ring_axis))
    pieces = [
        ([(277, 545), (512, 445), (747, 545), (512, 661)], 9, (154, 94, 41), (61, 37, 30), 441, 655),
        ([(277, 545), (512, 636), (512, 810), (277, 705)], 9, (244, 166, 84), (156, 84, 42), 544, 815),
        ([(512, 636), (747, 545), (747, 705), (512, 810)], 9, (204, 130, 60), (112, 58, 37), 544, 815),
        ([(277, 541), (210, 479), (440, 389), (512, 448)], 8, (255, 234, 178), (211, 138, 67), 389, 555),
        ([(512, 448), (584, 389), (814, 479), (747, 541)], 8, (255, 219, 146), (186, 108, 52), 389, 555),
        ([(277, 548), (512, 642), (439, 699), (211, 604)], 8, (255, 227, 167), (221, 147, 75), 541, 706),
        ([(512, 642), (747, 548), (813, 604), (585, 699)], 8, (255, 218, 147), (194, 119, 57), 541, 706),
        ([(512, 283), (574, 368), (512, 466), (450, 368)], 7, (255, 239, 177), (228, 155, 65), 280, 471),
        ([(512, 283), (574, 368), (512, 466), (522, 369)], 3, (255, 209, 121), (186, 92, 41), 280, 471),
    ]
    for points, rounding, top, bottom, start, end in pieces:
        subject.alpha_composite(shaded(polygon(points, rounding), top, bottom, (rows - start) / (end - start)))

    preview = Image.alpha_composite(field, subject)
    ART.mkdir(parents=True, exist_ok=True)
    for image, name in [(field, "icon_bg"), (subject, "icon_fg2"), (preview, "icon_preview")]:
        image.save(ART / f"{name}.png", icc_profile=profile_bytes, optimize=True)

    srgb_profile = ImageCms.createProfile("sRGB")
    godot_icon = ImageCms.profileToProfile(preview, profile, srgb_profile, outputMode="RGBA")
    godot_icon.save(REPO / "openxr/icon.png", optimize=True)


if __name__ == "__main__":
    main()
