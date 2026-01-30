# 💕 Will You Be My Valentine?

A sweet, interactive Valentine's Day page to ask someone special. Click **Yes** for a surprise, or **No** for funny replies—and watch the Yes button grow as they keep clicking No!

![Valentine's Day](https://img.shields.io/badge/Made%20with-%E2%9D%A4%EF%B8%8F-red) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## ✨ Features

- **"Will you be my Valentine?"** with a cute GIF
- **Yes** button → takes them to a success page with a message and two bears
- **No** button → shows funny replies and makes the Yes button bigger (and moves No aside) so they’re nudged to say yes
- Responsive layout and soft pink gradient background
- No build step—plain HTML, CSS, and JavaScript

---

## 🚀 How to Run

1. **Clone the repo**
   ```bash
   git clone https://github.com/YOUR_USERNAME/valentines-day.git
   cd valentines-day
   ```

2. **Open in the browser**
   - Double-click `index.html`, or  
   - Use a local server (recommended so the Tenor GIF iframe loads reliably):
     ```bash
     npx serve
     ```
     Then open the URL shown (e.g. `http://localhost:3000`).

3. **Or use GitHub Pages**  
   In your repo: **Settings → Pages → Source: Deploy from branch** → choose `main` and `/ (root)` → Save. Your site will be at `https://YOUR_USERNAME.github.io/valentines-day/`.

---

## 📁 Project Structure

```
valentine's day/
├── index.html      # Main page – "Will you be my Valentine?" + Yes/No
├── success.html    # Page shown when they click Yes
├── README.md
├── css/
│   ├── styles.css   # Main page styles
│   └── success.css  # Success page styles
└── js/
    └── script.js    # Button logic (Yes → new page, No → funny messages + resize)
```

---

## 🛠 Built With

- HTML5  
- CSS3 (Flexbox, gradients)  
- Vanilla JavaScript  
- [Tenor](https://tenor.com) (GIF embed)

---

## 📄 License

This project is open source. Use it to make someone smile. 💝

---

*Made with love for Valentine's Day*
