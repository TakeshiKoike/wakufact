# WakuFact - ワクワクする雑学チャンネル

SNS向けショート動画（YouTube Shorts / TikTok / Instagram Reels / X）の雑学チャンネル。

## Episodes

| EP | Title | Duration |
|----|-------|----------|
| 01 | バナナはベリー、イチゴはベリーじゃない | 32s |
| 02 | タコには心臓が3つある。しかも血が青い。 | 37s |

## Tech Stack

- **Image Generation**: Z-Image Turbo (ComfyUI API)
- **Voice**: VOICEVOX (四国めたん)
- **BGM**: AceStep 1.5 (ComfyUI API)
- **Subtitle**: PIL burn-in (96pt BIZ UDGothic Bold, pink outline)
- **Video**: ffmpeg (H.264 + AAC, 1080x1920)
- **GPU**: NVIDIA RTX 4090

## Directory Structure

```
wakufact/
├── brand/          # Channel icon & banner
├── ep01/           # EP.01 assets & final video
├── ep02/           # EP.02 assets & final video
└── wakufact-ep01-production.jsx  # Production guide (React)
```

## Brand

- **Channel Name**: WakuFact（ワクファクト）
- **Tagline**: 「え、そうなの？」が止まらない雑学チャンネル
- **Mascot**: 水色ツインテールの女の子
