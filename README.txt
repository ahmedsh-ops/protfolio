LOADER WORD CHANGE: KYNEX -> AHMED SHERIF
==========================================

What changed
------------
Only the loader (the orange full-screen intro with the letters that slide up).
The five letters K-Y-N-E-X are replaced by the eleven letters of AHMED SHERIF,
plus a space. Same typeface, same weight, same colour, same slide-up animation.

Which files changed
-------------------
Seven HTML files. Each one carries its own copy of the loader markup, at the top
of <body>, inside <div class="loding" id="loding">:

  index.html
  about.html
  work.html
  hanssen.html
  cruds.html
  vanto.html
  parfumerie.html

No CSS or JS file changed. PROOO.CSS, PROOO.JS and the rest of the site are untouched.

Two small timing/scale adjustments, needed because the word is longer
---------------------------------------------------------------------
1. Stagger between letters: 0.20s -> 0.07s.
   PROOO.JS collapses the loader exactly 2 seconds after the page loads, and each
   letter takes 1 second to slide in. With 12 characters at 0.20s the last letter
   would still be arriving after the loader had already gone. At 0.07s the word
   finishes at 1.77s, just before the collapse, so it reads the same as KYNEX did.

2. Font size: 3rem, but capped at 9vw on narrow screens (font-size: min(3rem, 9vw)).
   At 3rem "AHMED SHERIF" is about 384px wide, which is wider than a phone screen
   and would have been clipped. Desktop is unchanged at 3rem; on phones the word
   shrinks just enough to fit. Verified at 360, 390, 430, 768, 1440 and 1920 wide.

How to apply
------------
Upload the seven files to the root of the repo, replacing the existing ones.
Nothing else needs to change.
