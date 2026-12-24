# FC Online Market Calculator

A lightweight calculator for FC Online's Vietnam (Garena) server. This project provide you :

- `website/` — browser-based market and 11-player salary calculator

## Requirements

- Python 3.10 or newer (for the local website server, CLI, and tests)
- No third-party Python packages
- A modern web browser

Check your Python installation:

```powershell
python --version
```

If `python` is not recognized on Windows, try `py --version` and use `py` in place of `python` below.

## Run the website

From the project root, move into the website folder and start Python's built-in local server:

```powershell
cd "C:\Users\YourUsername\Documents\FC Online Market Calc\website"
python -m http.server 8000 --bind 127.0.0.1
```

Open this address in your browser:

```text
http://127.0.0.1:8000
```

Keep the terminal open while using the site. Press **Ctrl+C** in that terminal to stop the server. No build step or package installation is required.

The site calculates market proceeds, tax, and optional profit/loss. Choose No benefit, VIP, or SVIP, then optionally add a voucher reduction. The squad salary section totals up to 11 player entries.

## Garena tax rules

- Base market tax: 40%
- VIP: reduces the base tax by 30% (effective tax: 28%)
- SVIP: reduces the base tax by 40% (effective tax: 24%)
- Voucher reductions stack with the selected membership reduction, capped at 100% total reduction
- Market tax is rounded down to a whole BP

For example, SVIP plus a 30% voucher gives a 70% total reduction and a 12% effective tax. On a 100,000,000 BP sale, the fee is 12,000,000 BP and the seller receives 88,000,000 BP.
