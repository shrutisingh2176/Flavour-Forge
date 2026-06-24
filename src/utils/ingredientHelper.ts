export const calculateIngredientAmount = (
  amount: number,
  currentServings: number,
  originalServings: number
) => {
  return (
    (amount * currentServings) /
    originalServings
  ).toFixed(2);
};