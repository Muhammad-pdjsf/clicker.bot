let score = 0;
let clickValue = 1;
let upgradeCost = 10;
let clickCount = 0;

function clickHamster() {
    clickCount += 1;
    score += clickValue;
    document.getElementById('score').textContent = score;
    document.getElementById('clicks').textContent = clickCount;
    checkUpgrade();
}

function buyUpgrade() {
    if (score >= upgradeCost) {
        score -= upgradeCost;
        clickValue += 1;
        upgradeCost = Math.floor(upgradeCost * 1.5);
        document.getElementById('score').textContent = score;
        document.getElementById('upgrade').textContent = `Upgrade (${upgradeCost} ball)`;
        checkUpgrade();
    }
}

function checkUpgrade() {
    const upgradeButton = document.getElementById('upgrade');
    if (score < upgradeCost) {
        upgradeButton.disabled = true;
    } else {
        upgradeButton.disabled = false;
    }
}

checkUpgrade();