KamyabiHub - Hosting Guide
=========================
Files:
 index.html            -> poori website/app (yehi main file hai)
 manifest.json, sw.js, icon.svg -> mobile par "Install app" aur offline chalne ke liye
 netlify/functions/ask.js, netlify.toml -> AI features ke liye (optional)

A) Bina AI (free, 2 minute): kisi bhi hosting par saari files upload karein
   - Netlify Drop (app.netlify.com/drop): poora "site" folder drag & drop
   - GitHub Pages / Cloudflare Pages: files repo mein daal kar Pages on karein
   Syllabus, pairing, solved questions, past paper links, date sheet sab chalenge.

B) AI ke saath (Netlify): site ko Netlify par deploy karein (GitHub se connect),
   phir Site settings > Environment variables mein ANTHROPIC_API_KEY daalein
   (key console.anthropic.com se). Key kabhi index.html mein na likhein.
   Note: AI ki har request ka paisa lagta hai; hazaron students ke liye
   spending limit zaroor set karein. ask.js mein basic rate limit pehle se hai.

Zaroori: date sheet "expected" hai; asal date sheet/pairing board ki official site se confirm karein.

Naye sections: Study Plan, Pairing Scheme (khud bharein), Test (tick kiye chapters se MCQ test; AI chahiye), YouTube lecture links.

Lecture videos: lectures.json mein key (jaise 9Physics-0 = 9th, Physics, pehla chapter) ke saamne YouTube link likhein; Study tab mein chapter ke 🎬 Lecture button par video usi page mein chalegi. Student apna link bhi paste kar sakta hai.
Pairing: Pairing tab se AI andaza banta hai (official nahi); Study Plan us se mutabiq banta hai.

Statistics ab Inter mein alag subject hai (ICS aur General Science) — Part 1 aur Part 2 chapters, key jaise 11Statistics-0.

About tab: website ka maqsad aur developer ki maloomat (Rao Ali Imran, raoalvin110@gmail.com).

SEO: index.html, robots.txt aur sitemap.xml mein https://YOUR-SITE.netlify.app ko apne asal domain se replace karein (find & replace), phir Google Search Console mein sitemap.xml submit karein.
Nav bar: mouse wheel, drag, ya keyboard (Left/Right/Home/End) se scroll hota hai.

--- KamyabiHub (naya naam) ---
Naye features: Login/Guest popup (naam, class, group, 9th/11th ke marks, target %), 📅 Schedule tab (marks + exam date + target category: Pass/60/70/80/90/95 ke mutabiq), 📖 Books tab (books.json mein PDF links), 📝 Notes button (AI se textbook-order notes), video auto-pick (netlify/functions/yt.js, YOUTUBE_API_KEY chahiye), SEO: har class+subject ka alag page (class-9-physics-pctb-syllabus.html wagera) aur sitemap.xml.
SEO ke liye https://YOUR-SITE.netlify.app ko apne asal domain se replace karein (sab .html, sitemap.xml, robots.txt mein), phir Google Search Console mein sitemap submit karein.
Note: Login sirf device par save hota hai (localStorage), server account nahi.
