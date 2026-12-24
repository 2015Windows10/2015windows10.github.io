# FC Online Market Calculator

A lightweight calculator for FC Online's Vietnam (Garena) server. This project is split into two independent parts:

- `website/` — browser-based market and 11-player salary calculator
- `python/` — command-line calculator and its tests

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

## Run the command-line calculator

Open a new terminal at the project root, then enter the Python folder:

```powershell
cd "C:\Users\YourUsername\Documents\FC Online Market Calc\python"
```

Start the guided CLI:

```powershell
python fc_online_calc.py
```

Or calculate directly. The CLI currently supports SVIP and vouchers:

```powershell
python fc_online_calc.py market 100000000 --svip --voucher 30 --buy-price 65000000
```

Calculate salaries by passing `--salary` exactly 11 times:

```powershell
python fc_online_calc.py salary --salary 20 --salary 22 --salary 18 --salary 25 --salary 21 --salary 19 --salary 23 --salary 20 --salary 24 --salary 18 --salary 22
```

## Run tests

From the `python/` folder:

```powershell
python -m unittest -v
```
