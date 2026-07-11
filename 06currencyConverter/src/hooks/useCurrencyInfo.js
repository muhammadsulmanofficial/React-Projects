import { useEffect, useState } from "react";


function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    const URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`;
    fetch(URL)
      .then((response) => response.json())
      .then((data) => {
        // console.log(data);
        // console.log("API call");
        return setData(data[currency])
        // console.log(data[currency])
      });  //data[currency] اس object میں سے specific currency data نکال رہا ہے}
    }, [currency]);

    // console.log(data);
  return data;
}

export default useCurrencyInfo; //yeah hamarey custom hook ha


