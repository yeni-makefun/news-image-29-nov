# The World Today — 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/yeni-makefun/news-image-29-nov/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/yeni-makefun/news-image-29-nov/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A one-image summary of the world's news of Sunday 29 November 2026, built
for the make.fun bounty
[Sum up 29 November's world news in one image](https://make.fun/bounty/news-image-20261129).

The entry is a program (`main.ts`, Node 22, standard library only) that
copies the front page `entry.png` to `/output/entry.png`.

## The front page

**THE WORLD TODAY — Sunday, 29 November 2026.** A newspaper front page in
classic ink & watercolour, with **42 verified stories — every one of them
an event of Sunday 29 November 2026 (UTC)**:

- **Hero — Spain turns right.** Sánchez concedes as the PP and Vox win
  184 of 350 seats, eight over the majority line; Feijóo set to be prime
  minister. With a seat chart (PP 132, PSOE 116, Vox 52, Others 50).
- **Red strip + SUNDAY IN UTC timeline** — the three most crucial stories
  and the day's timeline, 06:00 to 21:21 UTC.
- **WHERE IT HAPPENED** — a world map with 12 numbered pins matching the
  12 illustrated grid cards (Iran/Hormuz, Zelensky ceasefire, Shenzhou-23,
  Swiss referendum, Gaza stabilisation force, Kohlu miners, West Kordofan,
  Crete rescue, Davis Cup, Quito, Cygnus XL, Qatar GP), each with a
  verification badge (OFFICIAL / CONFIRMED / REPORTED / CLAIM).
- **ALSO ON SUNDAY** — 29 more verified stories in three columns.
- **DATE CHECK footer** — every story verified for Sunday 29 November
  2026 (UTC); stories from 28 or 30 November were excluded.

Every fact on the page was checked against news reports of the day. The 13
editorial illustrations are original ink-and-watercolour scenes drawn for
this entry (no photos, no flat icons); the page itself was composed with a
Python/PIL script (crisp drawn text, no garbled renders), so the date,
headlines and captions stay legible even at 300 px across.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# -> out/entry.png (1024x1024, under 1 MiB)
```

Run it twice: both runs write the same bytes — the program only copies a
file that ships in this repository, with no network, no randomness and no
clock in the output.

## License

MIT — see `LICENSE`.
