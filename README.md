# King of Haters 1: Forget You're a Loser

Nice people share the games they made. Somebody has to stop them.

A free browser game where you play the hater. Sink the post, find the one line that hurts, and watch the dev apologise, offer you a biscuit and delete everything.

**Play it:** https://wreckonaut.com/king-of-haters/

No skills. No mercy. No job.

## Run it

Open `index.html`. That's it: one file, no server, no dependency, no tracking.

Changed something? Python 3 rebuilds the page:

    python3 build.py

## Where things are

| File | What's in it |
|---|---|
| `src/content.js` | Every line of text, as `["English", "French"]` pairs |
| `src/game.js` | The game |
| `src/portraits.js` | The faces, drawn in code |
| `src/sounds.js` | The sound effects |
| `src/template.html` | The page and its styles |
| `assets/` | Pictures and sounds |

Names and comments in the code are in French. Consider it the final boss.

## Add your own insult

In `src/content.js`:

- `DEFENSES`: what the dev says, by theme (`price`, `hours`, `wife`, `ai`...)
- `REPLIQUES`: the lines that hurt, same themes. Add a third pair to give that line its own answer from the dev.
- `TOUCHE_TH`: what the dev answers, by theme
- `HORS`: the wrong answers, which must have nothing to do with anything

House rules: mean, never vulgar. No slurs, no real people, no jokes about suicide. The dev always stays lovely.

## Wanted: a small local model

The best suggestion so far came from a comment: let a small local LLM write the comments, so that no two fights are the same. The place to plug it in is `manche()` in `src/game.js`: it picks the dev's line and builds the three choices (`juste` hurts, `faux` misses, `gentil` is too kind, `violent` gets you banned). Keep it optional: today the whole game is about 1.2 MB.

## Made with AI

Yes. Code, pictures, sounds and music were made with AI, mostly by prompting Claude; the pictures come from FLUX. The game already has ten insults ready for that.

## Licence

Do what you want with it, just name the original project:

> Based on [King of Haters](https://wreckonaut.com/king-of-haters/) by Wreckonaut.

- Code: MIT, see `LICENSE`.
- Texts, faces, pictures and sounds: CC BY 4.0, see `LICENSE-CONTENT.md`. The credit must be visible to players.
- The name Wreckonaut and its picture are only here for the final boss: please replace them if you make your own version.

A parody. People and games are invented, except Wreckonaut. In real life, say "well done".
