import React, { useState } from 'react';
import { Calculator, RefreshCw } from 'lucide-react';

const LoanCalculator: React.FC = () => {
  const [price, setPrice] = useState<number>(100000);
  const [downPayment, setDownPayment] = useState<number>(10000);
  const [term, setTerm] = useState<number>(36); // months
  const [interestRate, setInterestRate] = useState<number>(1.2); // Monthly rate percent

  const calculateLoan = () => {
    const loanAmount = price - downPayment;
    // Simple Interest Formula commonly used in PH motorcycle financing
    // Total Interest = Loan Amount * Monthly Rate * Months
    // Total Amount = Loan Amount + Total Interest
    // Monthly = Total Amount / Months
    
    // Convert percentage to decimal
    const rateDecimal = interestRate / 100;
    
    // Formula: (Loan + (Loan * Rate * Months)) / Months
    // Or simplified: (Loan / Months) + (Loan * Rate)
    const monthlyPayment = (loanAmount + (loanAmount * rateDecimal * term)) / term;
    
    return Math.max(0, monthlyPayment);
  };

  const monthlyPayment = calculateLoan();
  const totalPayment = monthlyPayment * term;
  const totalInterest = totalPayment - (price - downPayment);

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="bg-gray-900 p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center">
          <Calculator className="w-6 h-6 mr-2 text-red-500" />
          Financing Calculator
        </h2>
        <p className="text-gray-400 text-sm mt-1">Estimate your monthly amortization instantly.</p>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Motorcycle Price (₱)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Down Payment Amount (₱)</label>
            <input
              type="number"
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
            <p className="text-xs text-gray-500 mt-1">Minimum 10% recommended: ₱{(price * 0.1).toLocaleString()}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Loan Term</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setTerm(12)}
                className={`py-2 text-sm rounded-lg border ${term === 12 ? 'bg-red-600 text-white border-red-600' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}
              >
                12 Months
              </button>
              <button
                onClick={() => setTerm(24)}
                className={`py-2 text-sm rounded-lg border ${term === 24 ? 'bg-red-600 text-white border-red-600' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}
              >
                24 Months
              </button>
              <button
                onClick={() => setTerm(36)}
                className={`py-2 text-sm rounded-lg border ${term === 36 ? 'bg-red-600 text-white border-red-600' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}
              >
                36 Months
              </button>
            </div>
            <div className="mt-2">
                <label className="text-xs text-gray-500">Or enter months:</label>
                <input 
                    type="number" 
                    value={term}
                    onChange={(e) => setTerm(Number(e.target.value))}
                    className="w-20 ml-2 px-2 py-1 text-sm border border-gray-300 rounded"
                />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (% per month)</label>
            <input
              type="number"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
            <p className="text-xs text-gray-500 mt-1">Standard rate is usually 1.0% - 1.5% add-on per month.</p>
          </div>
        </div>

        {/* Results */}
        <div className="bg-gray-50 rounded-xl p-6 flex flex-col justify-center space-y-6">
          <div className="text-center pb-6 border-b border-gray-200">
            <span className="block text-gray-500 text-sm font-medium uppercase tracking-wider mb-1">Estimated Monthly Payment</span>
            <span className="block text-4xl font-extrabold text-red-600">₱{Math.round(monthlyPayment).toLocaleString()}</span>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Loan Amount</span>
              <span className="font-semibold text-gray-900">₱{(price - downPayment).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Interest</span>
              <span className="font-semibold text-gray-900">₱{Math.round(totalInterest).toLocaleString()}</span>
            </div>
            <div className="flex justify-between pt-3 border-t border-gray-200">
              <span className="text-gray-600">Total Payment</span>
              <span className="font-bold text-gray-900">₱{Math.round(totalPayment).toLocaleString()}</span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 text-blue-800 text-xs rounded-lg border border-blue-100 flex items-start">
             <RefreshCw className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5" />
             <p>This calculator provides estimates only. Final monthly amortization is subject to bank approval, credit investigation, and actual prevailing interest rates at the time of application.</p>
          </div>
          
          <button className="w-full bg-gray-900 text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition shadow-lg">
            Apply for Financing
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoanCalculator;