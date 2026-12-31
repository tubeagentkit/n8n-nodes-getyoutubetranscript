<p align="center">
  <img src="./nodes/GetYouTubeTranscript/getyoutubetranscript.svg" alt="GetYouTubeTranscript logo" width="88">
</p>

<h1 align="center">n8n-nodes-getyoutubetranscript</h1>

<p align="center">
  An <a href="https://n8n.io">n8n</a> community node for the <a href="https://getyoutubetranscript.com">GetYouTubeTranscript</a> API: pull YouTube transcripts, search videos and channels, resolve channel handles, and browse channels and playlists, directly inside your n8n workflows. Works as an AI Agent tool too.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/n8n-nodes-getyoutubetranscript"><img src="https://img.shields.io/npm/v/n8n-nodes-getyoutubetranscript?style=for-the-badge&color=FF3B00&label=npm" alt="npm version"></a>
  <a href="https://docs.n8n.io/integrations/community-nodes/"><img src="https://img.shields.io/badge/n8n-community%20node-EA4B71?style=for-the-badge&logo=n8n&logoColor=white" alt="n8n community node"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-4CAF50?style=for-the-badge" alt="MIT license"></a>
  <a href="https://getyoutubetranscript.com"><img src="https://img.shields.io/badge/Website-getyoutubetranscript.com-FF3B00?style=for-the-badge" alt="Website"></a>
</p>

<p align="center">
  <a href="https://getyoutubetranscript.com"><b>Get an API key</b></a> (<a href="https://getyoutubetranscript.com/pricing">pricing</a>) ·
  <a href="https://getyoutubetranscript.com/docs">API docs</a> ·
  <a href="./examples/workflows/summarize-youtube-video-with-ai.json">Example workflow</a> ·
  <a href="./docs/demo.mp4">Demo video</a>
</p>

## Demo

An n8n AI Agent using the GetYouTubeTranscript node as a tool to fetch and summarize a video:

[![AI Agent calling the GetYouTubeTranscript tool](./docs/ai-agent-demo.gif)](./docs/demo.mp4)

[Watch the full 2.5-minute walkthrough (with narration)](./docs/demo.mp4): installing the node from npm, creating and testing the credential, Get Transcript, Search YouTube, and using the node as an AI Agent tool.

## Screenshots

<table>
  <tr>
    <td width="50%" valign="top"><b>8 actions in one node</b><br><img src="./docs/images/actions.png" alt="GetYouTubeTranscript actions list in the n8n node picker" width="260"></td>
    <td width="50%" valign="top"><b>One-field credential, tested on save</b><br><img src="./docs/images/credential-test.png" alt="Credential test passing in n8n"></td>
  </tr>
  <tr>
    <td valign="top"><b>Get Transcript</b>: title, language and full text<br><img src="./docs/images/get-transcript.png" alt="Get Transcript output in n8n"></td>
    <td valign="top"><b>Search YouTube</b>: videos with channel, views and length<br><img src="./docs/images/search-youtube.png" alt="Search YouTube output in n8n"></td>
  </tr>
  <tr>
    <td valign="top"><b>AI Agent tool</b>: the model fills in the video URL<br><img src="./docs/images/ai-agent-tool.png" alt="AI Agent calling the GetYouTubeTranscript tool"></td>
    <td valign="top"><b>Example workflow</b>: transcript to OpenAI summary<br><img src="./docs/images/example-workflow.png" alt="Summarize a YouTube video with AI workflow"></td>
  </tr>
</table>

## What this is

This package adds one node — **GetYouTubeTranscript** — with nineteen operations mapped to the [GetYouTubeTranscript API](https://getyoutubetranscript.com/docs):

| Operation | Endpoint | Cost |
|---|---|---|
| Get Transcript | `GET /transcript` | 1 credit (AI transcripts: 3 per minute of video) |
| Get Transcript Languages | `GET /transcript/languages` | 1 credit |
| Get TikTok Transcript | `GET /tiktok/transcript` | 1 credit (not charged if the video has no captions) |
| Get Video Details | `GET /video` | 1 credit |
| Get Video Comments | `GET /video/comments` | 1 credit per page |
| Get Video Dislikes | `GET /video/dislikes` | 1 credit |
| Get Related Videos | `GET /video/related` | 1 credit |
| Search YouTube | `GET /search` | 1 credit |
| Resolve Channel | `GET /resolve` | 1 credit |
| Get Channel Latest Videos | `GET /channel/latest` | 1 credit |
| Get Channel Banner | `GET /channel/banner` | 1 credit |
| Get Channel About | `GET /channel/about` | 1 credit |
| Get Channel History | `GET /channel/history` | 1 credit |
| Search Channel Videos | `GET /channel/search` | 1 credit |
| List Channel Videos | `GET /channel/videos` | 1 credit |
| List Channel Playlists | `GET /channel/playlists` | 1 credit |
| List Channel Posts | `GET /channel/posts` | 1 credit |
| List Playlist Videos | `GET /playlist` | 1 credit |
| Get Credits | `GET /credits` | Free |

**Get Channel About** returns the channel's About panel: exact lifetime views (`data.total_views`), exact video count, subscribers, join date, country and the creator's links. **Get Channel History** returns `data.points`, one `{date, subscribers, total_views, videos}` item per UTC day, oldest first, for the last **Days** days (1-3650, default 365). History starts the day a channel was first looked up on GetYouTubeTranscript (`data.tracking_since`), so a channel seen for the first time returns one point and grows by one a day.

**Get Transcript** has an optional **Include Timestamps** toggle (off by default). When on, the output gains a `data.segments` array with one `{start, duration, text}` item per caption line, with times in seconds. It still costs 1 credit, and with the toggle off the request and response are unchanged.

### AI transcripts for videos without captions

**Get Transcript** also has a **Mode** option:

| Mode | What you get | Cost |
| --- | --- | --- |
| Native (default) | Captions only | 1 credit |
| Auto | Captions if the video has any, otherwise an AI speech-to-text transcript | 1 credit for captions, AI price otherwise |
| Generate | Always an AI transcript | AI price |

The AI price is 3 credits per minute of video, rounded up, minimum 3, for videos up to 4 hours. Reading your own AI transcript again within 24 hours costs 0, and credits are refunded automatically if it fails. AI transcripts have `data.caption_type` and `data.source` set to `"ai"`, plus `data.duration_seconds`. With an AI mode, **Language** is the language spoken in the video; leave it empty to use the video's own audio language.

A long video is transcribed in the background. The node then checks the job every 5 seconds (free) for up to **Max Wait (Seconds)** (default 600) and outputs the transcript when it is ready. If it is not ready in time, or Max Wait is 0, the output is the job instead (`data: null`, `job.job_id`, `job.status`); fetch it later with an HTTP Request node on `GET /api/v1/transcript/jobs?id=<job_id>` using the same credential. A failed job stops the node with its error (for example `AI_FAILED`).

Failed and rate-limited requests are never charged. Full API reference: [getyoutubetranscript.com/docs](https://getyoutubetranscript.com/docs).

## Install

### Self-hosted n8n, from the UI

You need the Owner or Admin role.

1. Go to **Settings → Community Nodes**.
2. Click **Install a community node**.
3. Enter `n8n-nodes-getyoutubetranscript` and confirm.

### Self-hosted n8n, via npm

```bash
npm install n8n-nodes-getyoutubetranscript
```

Then restart your n8n instance so it picks up the new node. See [n8n's community node docs](https://docs.n8n.io/integrations/community-nodes/installation/) for environment-specific instructions (Docker, npm, etc.).

### n8n Cloud

n8n Cloud only offers [verified community nodes](https://docs.n8n.io/integrations/community-nodes/installation/), and this one is not verified yet. Use the [ready-made workflows](#ready-made-workflows-without-this-node) below instead: they call the same API with n8n's built-in HTTP Request node.

## Credentials

The node authenticates with a **GetYouTubeTranscript API** credential — a single API key field.

### Get a key from the dashboard

1. Sign up at [getyoutubetranscript.com](https://getyoutubetranscript.com). See [pricing](https://getyoutubetranscript.com/pricing) for plans and credits.
2. Grab your key from the [dashboard](https://getyoutubetranscript.com/dashboard). Keys look like `sk_live_...`.
3. In n8n, create a new **GetYouTubeTranscript API** credential and paste the key in.

The credential's "Test" button calls the free `/credits` endpoint, so validating a key never spends a credit.

### Self-serve signup (no dashboard visit)

For automated setups you can mint a key with two API calls, no browser required:

```bash
curl -X POST https://getyoutubetranscript.com/api/v1/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com"}'
# -> emails a 6-digit code, valid for 10 minutes

curl -X POST https://getyoutubetranscript.com/api/v1/signup/verify \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","otp":"123456"}'
# -> {"success":true,"api_key":"sk_live_..."}  (shown once - store it)
```

## Example workflow

Ready to import: [`examples/workflows/summarize-youtube-video-with-ai.json`](./examples/workflows/summarize-youtube-video-with-ai.json) fetches a video's transcript and summarizes it with OpenAI. In n8n, open a new workflow and paste the file's contents onto the canvas (or use **Import from File**), then attach your GetYouTubeTranscript and OpenAI credentials.

Another pattern, "summarize a channel's latest video":

1. **Manual Trigger** (or a Schedule/Webhook trigger with a channel handle in the payload).
2. **GetYouTubeTranscript** node, operation **Get Channel Latest Videos**, `Channel` = `@mkbhd` — returns the channel's metadata and most recent uploads.
3. A second **GetYouTubeTranscript** node, operation **Get Transcript**, `Video` = `{{ $json.data.videos_sections[0].videos[0].id }}` (the newest video) — returns the full transcript.
4. Feed the transcript into an **AI/LLM node** (OpenAI, Anthropic, etc.) to summarize it.

Pagination endpoints (`Search YouTube`, `Search Channel Videos`, `List Channel Videos`, `List Playlist Videos`) return an opaque `continuation_token` / `next_page_token` in their response — wire that into a **Loop Over Items** or a manual loop, feeding it back into the `Continuation` / `Page Token` field to walk subsequent pages.

## Ready-made workflows without this node

These use only n8n's built-in nodes, so there is nothing to install. Import the file, then add your API key as described in its note.

- [Transcripts for a list of videos](https://getyoutubetranscript.com/blog/n8n-youtube-transcript-workflow?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-getyoutubetranscript): paste several links, and videos that fail come out on their own branch.
- [Brand mention alerts in Slack](https://getyoutubetranscript.com/workflows/brand-mention-alerts?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-getyoutubetranscript): checks the channels you pick every 6 hours and posts each spoken mention with a link to that second.

## Development

```bash
npm install
npm run build      # compiles TypeScript to dist/
npm run dev         # n8n + this node with hot reload, http://localhost:5678
npm run lint
```

### Live request test

`test/live-test.ts` is a standalone script (no n8n runtime needed) that hits the real API to confirm request construction and response parsing for a few operations:

```bash
GYT_API_KEY=sk_live_... npm run test:live
```

It calls one free endpoint (`/credits`) and three paid ones (`/resolve`, `/channel/latest` and `/transcript`, 1 credit each) once each.

## Docs

Full API reference, error codes, and rate limits: [getyoutubetranscript.com/docs](https://getyoutubetranscript.com/docs).

## Related projects

Other ways to use the [GetYouTubeTranscript API](https://getyoutubetranscript.com):

- [youtube-transcript-api](https://github.com/tubeagentkit/youtube-transcript-api): YouTube Transcript API docs, endpoint reference, OpenAPI spec and examples in curl, Python, JavaScript, Go and PHP
- [youtube-transcript-api-python](https://github.com/tubeagentkit/youtube-transcript-api-python): YouTube Transcript API SDK for Python
- [youtube-transcript-api-node](https://github.com/tubeagentkit/youtube-transcript-api-node): YouTube Transcript API SDK for Node.js / TypeScript
- [youtube-mcp](https://github.com/tubeagentkit/youtube-mcp): Remote YouTube MCP server for Claude, ChatGPT, Cursor and VS Code
- [youtube-transcript-skills](https://github.com/tubeagentkit/youtube-transcript-skills): YouTube transcript Agent Skill for Claude Code, Cursor, Codex and OpenClaw
- [youtube-transcript-cursor-plugin](https://github.com/tubeagentkit/youtube-transcript-cursor-plugin): YouTube Transcript Cursor plugin bundling the MCP server, skills, commands and a research agent

## License

[MIT](./LICENSE)
