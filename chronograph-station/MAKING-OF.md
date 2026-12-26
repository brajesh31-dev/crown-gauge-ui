# Product rendering and motion

The original three-piece transparent image sheet contains a watchmaker's chronograph case, a ruby-pivot seconds needle and a fluted subdial. The three dominant silhouettes were cropped independently and encoded to WebP with transparency. The case's image has static etched ticks but no hand; this is important because the moving hands are application state, not a pre-painted illustration.

The visual registration uses a measured normalized case center and needle pivot. The seconds needle sits above the photographic dial and rotates around its actual ruby axis; the lap-count subdial is separately positioned behind the hand. Invisible hit targets with visible focus rings follow the physical top/side pushers. The display and lap ledger use the same state as the needle and not an independent animation timer.

The assembly is embedded in the single-file browser runtime using data URLs; no image, style, font, or other network fetch is required for the control. Human-readable assets and source remain separate for review. Artwork is original fictional design and is not distributed as MIT software.
