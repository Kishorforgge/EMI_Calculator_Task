# Loan EMI Calculator

A responsive React application that calculates a loan's estimated monthly EMI, total interest, and total amount payable.

## Features

- Inputs for loan amount, annual interest rate, and loan tenure.
- Tenure can be entered in years or months.
- Live calculation as values change.
- Validation for empty, negative, non-numeric, and out-of-range values.
- Handles a 0% interest rate without dividing by zero.
- Responsive layout for desktop and mobile.
- Indian Rupee formatting.

## Tech stack

- React
- Vite
- JavaScript
- CSS

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in the `dist/` directory.

## EMI calculation

For a reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:

- `P` is the principal loan amount.
- `r` is the monthly interest rate (annual rate divided by 12 and 100).
- `n` is the tenure in months.

When the interest rate is 0%, EMI is calculated as `P / n`.

Total interest is calculated as `(EMI × n) − P`.

## Validation rules

- Loan amount must be greater than zero.
- Annual interest rate must be between 0% and 100%.
- Tenure must be a positive whole number.
- Maximum tenure is 50 years or 600 months.

## Notes

This is an estimate based on a fixed interest rate and monthly reducing-balance repayment. Actual EMI may differ due to lender-specific fees, rate changes, rounding, and repayment terms.
