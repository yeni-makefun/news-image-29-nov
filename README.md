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

**THE WORLD TODAY — Sunday, 29 November 2026.** A newspaper front page:

- **Hero — Spain turns right.** Sánchez concedes as the PP and Vox win
  184 of 350 seats, ending eight years of Socialist rule; Feijóo set to be
  prime minister.
- **Myanmar** — 49 killed in airstrikes on a wedding gathering and a town
  in Rakhine and Kayah.
- **El Niño floods** — 34 dead in Ecuador; a record 143 mm of rain in a
  day in Piura, Peru; 400 rescued from flooded homes.
- **California** — M5.0 quake rattles Los Angeles, the strongest shaking
  there since 2014; 100+ aftershocks, no serious injuries.
- **Shopping** — Black Friday: a record $13.1 billion online in the US,
  up 11% on last year (Adobe Analytics).
- **Taiwan** — the ruling DPP wins 10 of 22 races, its best local showing
  in a decade, flipping Taichung; the KMT keeps Taipei.
- **In brief** — two American Airlines jets clip wings at Reagan National;
  no injuries, FAA investigates.

Every fact on the page was checked against news reports of the day. The
photos are original illustrations made for this entry; the page itself was
composed with a Python/PIL script (crisp drawn text, no garbled renders),
so the date, headlines and captions stay legible even at 300 px across.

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
