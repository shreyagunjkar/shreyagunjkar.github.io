# Shreya Gunjkar

I’m an AI and Data Science student in Pune, graduating in 2027. I built Python tools as a Tools Development Intern at NVIDIA and am the first author of an [IEEE paper on low-light face recognition](https://ieeexplore.ieee.org/document/11484101). I’m looking for full-time roles in machine learning and developer tools.

[LinkedIn](https://www.linkedin.com/in/shreya-gunjkar-s995/) · [GitHub](https://github.com/shreyagunjkar) · [Resume](assets/Shreya-Gunjkar-Resume.pdf)

![Shreya Gunjkar, machine learning and developer tools](assets/preview.png)

## Selected projects

**AssetLens** · [Try live search](https://shreyagunjkar-assetlens-demo-wyyro0.streamlit.app/) · [Explore saved results](https://shreyagunjkar.github.io/assetlens/) · [Source code](https://github.com/shreyagunjkar/assetlens)

I built a search engine for 6,599 public 3D models that accepts a text description or reference image. I trained a lightweight OpenCLIP adapter in PyTorch and used FAISS for exact search. Across 200 local requests per input type after warmup, the API’s 95th percentile latency was 13.38 ms for text and 20.08 ms for images.

**Low-light face recognition** · First author, [IEEE ETFI 2026](https://ieeexplore.ieee.org/document/11484101) · [Source code](https://github.com/shreyagunjkar/face-recognition-in-low-light-conditions)

I built a real-time interface for recognizing faces in dim lighting. I compared a fine-tuned MobileNetV2 model with a hybrid CNN using the same image enhancement pipeline.

The draggable comparison uses a crop from the [public project screenshot](https://github.com/shreyagunjkar/face-recognition-in-low-light-conditions/blob/main/result_lowlight.jpeg). I applied the enhancement steps from [the real-time code](https://github.com/shreyagunjkar/face-recognition-in-low-light-conditions/blob/main/realtime_recognition.py) up to denoising. The input is a 186 × 186 crop starting at pixel (315, 193). The processing sequence is grayscale conversion, CLAHE (clip limit 3, 8 × 8 grid), adaptive gamma (1.6 for this crop), then non-local means denoising (10, 7, 21). The site displays the saved outputs without accessing a camera.

**Aviation safety dashboard** · ESP32 and Processing

I brought four sensor readings into one dashboard and added a landing gear check to an aircraft model. The browser demo recreates the dashboard with simulated readings. My [Power BI accident analysis](https://github.com/shreyagunjkar/Airline_Safety_dashboard) is a separate project that explores historical data by country, year and season.

<details>
<summary>Local preview and GitHub Pages setup</summary>

## Preview

Open `index.html` directly or run `python3 -m http.server 8000` from this directory and visit <http://localhost:8000>. The site uses plain HTML, CSS and JavaScript. Fonts, icons, illustrations and project images are local.

## Publish

1. Create the public repository `shreyagunjkar.github.io` on GitHub or use the existing repository after reviewing its contents.
2. Push the local `main` branch or upload the files from the extracted ZIP to the repository root, keeping `assets/` intact. Include `robots.txt`, `sitemap.xml` and `.nojekyll`.
3. In **Settings → Pages**, select **Deploy from a branch**, then **main** and **/ (root)**. Save the settings.
4. Once deployment finishes, check [the portfolio](https://shreyagunjkar.github.io/) and the [share image](https://shreyagunjkar.github.io/assets/preview.png). Add the portfolio URL to your GitHub profile’s Website field.

The canonical URL, social metadata, Person structured data, robots file and sitemap use `https://shreyagunjkar.github.io/`. If the site moves, update this URL in `index.html`, `robots.txt`, `sitemap.xml` and this README.

## Assets

- The public resume in `assets/` omits the phone number. Email, GitHub and LinkedIn remain public.
- The cover art and desk illustration were generated for this site. The comparison frames come from the linked vision project.
- DM Sans, Fraunces and Caveat are served from `assets/fonts/` with their respective SIL Open Font Licenses.
- Local drafts and browser checks in `preview/` are excluded from Git and the upload ZIP.

</details>
