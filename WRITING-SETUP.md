# Winner IELTS – Writing exam: setup (about 10 minutes, once)

You do the Google steps from YOUR Google account. Nothing here needs coding.

## Part A – Put the exam "brain" into your Google Sheet
1. Open your existing Google Sheet (the one whose ID ends `…osef3z0`). Keep using that sheet. Do not make a new one.
2. Click **Extensions → Apps Script**. A code editor opens.
3. Delete everything in the editor. Open the file **Code.gs** from this folder, copy ALL of it, paste it in. Press **Save** (disk icon).
4. Set your teacher key (the password for the teacher page):
   - Left side, click the **gear icon (Project Settings)** → scroll to **Script properties** → **Add script property**.
   - Property: `ADMIN_KEY`   Value: a long password you invent (for example 4 random words). Save.
5. Create the two work tabs and the automatic "collect unfinished exams" timer:
   - Back in the editor (the `<>` icon), at the top choose the function **setupTrigger** and press **Run**.
   - Google asks for permission: **Review permissions** → choose your account → **Advanced** → **Go to project (unsafe)** → **Allow**. (It is your own script, so this is normal.)
   - Two new tabs appear in your Sheet: **Writing Submissions** and **Writing Sessions**.
6. Publish it:
   - Click **Deploy → New deployment** → gear icon → **Web app**.
   - **Execute as: Me**.   **Who has access: Anyone**.
   - Click **Deploy** and **copy the Web app URL** (starts with `https://script.google.com/macros/s/…/exec`).

## Part B – Connect the website
7. Open **writing-config.js** in a text editor. Replace `PASTE_YOUR_WEB_APP_URL_HERE` with the URL you copied. Save.
8. Put ALL these files in your website folder (next to your other pages) and upload to Netlify as usual:
   `writing-partial.html, writing-exam.html, writing-results.html, writing-admin.html, writing.css, writing-common.js, writing-config.js, writing-tests.js, writing-chart-1.svg`
   (Do NOT upload Code.gs or this guide.)
9. In your **Partial Test** page (partial-skills.html), copy one existing card and make its link go to `writing-partial.html`.

## Part C – Try it yourself first
10. Open `writing-partial.html` → **Start test**, enter a made-up name and phone, write a few words, press **Submit Examination**. A new row appears in the **Writing Submissions** tab.
11. Open `writing-admin.html`, enter your ADMIN_KEY. You see the submission, can add a band score and feedback, tick **Release**, and the student then sees it under **My writing**.
12. Delete the test rows from the Sheet.

## Everyday use
- Students: Partial Test → Writing → Start test. They can close the browser and come back; the clock keeps running on Google's side and the exam is submitted automatically at 60:00.
- You: `writing-admin.html` (do not link it publicly). It has an **Open Google Sheet** button, **Export CSV**, and the feedback form.
- Add a test: copy a block in **writing-tests.js**, change the id, title and questions, and put the Task 1 picture file in the folder.
- If you change Code.gs later: Deploy → Manage deployments → pencil → Version: **New version** → Deploy (the URL stays the same).

## Important to know
- Students are identified by **name + phone/email** (no passwords). A student only sees work when both match what they used in the exam. This is simple, not bank-level security. Do not use it for high-stakes official exams.
- Only the Apps Script has access to the Sheet. No Google keys are in the website files. The teacher key is checked only inside the script.
- Anyone who can open the Sheet can read student answers. Share the Sheet only with people you trust.
- Google limits: about 6 minutes per script run and a daily request quota. A class of 30–50 students is fine.
