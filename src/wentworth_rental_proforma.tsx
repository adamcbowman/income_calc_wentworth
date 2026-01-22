import React, { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Home, Users, Wrench } from 'lucide-react';
import './wentworth_rental_proforma.css';

const WentworthProForma = () => {
  // Purchase & Financing
  const [purchasePrice, setPurchasePrice] = useState(300000);
  // Down payment is always 20% of purchase price
  const downPayment = Math.round(purchasePrice * 0.2);
  const [interestRate, setInterestRate] = useState(5.5);
  const [amortization, setAmortization] = useState(25);
  // Renovation
  const [renovationCost, setRenovationCost] = useState(25000);
  // Operating Costs (Annual)
  const [propertyTax, setPropertyTax] = useState(3500);
  const [insurance, setInsurance] = useState(2500);
  const [utilities, setUtilities] = useState(4800);
  const [maintenance, setMaintenance] = useState(3000);
  const [cleaningCostPerTurnover, setCleaningCostPerTurnover] = useState(20);
  // Rental Income Assumptions
  const [winterNightlyRate, setWinterNightlyRate] = useState(110);
  const [summerNightlyRate, setSummerNightlyRate] = useState(100);
  const [offseasonNightlyRate, setOffseasonNightlyRate] = useState(85);
  const [winterOccupancy, setWinterOccupancy] = useState(25);
  const [summerOccupancy, setSummerOccupancy] = useState(15);
  const [offseasonOccupancy, setOffseasonOccupancy] = useState(5);
  // RV Camper Hookup Site (summer + fall only)
  const [rvNightlyRate, setRvNightlyRate] = useState(40);
  const [rvOccupancy, setRvOccupancy] = useState(10); //
  // Season breakdown (days per year)
  const winterDays = 120; // Dec-Mar (4 months)
  const summerDays = 120; // Jun-Sep (4 months)
  const offseasonDays = 125; // Rest of year
  const summerFallDays = summerDays + offseasonDays; // Jun-Sep + rest of year
  const rvNights = summerFallDays * (rvOccupancy / 100);
  const rvIncome = rvNights * rvNightlyRate;
  // Calculations
  const loanAmount = purchasePrice - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const numPayments = amortization * 12;
  const monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
  const annualMortgage = monthlyPayment * 12;
  // 2 rooms available for rent
  const rooms = 2;
  // Rental nights per season (2 rooms)
  const winterNights = (winterDays * (winterOccupancy / 100) * rooms);
  const summerNights = (summerDays * (summerOccupancy / 100) * rooms);
  const offseasonNights = (offseasonDays * (offseasonOccupancy / 100) * rooms);
  // Gross rental income
  const winterIncome = winterNights * winterNightlyRate;
  const summerIncome = summerNights * summerNightlyRate;
  const offseasonIncome = offseasonNights * offseasonNightlyRate;
  const grossRentalIncome = winterIncome + summerIncome + offseasonIncome + rvIncome;
  // Platform fees (3% Airbnb host fee)
  const platformFees = grossRentalIncome * 0.03;
  const netRentalIncome = grossRentalIncome - platformFees;
  // Cleaning costs
  const totalNights = winterNights + summerNights + offseasonNights;
  const cleaningCosts = totalNights * cleaningCostPerTurnover;
  // Total operating expenses
  const totalOperatingExpenses = propertyTax + insurance + utilities + maintenance + cleaningCosts;
  // Net Operating Income (before mortgage)
  const noi = netRentalIncome - totalOperatingExpenses;
  // Cash flow (after mortgage)
  const annualCashFlow = noi - annualMortgage;
  const monthlyCashFlow = annualCashFlow / 12;
  // Total cash needed upfront
  const totalUpfront = downPayment + renovationCost;
  // Cash on cash return
  const cashOnCashReturn = (annualCashFlow / totalUpfront) * 100;
  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  // Owner's net out-of-pocket cost after rental income
  const ownerAnnualCost = annualMortgage + totalOperatingExpenses - netRentalIncome;
  const ownerMonthlyCost = ownerAnnualCost / 12;

  return (
    <>
      <div className="proforma-container">
        {/* Summary Section */}
        <div className="proforma-section">
          <h1 className="proforma-title">540 Highway 246, Wentworth</h1>
          <p className="proforma-subtitle">Short-Term Rental Financial Analysis</p>
          <div className="proforma-summary">
            <div className="proforma-card">
              <div className="proforma-card-title">Total Upfront Investment <DollarSign /></div>
              <div className="proforma-card-value">{formatCurrency(totalUpfront)}</div>
              <div className="proforma-note">Down payment + renovations</div>
            </div>
            <div className="proforma-card">
              <div className="proforma-card-title">Annual Mortgage</div>
              <div className="proforma-card-value">{formatCurrency(annualMortgage)}</div>
            </div>
            <div className="proforma-card">
              <div className="proforma-card-title">Annual Operating Expenses</div>
              <div className="proforma-card-value">{formatCurrency(totalOperatingExpenses)}</div>
            </div>
            <div className="proforma-card">
              <div className="proforma-card-title">Net Rental Income</div>
              <div className="proforma-card-value">{formatCurrency(netRentalIncome)}</div>
            </div>
            <div className={`proforma-card ${ownerAnnualCost >= 0 ? 'proforma-card-red' : 'proforma-card-green'}`}> 
              <div className="proforma-card-title">Owner's Net Annual Cost</div>
              <div className="proforma-card-value">{formatCurrency(ownerAnnualCost)}</div>
              <div className="proforma-note">{formatCurrency(ownerMonthlyCost)}/month out-of-pocket</div>
            </div>
          </div>
        </div>
        {/* Purchase & Financing Section */}
        <div className="proforma-section">
          <div className="proforma-title" style={{display:'flex',alignItems:'center',fontSize:'1.25rem'}}>
            <Home style={{marginRight:'0.5rem'}} /> Purchase & Financing
          </div>
          <div className="proforma-grid">
            <div>
              <label className="proforma-label">Purchase Price</label>
              <input type="number" value={purchasePrice} onChange={e => setPurchasePrice(Number(e.target.value))} className="proforma-input" />
            </div>
            <div>
              <label className="proforma-label">Down Payment (20%)</label>
              <input type="number" value={downPayment} disabled className="proforma-input" />
            </div>
            <div>
              <label className="proforma-label">Interest Rate (%)</label>
              <input type="number" step="0.1" value={interestRate} onChange={e => setInterestRate(Number(e.target.value))} className="proforma-input" />
            </div>
            <div>
              <label className="proforma-label">Amortization (years)</label>
              <input type="number" value={amortization} onChange={e => setAmortization(Number(e.target.value))} className="proforma-input" />
            </div>
          </div>
          <div className="proforma-summary" style={{marginTop:'1.5rem',background:'#f1f5f9',borderRadius:'8px',padding:'1rem',display:'block'}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:'0.5rem'}}>
              <span style={{color:'#334155'}}>Loan Amount:</span>
              <span style={{fontWeight:'600'}}>{formatCurrency(loanAmount)}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between'}}>
              <span style={{color:'#334155'}}>Monthly Mortgage Payment:</span>
              <span style={{fontWeight:'600'}}>{formatCurrency(monthlyPayment)}</span>
            </div>
          </div>
        </div>
        {/* Renovation Section */}
        <div className="proforma-section">
          <div className="proforma-title" style={{display:'flex',alignItems:'center',fontSize:'1.25rem'}}>
            <Wrench style={{marginRight:'0.5rem'}} /> Renovation Budget
          </div>
          <div>
            <label className="proforma-label">Total Renovation Cost (separate entry + half bath + furnishing)</label>
            <input type="number" value={renovationCost} onChange={e => setRenovationCost(Number(e.target.value))} className="proforma-input" />
            <p className="proforma-note">Typical range: $20k-35k depending on complexity</p>
          </div>
        </div>
        {/* Rental Income Section */}
        <div className="proforma-section">
          <div className="proforma-title" style={{display:'flex',alignItems:'center',fontSize:'1.25rem'}}>
            <Users style={{marginRight:'0.5rem'}} /> Rental Income (2 Rooms + RV Site)
          </div>
          <div className="proforma-grid">
            <div>
              <label className="proforma-label">Winter Nightly Rate</label>
              <input type="number" value={winterNightlyRate} onChange={e => setWinterNightlyRate(Number(e.target.value))} className="proforma-input" />
              <label className="proforma-label">Winter Occupancy %</label>
              <input type="number" value={winterOccupancy} onChange={e => setWinterOccupancy(Number(e.target.value))} className="proforma-input" />
              <p className="proforma-note">{winterNights.toFixed(0)} room-nights × {formatCurrency(winterNightlyRate)} = {formatCurrency(winterIncome)}</p>
            </div>
            <div>
              <label className="proforma-label">Summer Nightly Rate</label>
              <input type="number" value={summerNightlyRate} onChange={e => setSummerNightlyRate(Number(e.target.value))} className="proforma-input" />
              <label className="proforma-label">Summer Occupancy %</label>
              <input type="number" value={summerOccupancy} onChange={e => setSummerOccupancy(Number(e.target.value))} className="proforma-input" />
              <p className="proforma-note">{summerNights.toFixed(0)} room-nights × {formatCurrency(summerNightlyRate)} = {formatCurrency(summerIncome)}</p>
            </div>
            <div>
              <label className="proforma-label">Offseason Nightly Rate</label>
              <input type="number" value={offseasonNightlyRate} onChange={e => setOffseasonNightlyRate(Number(e.target.value))} className="proforma-input" />
              <label className="proforma-label">Offseason Occupancy %</label>
              <input type="number" value={offseasonOccupancy} onChange={e => setOffseasonOccupancy(Number(e.target.value))} className="proforma-input" />
              <p className="proforma-note">{offseasonNights.toFixed(0)} room-nights × {formatCurrency(offseasonNightlyRate)} = {formatCurrency(offseasonIncome)}</p>
            </div>
            <div>
              <label className="proforma-label">RV Site Nightly Rate</label>
              <input type="number" value={rvNightlyRate} onChange={e => setRvNightlyRate(Number(e.target.value))} className="proforma-input" />
              <label className="proforma-label">RV Site Occupancy %</label>
              <input type="number" value={rvOccupancy} onChange={e => setRvOccupancy(Number(e.target.value))} className="proforma-input" />
              <p className="proforma-note">{rvNights.toFixed(0)} nights (summer+fall) × {formatCurrency(rvNightlyRate)} = {formatCurrency(rvIncome)}</p>
            </div>
          </div>
          <div className="proforma-summary" style={{marginTop:'1.5rem',background:'#f0fdf4',borderRadius:'8px',padding:'1rem',display:'block'}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:'0.5rem'}}>
              <span>Gross Rental Income:</span>
              <span>{formatCurrency(grossRentalIncome)}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.95rem'}}>
              <span>Less: Platform Fees (3%):</span>
              <span>-{formatCurrency(platformFees)}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',marginTop:'0.5rem',fontWeight:'bold'}}>
              <span>Net Rental Income:</span>
              <span>{formatCurrency(netRentalIncome)}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',marginTop:'0.5rem'}}>
              <span>RV Site Income:</span>
              <span>{formatCurrency(rvIncome)}</span>
            </div>
          </div>
        </div>
        {/* Operating Expenses Section */}
        <div className="proforma-section">
          <div className="proforma-title" style={{fontSize:'1.25rem'}}>Annual Operating Expenses</div>
          <div className="proforma-grid">
            <div>
              <label className="proforma-label">Property Tax</label>
              <input type="number" value={propertyTax} onChange={e => setPropertyTax(Number(e.target.value))} className="proforma-input" />
            </div>
            <div>
              <label className="proforma-label">Insurance (Commercial STR)</label>
              <input type="number" value={insurance} onChange={e => setInsurance(Number(e.target.value))} className="proforma-input" />
            </div>
            <div>
              <label className="proforma-label">Utilities (annual)</label>
              <input type="number" value={utilities} onChange={e => setUtilities(Number(e.target.value))} className="proforma-input" />
            </div>
            <div>
              <label className="proforma-label">Maintenance & Repairs</label>
              <input type="number" value={maintenance} onChange={e => setMaintenance(Number(e.target.value))} className="proforma-input" />
            </div>
            <div>
              <label className="proforma-label">Cleaning Cost Per Turnover</label>
              <input type="number" value={cleaningCostPerTurnover} onChange={e => setCleaningCostPerTurnover(Number(e.target.value))} className="proforma-input" />
              <p className="proforma-note">{totalNights.toFixed(0)} turnovers × {formatCurrency(cleaningCostPerTurnover)} = {formatCurrency(cleaningCosts)}</p>
            </div>
          </div>
          <div className="proforma-summary" style={{marginTop:'1.5rem',background:'#fef2f2',borderRadius:'8px',padding:'1rem',display:'block'}}>
            <div style={{display:'flex',justifyContent:'space-between'}}>
              <span>Total Operating Expenses:</span>
              <span>{formatCurrency(totalOperatingExpenses)}</span>
            </div>
          </div>
        </div>
        {/* Bottom Line Section */}
        <div className="proforma-section">
          <div className="proforma-title" style={{fontSize:'1.25rem'}}>Bottom Line</div>
          <div className="proforma-summary" style={{display:'block'}}>
            <div style={{display:'flex',justifyContent:'space-between'}}>
              <span>Net Rental Income:</span>
              <span>{formatCurrency(netRentalIncome)}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between'}}>
              <span>Less: Operating Expenses:</span>
              <span>-{formatCurrency(totalOperatingExpenses)}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',marginTop:'0.5rem'}}>
              <span>Net Operating Income (NOI):</span>
              <span>{formatCurrency(noi)}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between'}}>
              <span>Less: Annual Mortgage:</span>
              <span>-{formatCurrency(annualMortgage)}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',marginTop:'1rem',fontWeight:'bold'}}>
              <span>Annual Cash Flow:</span>
              <span>{formatCurrency(annualCashFlow)}</span>
            </div>
            <div style={{textAlign:'center',fontSize:'0.95rem',marginTop:'0.5rem'}}>
              {formatCurrency(monthlyCashFlow)} per month
            </div>
          </div>
          <div className="proforma-note" style={{marginTop:'1.5rem'}}>
            <h3 style={{fontWeight:'bold',marginBottom:'0.5rem'}}>Key Takeaways</h3>
            <ul style={{marginLeft:'1rem'}}>
              <li>• You need <strong>{formatCurrency(totalUpfront)}</strong> upfront (down payment + reno)</li>
              <li>• Expected annual return: <strong>{cashOnCashReturn.toFixed(1)}%</strong> on your investment</li>
              <li>• Monthly net: <strong>{formatCurrency(monthlyCashFlow)}</strong> {monthlyCashFlow >= 0 ? '(covers mortgage + expenses)' : '(shortfall to cover)'}</li>
              <li>• Total booked nights per year: <strong>{totalNights.toFixed(0)}</strong> room-nights</li>
              <li>• Average occupancy across both rooms: <strong>{((totalNights / (365 * 2)) * 100).toFixed(0)}%</strong></li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default WentworthProForma;