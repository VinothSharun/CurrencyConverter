import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';

axios.defaults.baseURL = 'https://api.exchangerate-api.com/v4/latest/';

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [result, setResult] = useState('...');

      const fetchConversionRate = async () => {
        if(!amount || amount <= 0){
          setResult('0.00');
          return;
        }
        try {
          const response = await axios.get(fromCurrency);
          const rate = response.data.rates[toCurrency];
          
          if (rate) {
            setResult((amount * rate).toFixed(2));
          } else {
            setResult('Conversion rate not available');
          }
        } catch (error) {
          setResult('Error fetching conversion rate');
        }
      };

      useEffect(() => {
        fetchConversionRate();
      }, [amount, fromCurrency, toCurrency]);

  return (
    <>
      <div className="currency-converter">
        <div className="box"></div>
        <div className="data">
          <h1>Currency Converter</h1>
          <div className="input-container">
            <label htmlFor="amt">Amount:</label>
            <input type="number" id="amt" value={amount} onChange={(e) => setAmount(Number(e.target.value))}/>
          </div>
          <div className="input-container">
            <label htmlFor="fromCurrency">From Currency:</label>
            <select id="fromCurrency" value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
              <option value="USD">USD - United States Dollar </option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound Sterling</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="CNY">CNY - Chinese Yuan</option>
              <option value="INR">INR - Indian Rupee</option>              
              <option value="BRL">BRL - Brazilian Real</option>              
              <option value="ZAR">ZAR - South African Rand</option>              
            </select>
          </div>
          <div className="input-container">
            <label htmlFor="toCurrency">To Currency:</label>
            <select id="toCurrency" value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
              <option value="USD">USD - United States Dollar </option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound Sterling</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="CNY">CNY - Chinese Yuan</option>
              <option value="INR">INR - Indian Rupee</option>              
              <option value="BRL">BRL - Brazilian Real</option>              
              <option value="ZAR">ZAR - South African Rand</option>              
            </select>
          </div>
          <div className="result">
            <p>{amount} {fromCurrency} = <b>{result}</b> {toCurrency}</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
