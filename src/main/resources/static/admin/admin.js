const BASE_URL = "/api/";

async function loadUpgrades() {
    const response = await fetch(BASE_URL + "upgrades");
    const upgrades = await response.json();
    const tbody = document.getElementById("upgradeTableBody");
    tbody.innerHTML = "";
    upgrades.forEach(u => {
        tbody.innerHTML += `
            <tr>
                <td>${u.id}</td>
                <td>${u.name}</td>
                <td>${u.cost}</td>
                <td>${u.title}</td>
                <td>${u.cpsMulti}</td>
                <td>${u.clickMulti}</td>
                <td>
                    
                <button class="btn btn-warning btn-sm" onclick="openUpgradeModal(${u.id})">Edit</button>
                    
                <button class="btn btn-danger btn-sm" onclick="deleteUpgrade(${u.id})">Delete</button>
                </td>
            </tr>`;
    });
}

async function loadAutoClickers() {
    const response = await fetch(BASE_URL + "autoclickers");
    const autoclickers = await response.json();
    const tbody = document.getElementById("autoclickerTableBody");
    tbody.innerHTML = "";
    autoclickers.forEach(ac => {
        tbody.innerHTML += `
            <tr>
                <td>${ac.id}</td>
                <td>${ac.name}</td>
                <td>${ac.cost}</td>
                <td>${ac.cps}</td>
                <td>${ac.title}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="openAutoClickerModal(${ac.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteAutoClicker(${ac.id})">Delete</button>
            </td>
            </tr>`;
    });
}

let allUpgrades = [];
let allAutoClickers = [];

function openUpgradeModal(id) {
    document.getElementById("upgradeId").value = "";
    document.getElementById("upgradeName").value = "";
    document.getElementById("upgradeCost").value = "";
    document.getElementById("upgradeTitle").value = "";
    document.getElementById("upgradeCpsMulti").value = "";
    document.getElementById("upgradeClickMulti").value = "";

    if (id !== null) {
        const u = allUpgrades.find(u => u.id === id);
        document.getElementById("upgradeModalTitle").innerText = "Edit Upgrade";
        document.getElementById("upgradeId").value = u.id;
        document.getElementById("upgradeName").value = u.name;
        document.getElementById("upgradeCost").value = u.cost;
        document.getElementById("upgradeTitle").value = u.title;
        document.getElementById("upgradeCpsMulti").value = u.cpsMulti;
        document.getElementById("upgradeClickMulti").value = u.clickMulti;
    } else {
        document.getElementById("upgradeModalTitle").innerText = "Create Upgrade";
    }

    new bootstrap.Modal(document.getElementById("upgradeModal")).show();
}

async function saveUpgrade() {
    const id = document.getElementById("upgradeId").value;
    const upgrade = {
        name: document.getElementById("upgradeName").value,
        cost: parseInt(document.getElementById("upgradeCost").value),
        title: document.getElementById("upgradeTitle").value,
        cpsMulti: parseFloat(document.getElementById("upgradeCpsMulti").value),
        clickMulti: parseFloat(document.getElementById("upgradeClickMulti").value)
    };

    if (id) {
        await fetch(BASE_URL + "upgrades/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(upgrade)
        });
    }    else {
        await fetch(BASE_URL + "upgrades", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(upgrade)
        });
    }

    bootstrap.Modal.getInstance(document.getElementById("upgradeModal")).hide();
    init();
}

async function deleteUpgrade(id) {
    await fetch(BASE_URL + "upgrades/" + id, { method: "DELETE" });
    init();
}

function openAutoClickerModal(id) {
    document.getElementById("autoclickerId").value = "";
    document.getElementById("autoclickerName").value = "";
    document.getElementById("autoclickerCost").value = "";
    document.getElementById("autoclickerCps").value = "";
    document.getElementById("autoclickerTitle").value = "";

    if (id !== null) {
        const ac = allAutoClickers.find(ac => ac.id === id);
        document.getElementById("autoclickerModalTitle").innerText = "Edit Auto Clicker";
        document.getElementById("autoclickerId").value = ac.id;
        document.getElementById("autoclickerName").value = ac.name;
        document.getElementById("autoclickerCost").value = ac.cost;
        document.getElementById("autoclickerCps").value = ac.cps;
        document.getElementById("autoclickerTitle").value = ac.title;
    }   else {
        document.getElementById("autoclickerModalTitle").innerText = "Create Auto Clicker";
    }

    new bootstrap.Modal(document.getElementById("autoclickerModal")).show();
}

async function saveAutoClicker() {
    const id = document.getElementById("autoclickerId").value;
    const autoClicker = {
        name: document.getElementById("autoclickerName").value,
        cost: parseInt(document.getElementById("autoclickerCost").value),
        cps: parseInt(document.getElementById("autoclickerCps").value),
        title: document.getElementById("autoclickerTitle").value
    };
    if (id) {
        await fetch(BASE_URL + "autoclickers/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(autoClicker)
        });
    } else {
        await fetch(BASE_URL + "autoclickers", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(autoClicker)
        });
    }

    bootstrap.Modal.getInstance(document.getElementById("autoclickerModal")).hide();
    init();
}

async function deleteAutoClicker(id) {
    await fetch(BASE_URL + "autoclickers/" + id, { method: "DELETE" });
    init();
}

async function init() {
    console.log("laster inn data...");
    const responseUpg = await fetch(BASE_URL + "upgrades");
    allUpgrades = await responseUpg.json();

    const responseAC = await fetch(BASE_URL + "autoclickers");
    allAutoClickers = await responseAC.json();

    loadUpgrades();
    loadAutoClickers();
}


init();
