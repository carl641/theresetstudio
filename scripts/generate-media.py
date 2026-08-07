#!/usr/bin/env python3
"""
Generates the abstract light-field imagery used across the site.

These are ART DIRECTION PLACEHOLDERS. They are deliberately abstract rather
than pretending to be photographs of a studio that has not been shot yet, and
they carry the brand's own logic: each field maps to the temperature and mood
of the service it sits beside. Replace them with real photography as it
becomes available by dropping files into public/media/ under the same names,
or by pointing a service's `media` at a CDN URL (see src/data/services.ts,
where the equipment shots already do this).

Run:  python3 scripts/generate-media.py
Needs: pillow, numpy
"""

from __future__ import annotations

import os
import numpy as np
from PIL import Image, ImageFilter

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "media")
os.makedirs(OUT, exist_ok=True)


def hex_rgb(h: str) -> tuple[float, float, float]:
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4))


def fbm(h: int, w: int, seed: int, octaves: int = 6, base: int = 3) -> np.ndarray:
    """Fractal value noise built by upsampling random grids with bicubic."""
    rng = np.random.default_rng(seed)
    out = np.zeros((h, w), dtype=np.float32)
    amp, total, freq = 1.0, 0.0, base
    aspect = w / h
    for _ in range(octaves):
        gh = max(2, int(round(freq)))
        gw = max(2, int(round(freq * aspect)))
        grid = (rng.random((gh, gw)) * 255).astype(np.uint8)
        up = Image.fromarray(grid).resize((w, h), Image.BICUBIC)
        out += amp * (np.asarray(up, dtype=np.float32) / 255.0)
        total += amp
        amp *= 0.52
        freq *= 2.0
    return out / total


def ramp(field: np.ndarray, stops: list[tuple[float, str]]) -> np.ndarray:
    """Map a 0..1 scalar field through a multi-stop colour ramp."""
    pos = np.array([s[0] for s in stops], dtype=np.float32)
    cols = np.array([hex_rgb(s[1]) for s in stops], dtype=np.float32)
    f = np.clip(field, 0.0, 1.0)
    out = np.empty(f.shape + (3,), dtype=np.float32)
    for c in range(3):
        out[..., c] = np.interp(f, pos, cols[:, c])
    return out


def make_field(
    name: str,
    w: int,
    h: int,
    stops: list[tuple[float, str]],
    seed: int,
    *,
    axis: str = "v",
    light: tuple[float, float] = (0.28, 0.22),
    light_strength: float = 0.42,
    light_radius: float = 0.72,
    warp: float = 0.34,
    grain: float = 0.016,
    vignette: float = 0.26,
    contrast: float = 1.0,
    quality: int = 86,
) -> None:
    ys, xs = np.mgrid[0:h, 0:w].astype(np.float32)
    u, v = xs / (w - 1), ys / (h - 1)

    # Base ramp direction. The field reads as light falling through a room.
    if axis == "v":
        base = 1.0 - v
    elif axis == "h":
        base = u
    else:  # diagonal
        base = np.clip((u * 0.55 + (1.0 - v) * 0.75), 0, 1)

    # Two noise layers: one warps the ramp, one adds slow tonal drift so the
    # gradient never reads as a flat CSS blend.
    structure = fbm(h, w, seed, octaves=6, base=3)
    drift = fbm(h, w, seed + 977, octaves=4, base=2)

    field = base + warp * (structure - 0.5) + 0.14 * (drift - 0.5)

    # Soft key light. This is what gives the fields depth rather than banding.
    lx, ly = light
    d = np.sqrt(((u - lx) * (w / h)) ** 2 + (v - ly) ** 2)
    key = np.exp(-(d**2) / (2 * light_radius**2))
    field = field + light_strength * key

    field = (field - 0.5) * contrast + 0.5

    rgb = ramp(field, stops)

    # Vignette, tinted by the darkest stop rather than pure black.
    r = np.sqrt((u - 0.5) ** 2 + (v - 0.5) ** 2) / 0.707
    vig = 1.0 - vignette * np.clip(r, 0, 1) ** 2.1
    rgb *= vig[..., None]

    img = Image.fromarray(np.clip(rgb * 255, 0, 255).astype(np.uint8), "RGB")
    img = img.filter(ImageFilter.GaussianBlur(radius=max(w, h) / 900))

    # Fine grain last, so the blur does not eat it.
    arr = np.asarray(img, dtype=np.float32)
    rng = np.random.default_rng(seed + 5)
    arr += rng.normal(0, grain * 255, arr.shape)
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")

    path = os.path.join(OUT, f"{name}.webp")
    img.save(path, "WEBP", quality=quality, method=6)
    print(f"  {name}.webp  {w}x{h}  {os.path.getsize(path) // 1024}kb")


# --------------------------------------------------------------------------
# Palettes. Each field is tuned to the temperature of the service it serves,
# and every ramp is built from the logo's own colour world: an olive/sage axis
# around hue 60-64 and a clay axis around hue 29, with the cream #EAE4D8 as
# the common highlight. Nothing here should be more saturated than the logo.
#
# The one deliberate exception is COLD, which stays cool because the plunge is
# the cold half of the brand's own hot/cold mechanic. It is held to a low
# chroma so it still reads as part of the set.
# --------------------------------------------------------------------------

THERMAL = [(0.0, "#15160F"), (0.32, "#2E3025"), (0.58, "#5C5B48"), (0.79, "#A98363"), (1.0, "#E4C7A8")]
HEAT = [(0.0, "#150E07"), (0.30, "#3E2A18"), (0.60, "#7E5533"), (0.84, "#BE8E5F"), (1.0, "#EBD1B2")]
COLD = [(0.0, "#0B1013"), (0.31, "#1F2B30"), (0.61, "#465A5E"), (0.84, "#8A9C9B"), (1.0, "#DCE3DE")]
CRIMSON = [(0.0, "#140A0A"), (0.33, "#3B1E1B"), (0.62, "#7A4438"), (0.85, "#B77A63"), (1.0, "#E8C3AB")]
SAGE = [(0.0, "#12140D"), (0.33, "#2A2D21"), (0.61, "#585B48"), (0.83, "#9C9D8B"), (1.0, "#DDDCCB")]
SPRUCE = [(0.0, "#0A0C07"), (0.34, "#1E2117"), (0.63, "#3D4231"), (0.85, "#6D7059"), (1.0, "#B0B199")]
SLATE = [(0.0, "#0D0F10"), (0.33, "#242729"), (0.61, "#4B4F50"), (0.84, "#8B8E8A"), (1.0, "#D6D6CF")]
AMBER = [(0.0, "#120D05"), (0.32, "#352611"), (0.61, "#6E5324"), (0.84, "#B2904E"), (1.0, "#E9D3A6")]
STEAM = [(0.0, "#C9C3B2"), (0.28, "#DAD4C4"), (0.58, "#E7E1D4"), (0.83, "#F1ECE1"), (1.0, "#FAF8F3")]
PAPER = [(0.0, "#D6CFBE"), (0.34, "#E4DDCD"), (0.66, "#EFE9DC"), (1.0, "#FAF8F3")]

# Clinical-side fields. One tonal family so the chiropractic category reads as a
# set, with enough separation that no two service cards share an image.
FERN = [(0.0, "#0A0E08"), (0.34, "#1F281A"), (0.62, "#405034"), (0.85, "#758562"), (1.0, "#BAC4A6")]
MOSS = [(0.0, "#0C0E06"), (0.33, "#252815"), (0.62, "#4E5130"), (0.84, "#8A8A5F"), (1.0, "#CECBAB")]
BASALT = [(0.0, "#0A0B0A"), (0.34, "#20221F"), (0.62, "#454744"), (0.85, "#82847D"), (1.0, "#CBCCC3")]
PINE = [(0.0, "#07090A"), (0.36, "#181D1E"), (0.66, "#333B3A"), (0.87, "#5F6866"), (1.0, "#A0A9A3")]
STONE = [(0.0, "#0E0E0B"), (0.33, "#262620"), (0.62, "#4E4E44"), (0.84, "#8A8A7D"), (1.0, "#D0CFC3")]
THICKET = [(0.0, "#0A0C08"), (0.34, "#22261B"), (0.62, "#474D37"), (0.85, "#7E8465"), (1.0, "#C3C6AB")]

if __name__ == "__main__":
    print("Generating brand fields into public/media/")

    # Hero. Vertical, cold at the base rising into ember: the contrast loop.
    make_field("field-thermal", 1400, 1900, THERMAL, 11,
               axis="v", light=(0.30, 0.16), light_strength=0.50, light_radius=0.62,
               warp=0.30, vignette=0.30)

    # Service fields, landscape.
    make_field("field-heat", 1400, 1000, HEAT, 23, axis="d", light=(0.72, 0.24), light_strength=0.46)
    make_field("field-cold", 1400, 1000, COLD, 37, axis="d", light=(0.24, 0.30), light_strength=0.44)
    make_field("field-crimson", 1400, 1000, CRIMSON, 53, axis="d", light=(0.62, 0.34), light_strength=0.40)
    make_field("field-sage", 1400, 1000, SAGE, 71, axis="d", light=(0.30, 0.26), light_strength=0.38)
    make_field("field-spruce", 1400, 1000, SPRUCE, 89, axis="d", light=(0.68, 0.28), light_strength=0.42)
    make_field("field-slate", 1400, 1000, SLATE, 101, axis="d", light=(0.34, 0.22), light_strength=0.40)
    make_field("field-amber", 1400, 1000, AMBER, 127, axis="d", light=(0.70, 0.30), light_strength=0.42)

    make_field("field-fern", 1400, 1000, FERN, 211, axis="d", light=(0.26, 0.30), light_strength=0.40)
    make_field("field-moss", 1400, 1000, MOSS, 233, axis="d", light=(0.74, 0.26), light_strength=0.38)
    make_field("field-basalt", 1400, 1000, BASALT, 251, axis="d", light=(0.36, 0.20), light_strength=0.42)
    make_field("field-pine", 1400, 1000, PINE, 277, axis="d", light=(0.66, 0.34), light_strength=0.44)
    make_field("field-stone", 1400, 1000, STONE, 293, axis="d", light=(0.30, 0.24), light_strength=0.40)
    make_field("field-thicket", 1400, 1000, THICKET, 311, axis="d", light=(0.70, 0.22), light_strength=0.42)

    # Wide light band used as a section break.
    make_field("field-steam", 2400, 1100, STEAM, 149,
               axis="v", light=(0.42, 0.30), light_strength=0.34, light_radius=0.88,
               warp=0.42, vignette=0.14, grain=0.012)

    # Soft light panel behind editorial content.
    make_field("field-paper", 1600, 1000, PAPER, 163,
               axis="d", light=(0.28, 0.24), light_strength=0.30, light_radius=0.85,
               warp=0.38, vignette=0.12, grain=0.012)

    # Vertical field for the About story column.
    make_field("field-hollow", 1000, 1300, THICKET, 331,
               axis="v", light=(0.34, 0.22), light_strength=0.46, light_radius=0.68,
               warp=0.32, vignette=0.28)

    # Portrait slot. Replace with the real photograph of Dr. Ellis.
    make_field("portrait-placeholder", 1000, 1300, SPRUCE, 181,
               axis="v", light=(0.46, 0.30), light_strength=0.52, light_radius=0.66,
               warp=0.26, vignette=0.32)

    # Open Graph card.
    make_field("og-default", 1200, 630, THERMAL, 11,
               axis="d", light=(0.28, 0.26), light_strength=0.48, light_radius=0.70,
               warp=0.28, vignette=0.24)

    print("Done.")
