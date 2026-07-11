import { useState } from "react";
import { InputBox } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(0); //pheley old amount hamarey parent state me ha
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("pkr");
  const [convertedAmount, setConvertedAmount] = useState(0); //yeah result store karey ga Result = 0 is tarah

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo); //Object.keys(someObject) yeah ik array return karta ha jis may object ki keys hotey hein

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount); //result box me amount ajai ga
    setAmount(convertedAmount); //amount box me result ajai ga
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };

  return (
        <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.pexels.com/photos/35918801/pexels-photo-35918801.jpeg')`,
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert();
                        }}
                    >
                        <div className="w-full mb-1">
                            <InputBox
                                label="From"
                                amount={amount}
                                currencyOptions={options}
                                onAmountChange={(amount) => setAmount(amount)} //yeah prop function type ki ha means function prop
                                onCurrencyChange={(currency) => setFrom(currency) } // yeah prop bhi function type ki ha means function prop
                                selectCurrency={from}
                            />
                            {/* Parent state me old amount tha: 0

                            User child InputBox me new amount type karta hai: 100

                            Child call karta hai function prop: onAmountChange(100)

                            Parent arrow function (amount) => setAmount(amount) execute hota hai

                            setAmount(100) → state update

                            React re-render → InputBox new amount = 100 show karta hai */}
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 cursor-pointer -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                                onClick={swap}
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amount={convertedAmount}
                                currencyOptions={options}
                                onCurrencyChange={(currency) => setTo(currency) } /* Yeah ik function prop pass karrahey hein child ko, Matlab Jab bhi child mujhe currency bheeje, me usko setTo me daal doun ga */
                                selectCurrency={to}
                                amountDisable /* <Child someProp /> React me iska matlab ha true equivalent to someProp={true} agar humey false bheejna ho to explicity likhna ho ga humey */
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 cursor-pointer text-white px-4 py-3 rounded-lg">
                            Convert {from.toUpperCase()} to {to.toUpperCase()}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default App;

// // https://github.com/hiteshchoudhary/chai-aur-react yhan saarey projects mil jaein gi Chai or React ki

