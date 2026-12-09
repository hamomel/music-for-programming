# musicForProgramming
Stream musicforprogramming.net directly in your terminal! You can also mark your favorite episodes locally.

> Forked from [isdampe/music-for-programming](https://github.com/isdampe/music-for-programming) by Richard Denton (`isdampe`), originally licensed under the MIT License.

![Terminal Window running music-for-programming](screenshot.png?v=2.0.0)

## Pre-requisites

### FFmpeg (required for Rain audio)
Music tracks from `musicforprogramming.net` are streamed as MP3 and decoded directly in Node.js (`@flat/lame`), so music playback works without FFmpeg.

However, the rain ambient audio from `rainymood.com` is streamed in **M4A (AAC)** format (`0.m4a`), which is decoded to raw PCM via `fluent-ffmpeg`. For rain playback (`R` or `--rain`) to work, **FFmpeg** must be installed and available on your `PATH`.

- **macOS (Homebrew):**
  ```bash
  brew install ffmpeg
  ```
- **Ubuntu / Debian:**
  ```bash
  sudo apt-get update && sudo apt-get install ffmpeg
  ```
- **Windows (winget):**
  ```powershell
  winget install Gyan.FFmpeg
  ```
  Or download a static build from [ffmpeg.org/download.html](https://ffmpeg.org/download.html) and add its `bin` folder to your `PATH`.

Verify the installation with:
```bash
ffmpeg -version
```

### Linux Audio Library
If you're running on Linux, you'll also need `libasound2-dev` to use `mfp`.

On Ubuntu / Debian:
```bash
sudo apt-get install libasound2-dev
```

## Installing
Clone this fork and install dependencies:
```bash
git clone https://github.com/hamomel/music-for-programming.git
cd music-for-programming
npm install
```

Optionally install globally so `mfp` is available anywhere:
```bash
npm install -g .
```

## Running
If installed globally:
```bash
mfp
```

Or run directly from the cloned repository:
```bash
npm start
```

## Controls
Use the arrow keys to move up and down between albums.

```Enter:``` To select an album  
```P:``` To toggle play / pause on music  
```R:``` To toggle rain on/off  
```F:``` To toggle favorite on the selected album  
```Q:``` To quit

## Attribution & License
Originally created by **Richard Denton (`isdampe`)** in [isdampe/music-for-programming](https://github.com/isdampe/music-for-programming) under the **MIT License**.

### Thanks to
- [musicforprogramming.net](https://musicforprogramming.net)
- [rainymood.com](https://rainymood.com)
- [isdampe/music-for-programming](https://github.com/isdampe/music-for-programming)
