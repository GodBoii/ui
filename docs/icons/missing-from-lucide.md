# Icons missing compared with Lucide

Source: `lucide-static` 1.94.0 icon names (2199), with aliases read from `lucide-react`. Compared on 2026-12-17 with the 1159 icons in `packages/ui/source/icons/svg`.

|                                                 | Count    |
| ----------------------------------------------- | -------- |
| Lucide icons                                    | 2199     |
| Ours                                            | 1159     |
| Lucide icons we already have (by name or alias) | 1129     |
| **Missing**                                     | **1070** |
| Ours that Lucide does not have                  | 56       |

Adding all missing icons brings the set to about 2229 icons, on par with Lucide. Icons are grouped by their first word; each group is a good unit of work.

## Missing, by group

### square (59)

square-activity, square-arrow-down-enter, square-arrow-down-exit, square-arrow-down-left-enter, square-arrow-down-left-exit, square-arrow-down-right-enter, square-arrow-down-right-exit, square-arrow-left-enter, square-arrow-left-exit, square-arrow-right-enter, square-arrow-right-exit, square-arrow-up-enter, square-arrow-up-exit, square-arrow-up-left-enter, square-arrow-up-left-exit, square-arrow-up-right-enter, square-arrow-up-right-exit, square-axis-dashed-horizontal, square-axis-dashed-vertical, square-axis-horizontal, square-axis-vertical, square-bookmark, square-bottom-dashed-scissors, square-chart-gantt, square-chevrons-left, square-chevrons-right, square-dashed-bottom, square-dashed-bottom-code, square-dashed-kanban, square-dashed-mouse-pointer, square-dashed-text, square-dashed-top-solid, square-dashed-x-corner, square-dimensions, square-divide, square-exclamation-point, square-function, square-kanban, square-kanban-plus, square-library, square-list, square-menu, square-mouse-pointer, square-percent, square-pi, square-pilcrow, square-plus-corner, square-radical, square-round-corner, square-scissors, square-sigma, square-sparkles, square-square, square-stack, square-star, square-stop, square-terminal, square-text, square-user-round

### file (31)

file-archive, file-axis-3d, file-badge, file-box, file-braces-corner, file-chart-column-increasing, file-chart-line, file-chart-pie, file-check-corner, file-code-corner, file-cog, file-database, file-digit, file-input, file-key, file-minus-corner, file-output, file-pen-line, file-plus-corner, file-scan, file-search-corner, file-signal, file-sliders, file-stack, file-symlink, file-text-sparkles, file-type, file-type-corner, file-video-camera, file-volume, file-x-corner

### circle (25)

circle-arrow-down-left-exit, circle-arrow-down-right-exit, circle-arrow-up-left-exit, circle-arrow-up-right-exit, circle-bounce, circle-chevrons-left, circle-chevrons-right, circle-dashed-check, circle-dollar-sign-off, circle-dot-dashed, circle-fading-arrow-up, circle-fading-check, circle-fading-play, circle-fading-plus, circle-gauge, circle-list, circle-off, circle-person-arms-spread, circle-pile, circle-slash, circle-slash-2, circle-small, circle-small-off, circle-speed-lines, circle-star

### folder (19)

folder-archive, folder-bookmark, folder-box, folder-closed, folder-dot, folder-git, folder-git-2, folder-input, folder-kanban, folder-key, folder-network, folder-open-dot, folder-output, folder-plus-corner, folder-root, folder-search-2, folder-symlink, folder-sync, folder-users

### user (15)

user, user-exclamation-point, user-group, user-key, user-question-mark, user-round-exclamation-point, user-round-group, user-round-key, user-round-pen, user-round-question-mark, user-round-shield, user-round-star, user-round-stethoscope, user-shield, user-star

### book (14)

book-a, book-audio, book-bookmark, book-copy, book-dashed, book-exclamation-point, book-headphones, book-image, book-key, book-open-check, book-open-text, book-text, book-type, book-up-2

### person (13)

person, person-arms-spread, person-cycling, person-ellipse, person-height, person-running, person-sitting, person-swimming, person-walking, person-walking-cane, person-walking-stick, person-wheelchair, person-wheelchair-mobility

### zodiac (13)

zodiac-aquarius, zodiac-aries, zodiac-cancer, zodiac-capricorn, zodiac-gemini, zodiac-leo, zodiac-libra, zodiac-ophiuchus, zodiac-pisces, zodiac-sagittarius, zodiac-scorpio, zodiac-taurus, zodiac-virgo

### calendar (12)

calendar, calendar-1, calendar-check-2, calendar-chevrons-left, calendar-chevrons-right, calendar-cog, calendar-fold, calendar-minus-2, calendar-plus-2, calendar-rss, calendar-sync, calendar-x-2

### chart (11)

chart-bar-big, chart-bar-decreasing, chart-bar-increasing, chart-bar-stacked, chart-bell-curve, chart-column-big, chart-column-stacked, chart-network, chart-no-axes-column-decreasing, chart-no-axes-combined, chart-quadrant

### git (11)

git-branch-minus, git-branch-plus, git-commit-vertical, git-compare-arrows, git-graph, git-merge-conflict, git-pull-request-arrow, git-pull-request-closed, git-pull-request-create, git-pull-request-create-arrow, git-pull-request-draft

### message (11)

message-circle-code, message-circle-dashed, message-circle-dashed-check, message-circle-text, message-square-code, message-square-dashed, message-square-diff, message-square-dot, message-square-quote, message-square-share, message-square-text

### move (11)

move-3d, move-diagonal, move-diagonal-2, move-down, move-down-left, move-down-right, move-left, move-right, move-up, move-up-left, move-up-right

### list (10)

list-chevrons-down-up, list-chevrons-up-down, list-clock, list-collapse, list-end, list-filter-plus, list-music, list-start, list-video, list-x-corner

### map (9)

map-minus, map-pin-check-inside, map-pin-house, map-pin-minus-inside, map-pin-pen, map-pin-plus-inside, map-pin-x-inside, map-pinned, map-plus

### table (9)

table-2, table-cells-merge, table-cells-split, table-columns-split, table-dictionary, table-of-contents, table-properties, table-rows-split, table-tennis

### arrow (8)

arrow-down-0-1, arrow-down-1-0, arrow-down-a-z, arrow-down-z-a, arrow-up-0-1, arrow-up-1-0, arrow-up-a-z, arrow-up-z-a

### carets (8)

carets-from-axis-dashed-horizontal, carets-from-axis-dashed-vertical, carets-from-axis-horizontal, carets-from-axis-vertical, carets-to-axis-dashed-horizontal, carets-to-axis-dashed-vertical, carets-to-axis-horizontal, carets-to-axis-vertical

### globe (8)

globe-ban, globe-check, globe-clock, globe-code, globe-lock, globe-off, globe-plus, globe-x

### face (7)

face-angry, face-expressionless, face-grinning, face-neutral, face-slightly-frowning, face-slightly-smiling, face-slightly-smiling-plus

### hand (7)

hand-fist, hand-grab, hand-heart, hand-helping, hand-metal, hand-platter, hand-truck

### line (7)

line-dot-bottom-vertical, line-dot-left-horizontal, line-dot-right-horizontal, line-dot-top-vertical, line-height, line-squiggle, line-style

### rotate (7)

rotate-3d, rotate-ccw-clock, rotate-ccw-key, rotate-ccw-square, rotate-cw-clock, rotate-cw-fading-clock, rotate-cw-square

### stroke (7)

stroke-line-cap-butt, stroke-line-cap-round, stroke-line-cap-square, stroke-line-join-bevel, stroke-line-join-miter, stroke-line-join-round, stroke-width

### align (6)

align-horizontal-distribute-center, align-horizontal-distribute-end, align-horizontal-distribute-start, align-vertical-distribute-center, align-vertical-distribute-end, align-vertical-distribute-start

### bot (6)

bot-check, bot-message-square, bot-minus, bot-off, bot-plus, bot-x

### chess (6)

chess-bishop, chess-king, chess-knight, chess-pawn, chess-queen, chess-rook

### cloud (6)

cloud-backup, cloud-cog, cloud-moon-rain, cloud-rain-wind, cloud-sun-rain, cloud-sync

### layout (6)

layout-arrow-down, layout-arrow-right, layout-freeform, layout-grid-circles, layout-grid-plus, layout-template

### monitor (6)

monitor-activity, monitor-cloud, monitor-cog, monitor-dot, monitor-pc, monitor-speaker

### mouse (6)

mouse-left, mouse-pointer-2, mouse-pointer-2-off, mouse-pointer-ban, mouse-pointer-click, mouse-right

### scan (6)

scan-barcode, scan-box, scan-heart, scan-line, scan-qr-code, scan-square

### shield (6)

shield-arrow-right-enter, shield-ban, shield-cog, shield-cog-corner, shield-house, shield-keyhole

### text (6)

text-align-justify-center, text-align-justify-end, text-align-justify-start, text-initial, text-pen, text-search

### Other (678)

a-arrow-down, a-arrow-up, a-large-small, ad, air-vent, alarm-smoke, ampersand, ampersands, amphora, angle, antenna, anvil, aperture, armchair, armenian-dram, arrows-up-from-line, asterism, astroid, audio-lines-x, audio-waveform, avocado, axe, axis-3d, azerbaijani-manat, baby, bacon, badge, baggage-claim, balcony, ball-wave, banana, bandage, bangladeshi-taka, barrel, baseball, baseline, beach-ball, beaker, bean, bean-off, bed-double, bed-single, beef, beef-off, belarusian-ruble, bell-electric, between-horizontal-end, between-horizontal-start, between-vertical-end, between-vertical-start, biceps-flexed, big-wave, binoculars, biohazard, birdhouse, blend, blender, blinds, blocks, bluetooth-connected, bluetooth-searching, bone, bone-fracture, boom-box, bottle-wine, bow-arrow, bowl-chopsticks, bowling, box-dashed, boxes, boxes-linked, boxing-glove, braces-sigma, brain-circuit, brain-cog, brick-wall, brick-wall-fire, brick-wall-shield, bridge, briefcase-business, briefcase-conveyor-belt, bring-to-front, broccoli, broom, broom-sparkles, brush, brush-cleaning, bubbles, bug-play, bug-stop, bug-x, building-complex, building-complex-plus, bus-front, cable, cable-car, cake-slice, calendars, camcorder, camcorder-off, can, can-soda, candy, candy-cane, candy-off, cannabis, cannabis-off, cap, captions-off, car-battery, car-front, car-taxi-front, caravan, card-sim, carrot, carton, carton-off, case-lower, case-upper, castle, cctv, cctv-off, certificate, check-line, cheese, chevrons-down-up-offset, chevrons-left-right-ellipsis, chevrons-right-left-offset, chocolate-bar, church, cigarette, cigarette-off, cinema, circles-small, circuit-board, citrus, clef-alto, clef-bass, clef-treble, clipboard-copy, clipboard-pen, clipboard-pen-line, clipboard-type, clock-fading, clock-x, closed-caption, cloudy, clover, club, code-xml, cog, columns-2-plus-left, columns-2-plus-right, columns-3-cog, combine, command, component, computer, concierge-bell, cone, construction, contact-round, container, contrast, copy-slash, copyleft, cpu-ai, creative-commons, credit-card-reader, croissant, cross, crown, cuboid, cupcake, cylinder, dam, database-backup, database-cog, decimals-arrow-left, decimals-arrow-right, delete, dessert, diagram-flow-horizontal, diagram-flow-vertical, diagram-sankey, diameter, dices, diff, disc-2, disc-3, disc-album, display-port, dock, doghouse, dome, door-closed-cog, door-closed-locked, door-closed-package, door-stairwell, dot, drafting-compass, drama, drill, drone, droplets, drumstick, duck, earbuds, earbuds-off, earth, earth-lock, egg-crack, egg-fried, eighth-note, eighth-notes, elevator, ellipse, emirati-dirham, engine, equal-approximately, equal-approximately-not, equal-not, ethernet-port, ev-charger, exclamation-mark, eye-dashed, faucet, feather, fence, ferris-wheel, fingerprint-pattern, fire-extinguisher, fish-symbol, fishing-hook, fishing-rod, flag-triangle-left, flag-triangle-right, flame-kindling, flower-2, focus, football, football-helmet, footprints, forklift, form, fullscreen, funnel-plus, galaxy, gallery-horizontal, gallery-horizontal-end, gallery-thumbnails, gallery-vertical, gallery-vertical-end, gamepad-directional, gavel, georgian-lari, germ, germ-off, glasses, goal, golf-ball, gpu, grape, graph-hub, graph-path, graph-ring, graph-star, grid-3x2, grid-3x3-off, grid-lines, grid-lines-horizontal, grid-lines-vertical, grip, grip-horizontal, groceries, group, guitar, guitar-electric, half-note, ham, hammer-ball-peen, handbag, handle-bottom-right, hands-folded, handshake, hard-drive-download, hard-drive-upload, hard-hat, hat-glasses, haze, hd, hdmi-port, heading-5, heading-6, headphone-off, headphones, heart-handshake, heater, helicopter, hiking-stick, hockey-stick, hole, hop, hop-off, hot-air-balloon, hotel, hourglass-cog, house-cog, house-crack-ground, house-plug, house-plus-center, houses, ice-cream-bowl, ice-skate, id-card-lanyard, image-exclamation-point, image-play, image-sparkles, image-upscale, import, infinity, inspection-panel, iteration-ccw, iteration-cw, iv-bag, jacket, joystick, kayak, key-square, keyboard-music, lambda, lamp-ceiling, lamp-desk, lamp-wall-down, lamp-wall-up, land-plot, laptop-minimal-check, laser, lasso, lasso-select, layer-arrow-down, layer-arrow-up, layers-arrow-down, layers-arrow-up, leafy-green, leather, lectern, lens, lens-concave, lens-convex, letters, library-big, ligature, lighthouse, link-broken, link-horizontal, link-horizontal-broken, link-interlocked, loader-pinwheel, locate-fixed, logs, mail-badge, mail-dot, mail-pen, mail-send, mailbox, mango, mars, mars-stroke, memory-stick, messages-circle, metronome, mic-audio-lines, mic-signal, mic-vocal, microchip, midi-port, milestone, mirror-rectangular, mirror-round, mop, mop-sparkles, moped, mosque, motorbike, mound-shovel, mountain-snow, mouth, mouth-off, navigation, navigation-vertical, navigation-vertical-off, nepali-rupee, newspaper, nfc, non-binary, notebook-dot, notebook-pen, notebook-tabs, notebook-text, notepad-text, notepad-text-dashed, numbers, nut, nut-off, omega, opacity, option, orbit, origami, package, package-2, package-arrow-bend-up-left, package-pen, package-question-mark, paint-bucket, paint-gun, paint-roller, paintbrush-vertical, panda, paper-bag, parasol, park, parking-meter, party-popper, pc-case, pen-tool, pencil-line, pencil-ruler, pencil-sparkles, perfume-bottle, persons-holding-hands, phi, phone-log, pickaxe, picture-in-picture-2, pilcrow-left, pilcrow-right, pill-bottle, plane-landing, plane-takeoff, plant-pot, playing-card, playing-cards, playing-cards-fan, plug-2, plug-zap, pocket-knife, podium, pointer-off, popcorn, popsicle, printer-3d, printer-check, printer-x, proportions, puzzle, question-mark, rabbit, radar, radiation, radical, radio-receiver, radius, rat, ratio, receipt-text, rectangle-circle, rectangle-goggles, rectangle-horizontal-play, rectangle-horizontal-plus, rectangle-vertical-arrow-down, recycle, redo-dot, refresh-ccw-dot, remove-formatting, repeat-2, replace, replace-all, ribbon, road, robot-arm, robot-vacuum, rocking-chair, roller-coaster, rose, route-arrow-right, rows-2-plus-bottom, rows-2-plus-top, rugby-ball, ruler-dimension-line, salad, sandwich, satellite, satellite-dish, saudi-riyal, save-all, save-check, save-pen, save-plus, scale-3d, scaling, school, scissors-line-dashed, scooter, scratch-blocks, screw, screwdriver, scroll, scroll-text, search-code, search-slash, search-sparkles, section, send-to-back, separator-horizontal, separator-vertical, server-cog, server-crash, server-nas, server-plus, settings-2, sheet, shell, shelving-unit, ship-cargo, ship-wheel, shovel, shower-head, shredder, shrimp, shrimp-off, shrub, shuttlecock, signal-high, signal-low, signal-medium, signal-zero, signature, signpost-big, sixteenth-notes, slice, smartphone-nfc, smartphone-user-round, snail, soap-dispenser-droplet, solar-panel, space, spade, speech, spell-check-2, spline, spline-pointer, spool, sport-shoe, spotlight, spray-can, squares-exclude, squares-intersect, squares-subtract, squares-unite, squircle-dashed, squirrel, stairs-arrow-down-left, stairs-arrow-up-right, steering-wheel, sticker, sticky-notes, stone, stretch-horizontal, stretch-vertical, summary, sun-medium, sun-snow, swatch-book, switch-camera, swords, tablet-smartphone, tablets, tangent, telescope, tent-tree, test-tube-diagonal, test-tubes, theater, thermometer-snowflake, tic-tac-toe, ticket-percent, ticket-slash, tickets, tickets-plane, timeline, toilet, tombstone, tool-case, toolbox, toothbrush, toothbrush-sparkles, torus, touchpad, touchpad-off, towel-rack, tower-control, toy-brick, tractor, trailer, train-front, train-front-tunnel, train-high-speed, train-track, transgender, trash-leaf, tree-palm, trending-up-down, triangle-dashed, triangle-right, trowel, truck-electric, tube-lotion, turntable, turtle, tv-minimal, tv-minimal-play, type, type-outline, undo-dot, ungroup, unplug, usb-c-port, users-collaboration, users-round-collaboration, utensils-crossed, utility-pole, van, variable, vault, vector-polygon, vector-square, vegan, venetian-mask, venus, venus-and-mars, vibrate, vibrate-off, videotape, virus, virus-off, volcano, volleyball, vote, wallpaper, wand-sparkles, wardrobe, warehouse-waves, waves-arrow-down, waves-arrow-up, waves-horizontal, waves-ladder, waves-vertical, waypoints, webhook, webhook-off, weight, weight-tilde, wheat, wheat-off, whistle, whole-word, wifi-cog, wifi-lock, wifi-pen, wifi-sync, wifi-zero, wind-arrow-down, wind-arrow-up, workflow, worm, x-line-top

## Ours without a Lucide equivalent (56)

Keep these; they are brand marks, legacy names, or our own additions.

accessibility, angry, annoyed, antigravity, bell-x, bike, bold, book-alert, cactus, candle, circle-arrow-down-left, circle-arrow-down-right, circle-arrow-up-left, circle-arrow-up-right, circle-parking, circle-parking-off, claude, codex, copilot, diamond-x, dice, flip-horizontal, flip-vertical, frown, github, heading, hexagon-minus, hexagon-plus, hexagon-x, history, house-x, laugh, mcp, meh, mushroom, music, navigation-arrow, opencode, panel-bottom-inactive, panel-left-inactive, panel-right-inactive, panel-top-inactive, picture, plus-minus, podcast, shopping-cart-x, skill, smile, square-parking, square-parking-off, stop, subtitles, traffic-light, typeface, video-plus, waves
