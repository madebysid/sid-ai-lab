# Sid AI Lab

Two business demos and a searchable project gallery by [Siddharth Kumar](https://sidailab.com/). Both demos work entirely in your browser without an account, API key or build step.

## AI Boardroom

Try the perfume subscription example. At 150 monthly sales with AED 110 contribution per sale and AED 12,000 in fixed costs, the business makes AED 4,500 a month before taxes. Drop volume by 30% and the result flips to a loss of AED 450.

Change the assumptions, compare a price cut with higher costs, then download the memo. Each scenario starts from the original plan. Five rule-based perspectives use your business type and financial inputs. The pitch is a label until you enable the optional model.

## Ask Sid

Try “What did Sid build at Amazon?” or “Where did he study?” The browser ranks short portfolio excerpts by keyword overlap and returns the best match with its source. Check the source for ambiguous questions. Customize the facts in `engine.js` for your own portfolio.

## Run locally

Open `index.html` directly or use Node.js 22 or newer.

```sh
node test.cjs
node server.mjs
```

Open [the local site](http://127.0.0.1:8787/). No npm dependencies.

## Local LLM

Install Ollama and start it locally. Download a model that fits your computer, for example with `ollama pull llama3.2:3b`. Check the model's separate license. Stop the demo server if already running, then restart with the model name.

PowerShell

```powershell
$env:OLLAMA_MODEL = "llama3.2:3b"
node server.mjs
```

macOS or Linux

```sh
OLLAMA_MODEL=llama3.2:3b node server.mjs
```

Check the local LLM option inside either demo before submitting. The server passes the memo or matched excerpt and question to Ollama on loopback. One model can simulate a five-person debate or summarize the selected excerpt. Verify generated claims. The static site never contacts a model. Keep this development server local.

## Code

- `engine.js` contains calculations in minor currency units and portfolio retrieval.
- `studio.js` handles interactions, scenarios and plain-text exports.
- `skyline.js` draws the Dubai skyline on a canvas.
- `server.mjs` provides the optional local model adapter.

MIT licensed. External projects linked from the gallery have their own terms.
