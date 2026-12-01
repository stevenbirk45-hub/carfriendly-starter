// £1/day advert, max £60. No commission.
export const advertFee = (days:number)=>Math.min(days,60)*1;
export const slotFeeFor = (type:string)=>type==='call'?0:30;
export const commissionFor = (daysOnSale:number, price:number)=>0;