import { graphDatacollection, graphDisplay } from "./script2.js";

let stockListElement = document.querySelector("#stockList");
let stockDataElement = document.querySelector("#details");

let stocksDescription = [];

async function stocksDescriptionDisplayBox() {
  let response = await fetch(
    "https://stock-market-api-k9vl.onrender.com/api/profiledata",
  );
  response = await response.json();
  response = response.stocksProfileData[0];
  for (let stockEle in response) {
    if (stockEle != "_id") {
      let stockName = stockEle;
      let stockDescription = response[stockEle].summary;
      stocksDescription.push({
        name: stockName,
        description: stockDescription,
      });
    }
  }
}

async function stockListDisplayBox() {
  let response = await fetch(
    "https://stock-market-api-k9vl.onrender.com/api/stocksstatsdata",
  );
  response = await response.json();
  const stocksData = response.stocksStatsData[0];
  for (let stockEle in stocksData) {
    if (stockEle != "_id") {
      let stockDivBlock = document.createElement("div");
      let stockName = stockEle;
      let stockNameBookValue = stocksData[stockEle].bookValue;
      let stockNameProfit = stocksData[stockEle].profit;
      let span1 = document.createElement("span");
      let span2 = document.createElement("span");
      let span3 = document.createElement("span");
      span2.classList.add("bookValueClass");
      span1.textContent = stockName;
      span2.textContent = "$" + stockNameBookValue;
      span3.textContent = "$" + stockNameProfit;
      if (stockNameProfit > 0) {
        span3.classList.add("profit");
      } else {
        span3.classList.add("loss");
      }
      span1.classList.add("stockNameClass");
      stockDivBlock.appendChild(span1);
      stockDivBlock.appendChild(span2);
      stockDivBlock.appendChild(span3);
      stockDivBlock.classList.add("testingClass");
      stockListElement.appendChild(stockDivBlock);
      span1.addEventListener("click", function (e) {
        stockName = e.target.textContent;
        graphDisplay(stockName, "3mo");
        let stockDescription = stocksDescription.find(
          (ele) => ele.name == stockName,
        ).description;
        let stockDescDiv = document.createElement("div");
        stockDescDiv.classList.add("stockDescriptionDivBlock");
        stockDescDiv.textContent = stockDescription;
        stockDataElement.innerHTML = "";
        stockDataElement.appendChild(stockDescDiv);
      });
    }
  }
}

async function initialize() {
  await Promise.all([stocksDescriptionDisplayBox(), graphDatacollection()]);
  await stockListDisplayBox();
}

initialize();