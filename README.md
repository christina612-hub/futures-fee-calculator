# Futures Fee Calculator

Estimate the total commission for a closed futures position in CNY. This single
HTML file has a Simplified Chinese interface and works offline. No login, build
step, external scripts, market data feeds or analytics are required.

## Quick start

Download and open `index.html` in a modern browser with BigInt support.
Replace the fictional example with the terms on your broker's fee schedule.
The breakdown updates as you type. Click 恢复示例 to restore the example.

| Input | Meaning |
| --- | --- |
| 开仓价 / 平仓价 | Entry / exit price |
| 合约乘数 | Contract multiplier |
| 平今手数 / 平昨手数 | Contracts closed from today's / previous trading days' positions |
| 开仓 / 平今 / 平昨 | Opening / same-day closing / overnight closing fees |
| 元 / 手 | Fixed CNY per contract |
| 万分之 | Rate per 10,000 of turnover. Enter 1 for 0.01% |

For each category the fee is
`contracts × (fixed + price × multiplier × rate / 10000)`.
Use the combined applicable exchange and broker charge. Set unused components
to zero. Both components are added if supplied. Opening quantity equals the
sum of both closing quantities.

## Worked example

With multiplier 10, open three contracts at 3,500 and close at 3,520.
All fixed charges are zero. Opening at 1 basis point costs CNY 10.50.
Closing two same-day contracts at 2 basis points costs CNY 14.08.
Closing one overnight contract at 1 basis point costs CNY 3.52.
Total estimated commission is **CNY 28.10**.

## Scope and precision

Use separate calculations for different entry prices, exit prices or opening
rates. The tool assumes positive prices and multiplier, whole nonnegative
quantities and nonnegative fees. Inputs support 12 integer and 6 fractional
digits. Integer arithmetic rounds each category half up to cents before
summing. Per-fill rounding, minimum fees, rebates and special day-trading
rules may change the result. Use your settlement statement for reconciliation.
The tool does not calculate P&L, slippage or margin.

## Development

Run `node test.cjs` with Node.js 18+ to test the calculation code embedded in
the page. No packages are needed. For bug reports, include synthetic inputs
and expected amounts, keeping account information and statements private.

MIT licensed. See [LICENSE](LICENSE).
