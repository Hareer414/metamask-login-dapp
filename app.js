// Simple wallet connect
async function connectWallet() {
    const accounts = await ethereum.request({
        method: "eth_requestAccounts"
    });

    document.getElementById("status").innerText =
        "Connected: " + accounts[0];
}

// Button click event
document.getElementById("loginBtn").onclick = connectWallet;
