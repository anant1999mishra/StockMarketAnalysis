let stockGraphRepresentationData = [];
let myChart;
let companyName;

export async function graphDatacollection() {
  let response = await fetch(
    "https://stock-market-api-k9vl.onrender.com/api/stocksdata",
  );
  response = await response.json();
  response = response.stocksData[0];
  for (let key in response) {
    if (key != "_id") {
      let stockDataObject = {
        name: key,
        stats: response[key],
      };
      stockGraphRepresentationData.push(stockDataObject);
    }
  }
}

export function graphDisplay(stockName, timePeriod) {
  companyName = stockName;
  if (myChart) {
    myChart.destroy();
  }

  const buttons = ["1month", "3month", "1year", "5year"].map((label) => {
    const button = document.createElement("button");
    button.textContent = label;
    button.classList.add("stockNameClass");
    button.addEventListener("click", () => {
      const durationByLabel = {
        "1month": "1mo",
        "3month": "3mo",
        "1year": "1y",
        "5year": "5y",
      };
      graphDisplay(companyName, durationByLabel[button.textContent]);
    });
    return button;
  });

  const buttonsDiv = document.querySelector(".buttonsDiv");
  buttonsDiv.replaceChildren(...buttons);

  const stockInfo = stockGraphRepresentationData.find(
    (stock) => stock.name === stockName,
  );
  const periodData = stockInfo && stockInfo.stats[timePeriod];
  if (!periodData) {
    return;
  }

  const values = periodData.value;
  const minimumValue = Math.min(...values);
  const maximumValue = Math.max(...values);
  const canvas = document.querySelector("#stockGraph canvas");

  myChart = new Chart(canvas, {
    type: "line",
    data: {
      labels: periodData.timeStamp,
      datasets: [
        {
          label: `Peak Value: ${maximumValue}  Low Value: ${minimumValue}`,
          data: values,
          backgroundColor: "white",
          borderColor: "white",
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        x: {
          ticks: {
            display: false,
          },
        },
        y: {
          ticks: {
            display: false,
          },
        },
      },
      plugins: {
        legend: {
          display: true,
          position: "top",
          labels: {
            color: "white",
            font: {
              size: 15,
            },
          },
        },
      },
    },
  });
}