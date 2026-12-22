 Delivery-js % node delivery.js
order total: 42 GEL , distance: 6 km,delivery cost: 6 GEL.
 Delivery-js % node delivery.js
order total: 30 GEL , distance: 5 km,delivery cost: 0 GEL.
 Delivery-js % node delivery.js
order total: 80 GEL , distance: 9 km,delivery cost: 0 GEL.
 Delivery-js % node delivery.js
order total: 10 GEL , distance: 15 km,delivery cost: 10.5 GEL.
 Delivery-js % node delivery.js
const deliveryCost = 3 + 0.5 * distanceKM;
                               ^

ReferenceError: distanceKM is not defined
  
## Error and Solution - During testing, I intentionally changed distanceKm to distanceKM and received a ReferenceError.
I fixed the error by changing distanceKM back to distanceKm.
Result after fixing the error:
order total: 42 GEL, distance: 6 km, delivery cost: 6 GEL 
