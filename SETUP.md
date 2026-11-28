# The Quarter-End: setup (about 10 minutes, once)

This game needs its **own** Google Sheet and Apps Script, separate from the lease game.

## 1. Google Sheet + Apps Script

1. Create a new, empty Google Sheet (e.g. "Quarter-End – FSA").
2. **Extensions → Apps Script**. Replace everything in `Code.gs` with the `Code.gs` file you were sent (one file, nothing else).
3. Save. Choose **setup** in the function dropdown and click **Run**. Approve the permissions (Advanced → Go to project → Allow).
4. In the Sheet's **Config** tab, set your PIN in cell **B2**.
5. **Deploy → New deployment → Web app**: Execute as **Me**, Who has access **Anyone**. Copy the URL ending in `/exec` and send it to Claude (or paste it into `assets/config.js` yourself).

## 2. Links

- Students: `https://prince2791.github.io/Quarter-End/`
- Host: `https://prince2791.github.io/Quarter-End/host.html` (enter your PIN once)

GitHub Pages must be on: repository **Settings → Pages → Deploy from a branch → main / (root)**.

## 3. Before class

Join from two devices (one becomes management, the other an analyst), open quarter 1, submit a decision, publish Q1, rate the company, then **Reset game**.

## Running 90 minutes

| Clock | Host button | What happens |
|---|---|---|
| 0–10 | (lobby) | Teams join, read their brief |
| 10–18 | **Open quarter 1** · 8 min | Management chooses Q1 actions; analysts study Q0 statements |
| 18–26 | **Publish Q1 · open Q2** · 8 min | Q1 statements published; analysts rate; management chooses Q2 |
| 26–34 | **Publish Q2 · open Q3** · 8 min | Same for Q2 |
| 34–52 | **Publish Q3 · forensic desk** · 18 min | Everyone analyses one company: triangle questions, cash conversion, DSRI, accruals, cash yield, verdict. Analysts can still change ratings |
| 52–90 | **Show results** | Reveal of every company's real decisions; debrief from the host page |

Teams that don't submit a quarter report honestly by default.
