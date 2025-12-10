export function calcTotal(items){
  return items.reduce((s,i)=> s + Number(i.amount||0), 0);
}

export function monthlyLeft(income, recurrings, variableExpenses){
  const fixed = calcTotal(recurrings);
  const variable = calcTotal(variableExpenses);
  return Number(income) - fixed - variable;
}
