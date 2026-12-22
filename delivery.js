// delivery.js - Calculates delivery cost 
// Rules: Free delivery for members or orders of 50 GEL or more.
// Otherwise: 3 GEL + 0.5 Gel per kilometer
// data 
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;
// calculation 
const deliveryCost = 3 + 0.5 * distanceKm;
// decision
let finalDeliveryCost;
if (isMember || orderTotal >= 50) {
    finalDeliveryCost = 0;
} else {
    finalDeliveryCost = deliveryCost;
}
// result
console.log(`order total: ${orderTotal} GEL , distance: ${distanceKm} km,delivery cost: ${finalDeliveryCost} GEL.`);