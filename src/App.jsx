
import React, { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function calculateEmi(principal, annualRate, tenureMonths) {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    return principal / tenureMonths;
  }

  const denominator =
    -Math.expm1(-tenureMonths * Math.log1p(monthlyRate));

  return (principal * monthlyRate) / denominator;
}
function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("9.5");
  const [tenure, setTenure] = useState("5");
  const [tenureUnit, setTenureUnit] = useState("years");

  // Input validation
  const errors = useMemo(() => {
    const next = {};
    const principal = Number(amount);
    const interest = Number(rate);
    const duration = Number(tenure);

    if (
      amount.trim() === "" ||
      !Number.isFinite(principal) ||
      principal <= 0
    ) {
      next.amount = "Enter a loan amount greater than ₹0.";
    }

    if (
      rate.trim() === "" ||
      !Number.isFinite(interest) ||
      interest < 0 ||
      interest > 100
    ) {
      next.rate = "Enter an annual rate between 0% and 100%.";
    }

    if (
      tenure.trim() === "" ||
      !Number.isInteger(duration) ||
      duration <= 0
    ) {
      next.tenure = "Enter a whole number greater than 0.";
    } else if (tenureUnit === "years" && duration > 50) {
      next.tenure = "Tenure cannot exceed 50 years.";
    } else if (tenureUnit === "months" && duration > 600) {
      next.tenure = "Tenure cannot exceed 600 months.";
    }

    return next;
  }, [amount, rate, tenure, tenureUnit]);

  // EMI calculation
  const result = useMemo(() => {
    if (Object.keys(errors).length > 0) return null;

    const principal = Number(amount);
    const annualRate = Number(rate);

    const months =
      Number(tenure) * (tenureUnit === "years" ? 12 : 1);

    const emi = calculateEmi(principal, annualRate, months);
    const totalPayment = emi * months;

    return {
      emi,
      totalPayment,
      totalInterest: totalPayment - principal,
      months,
    };
  }, [amount, rate, tenure, tenureUnit, errors]);

  // Monthly amortization schedule
  const schedule = useMemo(() => {
    if (!result) return [];

    const principal = Number(amount);
    const monthlyRate = Number(rate) / 12 / 100;

    let balance = principal;

    return Array.from({ length: result.months }, (_, index) => {
      const interest = balance * monthlyRate;

      const principalPaid =
        index === result.months - 1
          ? balance
          : Math.min(balance, result.emi - interest);

      const monthlyPayment = principalPaid + interest;

      balance = Math.max(0, balance - principalPaid);

      return {
        month: index + 1,
        emi: monthlyPayment,
        principal: principalPaid,
        interest,
        balance,
      };
    });
  }, [result, amount, rate]);

  // Group monthly repayments into yearly totals
  const yearlyBreakdown = useMemo(() => {
    if (!schedule.length) return [];

    const years = [];

    for (let i = 0; i < schedule.length; i += 12) {
      const rows = schedule.slice(i, i + 12);

      const principal = rows.reduce(
        (sum, row) => sum + row.principal,
        0
      );

      const interest = rows.reduce(
        (sum, row) => sum + row.interest,
        0
      );

      years.push({
        year: Math.floor(i / 12) + 1,
        principal,
        interest,
        total: principal + interest,
      });
    }

    return years;
  }, [schedule]);

  const maxYearTotal = Math.max(
    ...yearlyBreakdown.map((year) => year.total),
    1
  );

  const updateNumber = (setter) => (event) => {
    setter(event.target.value);
  };

  return (
    <main className="page-shell">
      {/* Header */}
      <header className="topbar">
        <a className="brand" href="/" aria-label="LoanWise home">
          <span className="brand-mark">₹</span>
          <span>LoanWise</span>
        </a>

        <span className="topbar-note">
          Simple loan planning
        </span>
      </header>

      {/* Introduction */}
      <section className="intro">
        <p className="eyebrow">PLAN WITH CLARITY</p>

        <h1>Loan EMI Calculator</h1>

        <p className="subtitle">
          Estimate your monthly payment and understand the total cost
          of your loan.
        </p>
      </section>

      {/* EMI Calculator */}
      <section className="calculator" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <div className="panel-heading">
            <div>
              <h2>Loan details</h2>
              <p>Adjust the values to calculate your EMI.</p>
            </div>

            <span className="step-chip">01 / DETAILS</span>
          </div>

          {/* Loan Amount */}
          <div className="field">
            <label htmlFor="amount">Loan amount</label>

            <div className={`input-wrap ${errors.amount ? "has-error" : ""}`}>
              <span className="prefix">₹</span>

              <input
                id="amount"
                type="number"
                min="1"
                step="1000"
                inputMode="decimal"
                value={amount}
                onChange={updateNumber(setAmount)}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={
                  errors.amount ? "amount-error" : "amount-help"
                }
              />
            </div>

            {errors.amount ? (
              <small className="error" id="amount-error">
                {errors.amount}
              </small>
            ) : (
              <small className="hint" id="amount-help">
                Enter the amount you plan to borrow.
              </small>
            )}
          </div>

          {/* Interest Rate */}
          <div className="field">
            <label htmlFor="rate">Interest rate (per year)</label>

            <div className={`input-wrap ${errors.rate ? "has-error" : ""}`}>
              <input
                id="rate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                inputMode="decimal"
                value={rate}
                onChange={updateNumber(setRate)}
                aria-invalid={Boolean(errors.rate)}
                aria-describedby={
                  errors.rate ? "rate-error" : "rate-help"
                }
              />

              <span className="suffix">%</span>
            </div>

            {errors.rate ? (
              <small className="error" id="rate-error">
                {errors.rate}
              </small>
            ) : (
              <small className="hint" id="rate-help">
                Use the annual interest rate offered by your lender.
              </small>
            )}
          </div>

          {/* Loan Tenure */}
          <div className="field">
            <label htmlFor="tenure">Loan tenure</label>

            <div
              className={`input-wrap tenure-wrap ${
                errors.tenure ? "has-error" : ""
              }`}
            >
              <input
                id="tenure"
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                value={tenure}
                onChange={updateNumber(setTenure)}
                aria-invalid={Boolean(errors.tenure)}
                aria-describedby={
                  errors.tenure ? "tenure-error" : "tenure-help"
                }
              />

              <select
                aria-label="Tenure unit"
                value={tenureUnit}
                onChange={(event) => setTenureUnit(event.target.value)}
              >
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            </div>

            {errors.tenure ? (
              <small className="error" id="tenure-error">
                {errors.tenure}
              </small>
            ) : (
              <small className="hint" id="tenure-help">
                Choose a whole number of years or months.
              </small>
            )}
          </div>

          {/* Formula Note */}
          <div className="formula-note">
            <span className="info-icon">i</span>

            <p>
              EMI is calculated using the reducing-balance method.
              Actual lender terms may vary.
            </p>
          </div>
        </div>

        {/* EMI Results */}
        <aside
          className="result-panel"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="result-top">
            <span className="result-label">
              YOUR ESTIMATED MONTHLY EMI
            </span>

            <span className="result-icon">↗</span>
          </div>

          {result ? (
            <>
              <div className="emi-value">
                {currency.format(result.emi)}
              </div>

              <p className="result-caption">
                For {result.months.toLocaleString("en-IN")} monthly payments
              </p>

              <div className="result-divider" />

              <div className="result-row">
                <span>Total interest</span>

                <strong>
                  {currency.format(result.totalInterest)}
                </strong>
              </div>

              <div className="result-row">
                <span>Total amount payable</span>

                <strong>
                  {currency.format(result.totalPayment)}
                </strong>
              </div>

              <div className="breakdown">
                <div className="breakdown-labels">
                  <span>
                    <i className="dot principal-dot" /> Principal
                  </span>

                  <strong>
                    {(
                      (Number(amount) / result.totalPayment) *
                      100
                    ).toFixed(1)}
                    %
                  </strong>
                </div>

                <div className="bar">
                  <span
                    className="principal-bar"
                    style={{
                      width: `${
                        (Number(amount) / result.totalPayment) * 100
                      }%`,
                    }}
                  />
                </div>

                <div className="breakdown-labels secondary-labels">
                  <span>
                    <i className="dot interest-dot" /> Interest
                  </span>

                  <strong>
                    {(
                      (result.totalInterest / result.totalPayment) *
                      100
                    ).toFixed(1)}
                    %
                  </strong>
                </div>
              </div>
            </>
          ) : (
            <div className="empty-result">
              <span className="empty-symbol">—</span>

              <strong>Enter valid loan details</strong>

              <p>Your EMI and total interest will appear here.</p>
            </div>
          )}

          <p className="disclaimer">
            This calculator provides an estimate, not a loan offer
            or financial advice.
          </p>
        </aside>
      </section>

      {/* Amortization Schedule */}
      {result && (
        <section className="schedule-section">
          <div className="schedule-heading">
            <div>
              <p className="eyebrow">PAYMENT BREAKDOWN</p>

              <h2>Amortization Schedule</h2>

              <p>
                See how your loan balance decreases with every EMI.
              </p>
            </div>

            <span className="step-chip">
              {result.months} MONTHS
            </span>
          </div>

          <div className="schedule-table-wrapper">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>EMI</th>
                  <th>Principal</th>
                  <th>Interest</th>
                  <th>Remaining balance</th>
                </tr>
              </thead>

              <tbody>
                {schedule.map((row) => (
                  <tr key={row.month}>
                    <td>{row.month}</td>
                    <td>{currency.format(row.emi)}</td>
                    <td>{currency.format(row.principal)}</td>
                    <td>{currency.format(row.interest)}</td>
                    <td>{currency.format(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Year-wise Repayment Chart */}
      {result && (
        <section className="chart-section">
          <div className="chart-heading">
            <div>
              <p className="eyebrow">VISUAL ANALYSIS</p>

              <h2>Year-wise Repayment</h2>

              <p>
                Compare principal repayment and interest paid each year.
              </p>
            </div>
          </div>

          <div className="chart-legend">
            <span>
              <i className="legend-dot principal-dot" />
              Principal
            </span>

            <span>
              <i className="legend-dot interest-dot" />
              Interest
            </span>
          </div>

          <div className="yearly-chart">
            {yearlyBreakdown.map((year) => {
              const barHeight =
                (year.total / maxYearTotal) * 180;

              const principalHeight =
                (year.principal / year.total) * 100;

              const interestHeight =
                (year.interest / year.total) * 100;

              return (
                <div className="year-column" key={year.year}>
                  <strong className="year-total">
                    {currency.format(year.total)}
                  </strong>

                  <div
                    className="year-bar"
                    style={{ height: `${barHeight}px` }}
                    title={`Year ${year.year}: Principal ${currency.format(
                      year.principal
                    )}, Interest ${currency.format(year.interest)}`}
                  >
                    <div
                      className="year-interest"
                      style={{ height: `${interestHeight}%` }}
                    />

                    <div
                      className="year-principal"
                      style={{ height: `${principalHeight}%` }}
                    />
                  </div>

                  <span className="year-label">
                    Year {year.year}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <span>LoanWise · EMI estimation tool</span>

        <span>Made for clear financial decisions</span>
      </footer>
    </main>
  );
}

export default App;
