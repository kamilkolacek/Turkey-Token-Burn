# 🦃 Turkey Token Burn

A Thanksgiving-themed interactive dashboard of frontier AI model costs.

**Live:** https://kamilkolacek.github.io/Turkey-Token-Burn/

- **Turkey size** = blended price per 1M tokens (3:1 input:output)
- **Flight height** = Artificial Analysis Intelligence Index
- **Color** = lab (Anthropic, OpenAI, Google, xAI)
- **Carve the Bill** = monthly cost calculator for your own token volume
- Falling leaves and an original harvest jig generated in-browser with the Web Audio API (no audio files, sound off by default)

## Data (as of 2026-11-12)
All prices live in [`models.json`](models.json): list API rates, standard tier, short context, USD per 1M tokens, from each lab's pricing page. Gemini 4 prices are introductory and scheduled to double. Caching, batch and long-context rates are excluded. To update, edit `models.json` and push.

## Run locally
```
python3 -m http.server
```
Open http://localhost:8000.

---
Built by **Kamil Kolacek** · Built with Claude
