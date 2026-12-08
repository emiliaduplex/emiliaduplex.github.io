# EmiliaDuplex demo

Browse [the demo](https://emiliaduplex.github.io/) or open its HTML locally. To enable channel solo, run `python3 -m http.server 8840 --bind 127.0.0.1` in this directory and open [the local preview](http://127.0.0.1:8840/). Audio files are stereo, with the user on the left and assistant on the right.

The [dataset card](https://huggingface.co/datasets/AmphionLive/EmiliaDuplex) gives the corpus access and terms. The backchannel example uses a synthesized listener variant from the corpus. The background example uses a clean corpus session with synthesized overlays assembled for the demo.

GitHub Pages serves the root of `main`. The site uses the checked-in data and audio files and needs no build step.
