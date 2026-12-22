# S05 detail — stages, real places, models and media

Full stage/map/asset method for `styles/S05-3d-reconstruction.md`. Open when fetching a real place, building terrain/buildings, downloading a model, or placing archive media.

## Stages

- **The room (bright):** one floor plane, the backdrop the same #dadad6, no horizon line; the key shadow lands on the floor. Interiors are cutaways (two or three walls, camera outside) and switch the room floor off: one floor surface only.
- **The room (investigation):** near-black void with a lit set: a practical (lamp, monitor, window) in frame and a pool of light behind the subject. Sets: bedroom with screens, office, lobby, night street, a void with a desk, a pinned board with red string, a red network grid, an evidence desk.
- **Map table (both looks):** a real region 2 to 18 km across draped on real relief (1.6x), buildings standing (2x), markers resting on the ground; a map shot frames the place (radius 1 to 5 km), not the whole region.
- **Close sets:** real-size props (desk 140x75x70 cm, chair seat 46 cm, door 104x217 cm, A4 21x30 cm, phone 7x15 cm), resting 0.8 mm proud of what holds them, 1 cm inside its edge, facing what they serve, parts overlapping 2 mm (no loose bits).
- **Downloaded objects** (vehicles, aircraft, spacecraft, animals): CC0, public domain or CC-BY from sources needing no account (NASA 3D Resources, Smithsonian CC0, Poly Pizza, Quaternius, Kenney, Khronos glTF samples). Check the licence on the model's own page (no NC / ND / editorial), under 40 MB, credit in `assets/CREDITS.json`. Restyle its light and dark parts as two or three clay tones, real size, upright, contacts by raycast, never bounding boxes. Each asset is viewed alone, front and side, before use.
- **Real media:** photos from Wikimedia Commons (public domain, CC0, CC-BY, CC-BY-SA), credited on screen and in the description. Bright look: a white print frame (#fbfbfa, 14 px border, soft shadow 40 px blur, 14 px down) 520 px wide at the right third (x = width - w - 90, y = 170), or 780 px centred in the upper half in 9:16, caption Inter 800 19 px, credit mono 14 px. Investigation look: full screen edge to edge with the archive grade and a numbered credit bottom-left. Never magnify a picture more than 1.5x (Ken Burns included).
- **Scale and depth range per scene:** interiors near 0.05 to 0.1, far 60 to 120; km maps near 0.02, far 120 to 200 (in km units); metre exteriors near 1 to 2, far 12000 to 16000. Wrong ranges z-fight.
- **Period rule:** only what existed at the time (no later roads or bridges); remove land thinner than about 40 m (modern bridge decks and piers hide in coastline and elevation data).

### Getting a real place (method, both routes)

1. **Box:** the event's coordinates, square of half-side 2 to 9 km (7.5 default), fetched 8 % larger. km around the centre: x = (lon - lon0) x 111.32 x cos(lat0), y = (lat - lat0) x 110.57; world = (x, height, -y).
2. **Elevation:** free Terrarium tiles (open AWS Terrain Tiles: SRTM, GMTED, ETOPO) `}/{x}/{y}.png`, zoom 13. Height m = R x 256 + G + B / 256 - 32768. Tile x = (lon + 180) / 360 x 2^z, y = (1 - asinh(tan(lat)) / pi) / 2 x 2^z. Stitch, crop, smooth about 30 m. Water flattened to its level, seabed 10 m below.
3. **Layers:** Overpass API (``, a public mirror as fallback, 4 to 6 retries with growing waits, generic User-Agent), `[out:json][timeout:120]; <query>(south,west,north,east); out geom;` per layer: coast `natural=coastline`; water `natural=water` + `waterway=riverbank`; rivers `waterway~river|stream|canal`; roads `highway~motorway|trunk|primary|secondary|tertiary`; parks `leisure=park`, `landuse=forest`; airport `aeroway~runway|taxiway|apron|terminal|hangar`; buildings `way["building"]` (box under 2 km in city centres).
4. **Texture** 4096 px: land x (1 + 0.05 x normalised height) + north-west hillshade clamped so it never clips; rivers 14 / streams 4 px; roads 7 / 6 / 4 / 3 px by class; runways at real width with a 30 m on / 20 m off centreline; 8 % edge fade into the room colour. Bake both palettes. Keep a 512x512 int16 height grid.
5. **Terrain:** a plane of 256 to 512 segments, y = height x 1.6 (km units), smooth normals, receives shadows.
6. **Buildings:** extrude footprints; height = `height` tag, else `building:levels` x 3.2 m, else 9 m (estimates: say so in the description); x2 on map shots; walls flat-shaded, foot vertex colour 0.86 to 1.0 at the top; base sunk 3 m under the footprint's lowest ground point.
7. **Credit:** "Map data (c) OpenStreetMap contributors, ODbL; elevation: AWS Terrain Tiles (SRTM and others)".
