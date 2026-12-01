// Downloads the cartoon illustrations used on the site from Microsoft Fluent Emoji
// (https://github.com/microsoft/fluentui-emoji, MIT License) and converts them to WebP.
// Run once with: npm run images  (files are committed to public/illustrations).
import sharp from "sharp";
import { writeFile, mkdir } from "node:fs/promises";

const BASE = "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/";
const OUT = new URL("../public/illustrations/", import.meta.url);

/** [localName, path inside the Fluent repo] */
const LIST = [
  ["boy", "Boy/Medium-Light/3D/boy_3d_medium-light.png"],
  ["girl", "Girl/Medium-Light/3D/girl_3d_medium-light.png"],
  ["child", "Child/Medium-Light/3D/child_3d_medium-light.png"],
  ["balloon", "Balloon/3D/balloon_3d.png"],
  ["airplane", "Airplane/3D/airplane_3d.png"],
  ["small-airplane", "Small airplane/3D/small_airplane_3d.png"],
  ["parachute", "Parachute/3D/parachute_3d.png"],
  ["sailboat", "Sailboat/3D/sailboat_3d.png"],
  ["kite", "Kite/3D/kite_3d.png"],
  ["cloud", "Cloud/3D/cloud_3d.png"],
  ["sun", "Sun with face/3D/sun_with_face_3d.png"],
  ["rainbow", "Rainbow/3D/rainbow_3d.png"],
  ["mountain", "Snow-capped mountain/3D/snow-capped_mountain_3d.png"],
  ["compass", "Compass/3D/compass_3d.png"],
  ["backpack", "Backpack/3D/backpack_3d.png"],
  ["flag", "Triangular flag/3D/triangular_flag_3d.png"],
  ["world-map", "World map/3D/world_map_3d.png"],
  ["star", "Star/3D/star_3d.png"],
  ["glowing-star", "Glowing star/3D/glowing_star_3d.png"],
  ["sparkles", "Sparkles/3D/sparkles_3d.png"],
  ["blossom", "Blossom/3D/blossom_3d.png"],
  ["tulip", "Tulip/3D/tulip_3d.png"],
  ["sunflower", "Sunflower/3D/sunflower_3d.png"],
  ["tree", "Deciduous tree/3D/deciduous_tree_3d.png"],
  ["fir", "Evergreen tree/3D/evergreen_tree_3d.png"],
  ["tent", "Camping/3D/camping_3d.png"],
  ["butterfly", "Butterfly/3D/butterfly_3d.png"],
  ["ladybug", "Lady beetle/3D/lady_beetle_3d.png"],
  ["bee", "Honeybee/3D/honeybee_3d.png"],
  ["bear", "Teddy bear/3D/teddy_bear_3d.png"],
  ["fox", "Fox/3D/fox_3d.png"],
  ["rabbit", "Rabbit/3D/rabbit_3d.png"],
  ["chick", "Hatching chick/3D/hatching_chick_3d.png"],
  ["hedgehog", "Hedgehog/3D/hedgehog_3d.png"],
  ["turtle", "Turtle/3D/turtle_3d.png"],
  ["owl", "Owl/3D/owl_3d.png"],
  ["parrot", "Parrot/3D/parrot_3d.png"],
  ["duck", "Duck/3D/duck_3d.png"],
  ["porridge", "Bowl with spoon/3D/bowl_with_spoon_3d.png"],
  ["soup", "Pot of food/3D/pot_of_food_3d.png"],
  ["apple", "Red apple/3D/red_apple_3d.png"],
  ["banana", "Banana/3D/banana_3d.png"],
  ["tangerine", "Tangerine/3D/tangerine_3d.png"],
  ["strawberry", "Strawberry/3D/strawberry_3d.png"],
  ["carrot", "Carrot/3D/carrot_3d.png"],
  ["broccoli", "Broccoli/3D/broccoli_3d.png"],
  ["cucumber", "Cucumber/3D/cucumber_3d.png"],
  ["milk", "Glass of milk/3D/glass_of_milk_3d.png"],
  ["cheese", "Cheese wedge/3D/cheese_wedge_3d.png"],
  ["basket", "Basket/3D/basket_3d.png"],
  ["ballet-shoes", "Ballet shoes/3D/ballet_shoes_3d.png"],
  ["notes", "Musical notes/3D/musical_notes_3d.png"],
  ["note", "Musical note/3D/musical_note_3d.png"],
  ["books", "Books/3D/books_3d.png"],
  ["speech", "Speech balloon/3D/speech_balloon_3d.png"],
  ["thought", "Thought balloon/3D/thought_balloon_3d.png"],
  ["folder", "Open file folder/3D/open_file_folder_3d.png"],
  ["page", "Page facing up/3D/page_facing_up_3d.png"],
  ["clipboard", "Clipboard/3D/clipboard_3d.png"],
  ["pin", "Round pushpin/3D/round_pushpin_3d.png"],
  ["placard", "Placard/3D/placard_3d.png"],
  ["phone", "Telephone receiver/3D/telephone_receiver_3d.png"],
  ["clock", "Alarm clock/3D/alarm_clock_3d.png"],
  ["house", "House with garden/3D/house_with_garden_3d.png"],
  ["camera", "Camera with flash/3D/camera_with_flash_3d.png"],
  ["picture", "Framed picture/3D/framed_picture_3d.png"],
];

await mkdir(OUT, { recursive: true });
for (const [name, path] of LIST) {
  const res = await fetch(BASE + encodeURI(path));
  if (!res.ok) throw new Error(`${res.status} ${path}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const webp = await sharp(buf).resize(256, 256, { fit: "inside" }).webp({ quality: 84, alphaQuality: 90 }).toBuffer();
  await writeFile(new URL(`${name}.webp`, OUT), webp);
  console.log("✓", name, Math.round(webp.length / 1024) + "KB");
}
