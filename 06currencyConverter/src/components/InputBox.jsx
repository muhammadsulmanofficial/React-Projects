import React, {useId} from "react";

function InputBox({ label, amount, onAmountChange, onCurrencyChange, currencyOptions = [], selectCurrency = "usd", amountDisable = false, currencyDisable = false, className = "",}) {
    const amountInputId = useId(); //isko hum label connect karney ki liyey use kartey hein
  return (
    <div className={`bg-white p-3 rounded-lg text-sm flex ${className} `}>
      <div className="w-1/2">
        <label htmlFor={amountInputId} className="text-black/40 mb-2 inline-block">{label}</label>
        <input
          className="outline-none w-full bg-transparent py-1.5"
          type="text"
          placeholder="Amount"
          disabled={amountDisable} /* <input disabled={false} /> iska matlab ha input enaable rahey ga (disabled nai hoga) */
          value={amount}
          id={amountInputId}
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))} /* ya hum aisey bhi likh sakhtey hein onChange={(e) => onAmountChange?.(Number(e.target.value))} */
        />
      </div>
      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className="text-black/40 mb-2 w-full">Currency Type</p>
        <select className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
        value={selectCurrency}
        onChange={(e)=> onCurrencyChange && onCurrencyChange(e.target.value)}
        disabled={currencyDisable}>
           {currencyOptions.map((currency) =>
           (
            <option key={currency} value={currency}>{currency}</option>
           ))}
        </select>
      </div>
    </div>
  );
}


export default InputBox;



















 