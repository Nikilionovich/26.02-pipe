   const getRandomInt=(min: number, max: number): number =>{
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
const roundTo=(num: number, decimals: number = 0): number =>{
  const multiplier = Math.pow(10, decimals);
  return Math.round(num * multiplier) / multiplier;
}
export{getRandomInt,roundTo}