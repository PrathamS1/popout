# Popout

**[Try it live](https://prathams1.github.io/popout/)** | **[Watch the demo](demo.mp4)**

Popout turns a flat photo into a moving 3D scene, right in your browser. You pick a photo, an AI model works out what is near and what is far, and the picture starts to move with real depth.

I built it to answer one question: can a 2B model running on my own laptop write a complete, working app? Every line of code here was written by Qwen 3.5 2B inside [ODS](https://github.com/Osmantic/ODS) Portal, on a GTX 1650 with 4 GB of VRAM.

## Key Features

- **3D from a single photo**: No special camera needed. Any normal photo works, wide or tall.
- **Five motions**: Mouse, Orbit, Sway, Push in and Dolly zoom.
- **Text behind the subject**: Type a word and slide it back until it sits behind the person and in front of the background.
- **Save as video**: Records about 6 seconds of the motion and downloads it, as an MP4 in current Chrome and Edge.
- **Private**: The depth model runs in your browser. Your photo never leaves your computer.

## Getting Started

1. Download or clone this repo.
2. Open `index.html` in Chrome or Edge. There is nothing to install.
3. Click **Choose File** and pick a photo.
4. Wait until it says "Your photo is ready".
5. Pick a motion and move the **Depth** slider.
6. If you want text, type a word and move the **Text depth** slider until it sits behind your subject.
7. Click **Save video** and keep the tab open until it says "Video saved".

The first photo needs internet, because the browser downloads the depth model (about 27 MB) and the library that runs it. After that, a photo takes about 11 to 20 seconds on my laptop.

## How It Works

1. [Depth Anything V2 Small](https://github.com/DepthAnything/Depth-Anything-V2) looks at the photo once and makes a depth map, where lighter means closer. It runs in the browser through [Transformers.js](https://github.com/huggingface/transformers.js).
2. A WebGL2 shader reads the photo and the depth map, and moves near and far parts by different amounts.
3. The text is its own layer inside the scene. Anything closer than the text covers it.

| File | What it does |
|------|--------------|
| `index.html` | The page and its controls |
| `style.css`, `controls.css` | The look |
| `sample.js` | Draws the balloon picture you see at the start, and its depth map |
| `shader.js` | The 3D effect and the text layer |
| `setup.js`, `draw.js` | WebGL setup and drawing |
| `app.js` | The five motions |
| `photo.js` | Reads your photo and runs the depth model |
| `words.js` | The text behind the subject |
| `save.js` | Video export |

## How It Was Made

The prompts behind this app were crafted after repeated failures, until a 2B model could build what I wanted. The [`chat`](chat) folder contains those prompts, including the ones that failed.

I worked with the prompts and the code side by side, one small step at a time, and kept notes on where the model hit its limits. After each step the code was analyzed and tested. When something broke, the fix was worked out and tested first, and only then went back to Qwen as a new prompt.

### What Qwen 3.5 2B is good at

- **It is fast.** With the GPU free, most files took about 10 to 20 seconds.
- **It is accurate when the prompt is exact.** Tell it which file to change, what to change and what to write, and it usually gets it right the first time. The harder files needed exact steps, and often exact lines of code.

### Where it fails

- **Repeated fixes in the same chat.** After a few rounds it says "Done" without saving anything. In one test, only 2 of 6 small fixes were saved in a single chat, but all 6 were saved when each one got a new chat.
- **Rewriting a file to fix it.** Asked to change a few things and keep the rest, it often broke parts that already worked. Replacing one exact piece of text worked much better.
- **Long prompts.** One long WebGL prompt kept failing. Split into two short files, it was much easier to get right.
- **Loose wording.** "Set mode to the button's preset" sometimes came out backwards. Giving the exact line fixed it.
- **Code that only looks right.** Some files read fine and still didn't work, so every step had to be run, not just read.

## Known Limits

- The page freezes for a moment while the depth model runs.
- At full depth, edges like hair and fur can look torn or smeared. Around half depth looks cleaner.
- The saved video repeats almost smoothly, but you may notice a small jump where it starts again.
- I have only tested it in Chrome and Edge on Windows.

## Credits

- [Depth Anything V2 Small](https://github.com/DepthAnything/Depth-Anything-V2) for the depth model (Apache 2.0)
- [Transformers.js](https://github.com/huggingface/transformers.js) by Hugging Face (Apache 2.0)
- [ODS](https://github.com/Osmantic/ODS) for running Qwen locally

## License

The code is released under the [MIT License](LICENSE). The depth model and Transformers.js are downloaded separately and keep their own licenses.
