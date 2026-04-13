/** 5×5 qualitative treatment hints keyed by Likelihood (row) × Impact (col). */

export const RISK_ACTIONS = [
  ['Accept', 'Accept', 'Mitigate', 'Mitigate', 'Transfer'],
  ['Accept', 'Mitigate', 'Mitigate', 'Mitigate', 'Transfer'],
  ['Mitigate', 'Mitigate', 'Mitigate', 'Transfer', 'Avoid'],
  ['Mitigate', 'Mitigate', 'Transfer', 'Avoid', 'Avoid'],
  ['Mitigate', 'Transfer', 'Avoid', 'Avoid', 'Avoid'],
]

export function actionForCell(likelihood, impact) {
  return RISK_ACTIONS[likelihood - 1][impact - 1]
}

export function riskScore(likelihood, impact) {
  return likelihood * impact
}
