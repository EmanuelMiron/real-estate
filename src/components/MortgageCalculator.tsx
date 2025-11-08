import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MortgageInput, MortgageCalculation, AmortizationEntry } from '../types/mortgage';
import BarChart from './ChartVisualization';
import AmortizationChart from './AmortizationChart';

const MortgageCalculator: React.FC = () => {
  // Default values for a luxury home
  const defaultValues: MortgageInput = {
    homePrice: 1500000,
    downPaymentAmount: 300000,
    downPaymentPercent: 20,
    interestRate: 6.5,
    loanTerm: 30,
    propertyTax: 15000,
    homeInsurance: 3000,
    hoaFees: 500
  };

  const [inputs, setInputs] = useState<MortgageInput>(defaultValues);
  const [isCalculating, setIsCalculating] = useState(false);

  // Handle input changes
  const handleInputChange = (field: keyof MortgageInput, value: number) => {
    setInputs(prev => {
      const newInputs = { ...prev, [field]: value };
      
      // Special handling for interconnected fields
      if (field === 'homePrice') {
        // Update down payment percentage when home price changes
        newInputs.downPaymentPercent = (prev.downPaymentAmount / value) * 100;
      } else if (field === 'downPaymentAmount') {
        // Update down payment percentage when amount changes
        newInputs.downPaymentPercent = (value / prev.homePrice) * 100;
      } else if (field === 'downPaymentPercent') {
        // Update down payment amount when percentage changes
        newInputs.downPaymentAmount = (value / 100) * prev.homePrice;
      }
      
      return newInputs;
    });
  };

  // Calculate mortgage details
  const calculations = useMemo<MortgageCalculation>(() => {
    setIsCalculating(true);
    
    const {
      homePrice,
      downPaymentAmount,
      interestRate,
      loanTerm,
      propertyTax,
      homeInsurance,
      hoaFees
    } = inputs;

    // Calculate loan amount
    const loanAmount = homePrice - downPaymentAmount;
    
    // Calculate monthly interest rate
    const monthlyInterestRate = interestRate / 100 / 12;
    
    // Calculate number of payments
    const numberOfPayments = loanTerm * 12;
    
    // Calculate monthly principal and interest payment
    let principalAndInterest = 0;
    if (monthlyInterestRate === 0) {
      principalAndInterest = loanAmount / numberOfPayments;
    } else {
      principalAndInterest = 
        (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) / 
        (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
    }
    
    // Calculate monthly property tax
    const monthlyPropertyTax = propertyTax / 12;
    
    // Calculate monthly home insurance
    const monthlyHomeInsurance = homeInsurance / 12;
    
    // Calculate total monthly payment
    const totalMonthlyPayment = principalAndInterest + monthlyPropertyTax + monthlyHomeInsurance + hoaFees;
    
    // Calculate total interest over loan term
    const totalInterest = (principalAndInterest * numberOfPayments) - loanAmount;
    
    // Calculate total cost of home
    const totalCost = homePrice + totalInterest;
    
    // Generate amortization schedule
    const amortizationSchedule: AmortizationEntry[] = [];
    let balance = loanAmount;
    let totalPrincipal = 0;
    let totalInterestPaid = 0;
    
    for (let month = 1; month <= numberOfPayments; month++) {
      const interestPayment = balance * monthlyInterestRate;
      const principalPayment = principalAndInterest - interestPayment;
      totalInterestPaid += interestPayment;
      totalPrincipal += principalPayment;
      balance -= principalPayment;
      
      amortizationSchedule.push({
        month,
        principal: principalPayment,
        interest: interestPayment,
        balance: balance > 0 ? balance : 0,
        equity: downPaymentAmount + totalPrincipal
      });
    }
    
    setIsCalculating(false);
    
    return {
      monthlyPayment: principalAndInterest,
      principalAndInterest,
      monthlyPropertyTax,
      monthlyHomeInsurance,
      monthlyHoaFees: hoaFees,
      totalMonthlyPayment,
      totalInterest,
      totalCost,
      amortizationSchedule
    };
  }, [inputs]);



  // Reset to default values
  const handleReset = () => {
    setInputs(defaultValues);
  };

  // Save loan functionality
  const handleSaveLoan = () => {
    // In a real app, this would save to a database or local storage
    alert('Loan details saved!');
  };

  // Format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-gray-800">Luxury Home Mortgage Calculator</h2>
        <p className="text-gray-600 mt-2">Estimate your monthly payments for your dream home</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          className="bg-gray-50 p-6 rounded-lg"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Loan Details</h3>
          
          <div className="space-y-6">
            {/* Home Price */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Home Price: {formatCurrency(inputs.homePrice)}
              </label>
              <input
                type="range"
                min="100000"
                max="5000000"
                step="10000"
                value={inputs.homePrice}
                onChange={(e) => handleInputChange('homePrice', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gold-500"
              />
              <div className="flex items-center mt-2">
                <span className="text-gray-500 mr-2">$</span>
                <input
                  type="number"
                  value={inputs.homePrice}
                  onChange={(e) => handleInputChange('homePrice', Number(e.target.value))}
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
            </div>

            {/* Down Payment */}
            <div>
              <div className="flex justify-between">
                <label className="block text-sm font-medium text-gray-700">
                  Down Payment: {formatCurrency(inputs.downPaymentAmount)}
                </label>
                <span className="text-sm text-gray-500">
                  {inputs.downPaymentPercent.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={inputs.homePrice}
                step="1000"
                value={inputs.downPaymentAmount}
                onChange={(e) => handleInputChange('downPaymentAmount', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gold-500"
              />
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="flex items-center">
                  <span className="text-gray-500 mr-2">$</span>
                  <input
                    type="number"
                    value={inputs.downPaymentAmount}
                    onChange={(e) => handleInputChange('downPaymentAmount', Number(e.target.value))}
                    className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="number"
                    value={inputs.downPaymentPercent}
                    onChange={(e) => handleInputChange('downPaymentPercent', Number(e.target.value))}
                    className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                  <span className="text-gray-500 ml-2">%</span>
                </div>
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Interest Rate: {inputs.interestRate.toFixed(2)}%
              </label>
              <input
                type="range"
                min="1"
                max="15"
                step="0.1"
                value={inputs.interestRate}
                onChange={(e) => handleInputChange('interestRate', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gold-500"
              />
              <div className="flex items-center mt-2">
                <input
                  type="number"
                  step="0.01"
                  value={inputs.interestRate}
                  onChange={(e) => handleInputChange('interestRate', Number(e.target.value))}
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
                <span className="text-gray-500 ml-2">%</span>
              </div>
            </div>

            {/* Loan Term */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Loan Term
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[10, 15, 20, 30].map((term) => (
                  <button
                    key={term}
                    onClick={() => handleInputChange('loanTerm', term)}
                    className={`py-2 px-3 rounded-md text-sm font-medium ${
                      inputs.loanTerm === term
                        ? 'bg-gold-500 text-white'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {term} years
                  </button>
                ))}
              </div>
            </div>

            {/* Property Tax */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Annual Property Tax: {formatCurrency(inputs.propertyTax)}
              </label>
              <input
                type="range"
                min="0"
                max="50000"
                step="100"
                value={inputs.propertyTax}
                onChange={(e) => handleInputChange('propertyTax', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gold-500"
              />
              <div className="flex items-center mt-2">
                <span className="text-gray-500 mr-2">$</span>
                <input
                  type="number"
                  value={inputs.propertyTax}
                  onChange={(e) => handleInputChange('propertyTax', Number(e.target.value))}
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
            </div>

            {/* Home Insurance */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Annual Home Insurance: {formatCurrency(inputs.homeInsurance)}
              </label>
              <input
                type="range"
                min="0"
                max="10000"
                step="100"
                value={inputs.homeInsurance}
                onChange={(e) => handleInputChange('homeInsurance', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gold-500"
              />
              <div className="flex items-center mt-2">
                <span className="text-gray-500 mr-2">$</span>
                <input
                  type="number"
                  value={inputs.homeInsurance}
                  onChange={(e) => handleInputChange('homeInsurance', Number(e.target.value))}
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
            </div>

            {/* HOA Fees */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Monthly HOA Fees: {formatCurrency(inputs.hoaFees)}
              </label>
              <input
                type="range"
                min="0"
                max="2000"
                step="10"
                value={inputs.hoaFees}
                onChange={(e) => handleInputChange('hoaFees', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gold-500"
              />
              <div className="flex items-center mt-2">
                <span className="text-gray-500 mr-2">$</span>
                <input
                  type="number"
                  value={inputs.hoaFees}
                  onChange={(e) => handleInputChange('hoaFees', Number(e.target.value))}
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
            </div>
          </div>

          <div className="flex space-x-4 mt-8">
            <button
              onClick={handleReset}
              className="flex-1 py-2 px-4 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
            >
              Reset
            </button>
            <button
              onClick={handleSaveLoan}
              className="flex-1 py-2 px-4 bg-gold-500 text-white rounded-md hover:bg-gold-600 transition-colors"
            >
              Save Loan
            </button>
          </div>
        </motion.div>

        {/* Results Section */}
        <div>
          <motion.div 
            className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-6 rounded-lg mb-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-semibold mb-4">Monthly Payment</h3>
            <div className="text-4xl font-bold">
              {isCalculating ? 'Calculating...' : formatCurrency(calculations.totalMonthlyPayment)}
            </div>
            <p className="text-gray-300 mt-2">Total monthly payment</p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-700">Principal & Interest</h4>
              <p className="text-xl font-semibold text-gray-900">
                {formatCurrency(calculations.principalAndInterest)}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-700">Total Interest</h4>
              <p className="text-xl font-semibold text-gray-900">
                {formatCurrency(calculations.totalInterest)}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-700">Home Price</h4>
              <p className="text-xl font-semibold text-gray-900">
                {formatCurrency(inputs.homePrice)}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-700">Total Cost</h4>
              <p className="text-xl font-semibold text-gray-900">
                {formatCurrency(calculations.totalCost)}
              </p>
            </div>
          </div>

          <motion.div 
            className="bg-gray-50 p-6 rounded-lg"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Payment Breakdown</h3>
            <BarChart 
              data={[
                { label: 'Principal & Interest', value: calculations.principalAndInterest, color: 'bg-gold-500' },
                { label: 'Property Tax', value: calculations.monthlyPropertyTax, color: 'bg-blue-500' },
                { label: 'Home Insurance', value: calculations.monthlyHomeInsurance, color: 'bg-green-500' },
                { label: 'HOA Fees', value: calculations.monthlyHoaFees, color: 'bg-purple-500' }
              ]}
              maxValue={calculations.totalMonthlyPayment}
            />
          </motion.div>

          <motion.div 
            className="mt-6 bg-gray-50 p-6 rounded-lg"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Loan Summary</h3>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-gray-600">Loan Amount</p>
                <p className="font-semibold">{formatCurrency(inputs.homePrice - inputs.downPaymentAmount)}</p>
              </div>
              <div>
                <p className="text-gray-600">Down Payment</p>
                <p className="font-semibold">{formatCurrency(inputs.downPaymentAmount)} ({inputs.downPaymentPercent.toFixed(1)}%)</p>
              </div>
              <div>
                <p className="text-gray-600">Loan Term</p>
                <p className="font-semibold">{inputs.loanTerm} years</p>
              </div>
              <div>
                <p className="text-gray-600">Interest Rate</p>
                <p className="font-semibold">{inputs.interestRate.toFixed(2)}%</p>
              </div>
            </div>
            
            <h4 className="font-medium text-gray-700 mb-3">Equity Build-up Over Time</h4>
            <AmortizationChart 
              data={calculations.amortizationSchedule} 
              loanTerm={inputs.loanTerm} 
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MortgageCalculator;