function convertUSD() {
    let usd = document.getElementById("usdInput").value;

    if (usd === "" || usd <= 0) {
        document.getElementById("resultText").innerText = "Enter a valid amount";
        return;
    }

    // Rates
    let officialRate = 1442.43;
    let parallelRate = 1470;

    // You can choose which conversion you want to show
    let naira = usd * officialRate;

    document.getElementById("resultText").innerText =
        "Official Rate: ₦" + naira.toLocaleString();
}
document.getElementById("convertButton").addEventListener("click", function () {
    const amount = Number(document.getElementById("amount").value);
    const rate = 1470; // Example rate USD→NGN
    const result = amount * rate;

    document.getElementById("result").innerText = "₦" + result.toLocaleString();
});



const rates = [
    { currency: "USD", market: "Official (CBN)", rate: 1442.43 },
    { currency: "USD", market: "Black Market", rate: 1470 },

    { currency: "EUR", market: "Official (CBN)", rate: 1678.56 },
    { currency: "EUR", market: "Black Market", rate: 1690 },

    { currency: "GBP", market: "Official (CBN)", rate: 1898.96 },
    { currency: "GBP", market: "Black Market", rate: 1950 }
];

const tableBody = document.querySelector(".rates-table tbody");

rates.forEach(r => {
    const row = `
        <tr>
            <td>${r.currency}</td>
            <td>${r.market}</td>
            <td>₦${r.rate.toLocaleString()}</td>
        </tr>
    `;
    tableBody.innerHTML += row;
});

function convert() {
            const amount = Number(document.getElementById("amount").value);
            const rate = Number(document.getElementById("currency").value);
            const result = document.getElementById("result");

            if (!amount || amount <= 0) {
                result.innerText = "Enter a valid amount";
                return;
            }

            const naira = amount * rate;
            result.innerText = "₦" + naira.toLocaleString();
        }

 