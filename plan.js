// Aggregate inputs for the illustrative cost and capacity scenarios.
// Each series holds its last value after the initial ramp.
const annualizedPeopleCost = [2620000, 5050000, 7750000, 9000000, 10200000, 10880000];
const productiveSellerMonths = [1, 3, 6.5, 10.75, 14.5, 17.75, 19.5, 20.5, 21];
export const winsPerProductiveSellerYear = 3;
export const activationBudget = 1500000;
export const widerNetworkIds = ['deutsche','allianz','emirates'];
export const isNordicPriority = account => !widerNetworkIds.includes(account.id);

function cumulativeValue(monthlyValues, months) {
  const initial = monthlyValues.slice(0, months).reduce((sum, value) => sum + value, 0);
  const remaining = Math.max(0, months - monthlyValues.length);
  return initial + remaining * monthlyValues.at(-1);
}

export function capacity({throughMonth = 12, hireDelay = 0} = {}) {
  const months = Math.max(0, throughMonth - hireDelay);
  const productiveMonths = cumulativeValue(productiveSellerMonths, months);
  const productiveSellerYears = productiveMonths / 12;
  return {productiveMonths, productiveSellerYears, wins: productiveSellerYears * winsPerProductiveSellerYear};
}

export function costs() {
  const annualPeople = annualizedPeopleCost.at(-1);
  const yearOnePeople = cumulativeValue(annualizedPeopleCost, 12) / 12;
  return {annualPeople, yearOnePeople, activationBudget, yearOneTotal: yearOnePeople + activationBudget};
}
