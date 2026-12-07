# Loan EMI Calculator

A responsive loan EMI calculator built using React that helps users estimate monthly repayments, total interest, and total payment.

## Features

- Calculate monthly EMI using loan amount, annual interest rate, and tenure.
- Support for tenure in months or years.
- Input validation for invalid values.
- Handles zero-interest calculations.
- Displays monthly EMI, total interest, and total repayment.
- Monthly amortization schedule with principal, interest, and remaining balance.
- Year-wise repayment breakdown chart.
- Responsive layout for desktop and mobile.
- Indian Rupee currency formatting.

## Tech Stack

- React
- JavaScript
- Vite
- CSS

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Kishorforgge/EMI_Calculator_Task.git
```

Navigate into the project:

```bash
cd EMI_Calculator_Task
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## EMI Formula

For a reducing-balance loan:

**EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)**

Where:

- P = Principal loan amount
- r = Monthly interest rate
- n = Tenure in months

For zero interest:

**EMI = Principal / Tenure**

## Validation Rules

- Loan amount must be greater than zero.
- Annual interest rate must be between 0% and 100%.
- Tenure must be a positive whole number.
- Maximum tenure is 50 years or 600 months.

## Note

This calculator provides an estimate based on a fixed interest rate and monthly reducing-balance repayment. Actual EMI may vary depending on lender-specific terms and charges.

## Purpose

Developed as a frontend sample task to demonstrate React fundamentals, financial calculations, input validation, and data visualization.