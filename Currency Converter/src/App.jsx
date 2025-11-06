import { useEffect, useState } from 'react';
import './App.css';
import axios from "axios";

function App() {
  const [amount,setAmount]=useState(1);
   const [fromCurrency,setFromCurrency]=useState("USD");
    const [toCurrency,setToCurrency]=useState("INR");
    const [convertedAmount,setConvertedAmount] = useState(null);
    const [exchangeRate, setExchangeRate] = useState(null);

    useEffect(() => {
      const getExchangeRate = async () =>{
        try {
          let url=`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;
          const res = await axios.get(url);
          // console.log(res);
          setExchangeRate(res.data.rates[toCurrency]);
        } catch (error) {
          console.error("Error:",error);
        }
      }
      getExchangeRate();
    },[fromCurrency,toCurrency]);

    useEffect(()=>{
      if (exchangeRate !== null){
        setConvertedAmount((amount*exchangeRate).toFixed(2));
      }
    })

    const handleAmountChange = (e) => {
      const value = parseFloat(e.target.value);
      setAmount(isNaN(value) ? 0 : value);
    }
    const handlefromCurrencyChange = (e) => {
      setFromCurrency(e.target.value);
    }
     const handletoCurrencyChange = (e) => {
      setToCurrency(e.target.value);
    }

  return (
    <>
    <div className='Currency-Converter'>
      <div className='box'></div>
        <div className='data'>
          <h1>Currency Converter</h1>
          <div className='input-container'>
            <label htmlFor="amt">Amount</label> 
             <input type="number" value={amount} id='amt' 
             onChange={handleAmountChange}/>
          </div>
          <div className='input-container'>
            <label htmlFor="fromCurrency">From Currency</label>
            <select id='fromCurrency' value={fromCurrency}
            onChange={handlefromCurrencyChange}>
              <option value="USD">USD - United States Of America</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound sterling</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="CNY">CNY - Chinese Yuan</option>
              <option value="INR">INR - Indian Rupee</option>
              <option value="BRL">BRL - Brazilian Real</option>
              <option value="ZAR">ZAR - South African Rand </option>
            </select>
          </div>
           <div className='input-container'>
            <label htmlFor="toCurrency">To Currency</label>
            <select id='toCurrency' value={toCurrency}
            onChange={handletoCurrencyChange}>
              <option value="USD">USD - United States Of America</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound sterling</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="CNY">CNY - Chinese Yuan</option>
              <option value="INR">INR - Indian Rupee</option>
              <option value="BRL">BRL - Brazilian Real</option>
              <option value="ZAR">ZAR - South African Rand </option>
            </select>
          </div>
          <div className='result'>
            <p>{amount} {fromCurrency} is equals to {convertedAmount} {toCurrency} .</p>
          </div>
        </div>
      
    </div>
      
    </>
  )
}

export default App
