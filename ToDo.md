# Shopping Cart — TODO


## 🔴 Next Session

### 1. Finish Cart Reliability

* [ ] Make checkout wait for backend confirmation before showing "Order placed"
* [ ] Add frontend error handling for cart operations
* [ ] Add backend validation for `productId` and `quantity`
* [ ] Prevent invalid quantities (`0` / negative)

### 2. Test the Full Cart Flow

* [ ] Add product
* [ ] Refresh browser → cart persists
* [ ] Increase quantity → refresh → quantity persists
* [ ] Decrease quantity → refresh → quantity persists
* [ ] Delete item → refresh → item stays deleted
* [ ] Checkout → verify database cart is empty
* [ ] Test failure cases

### 3. Cart Improvements

* [ ] Handle loading state while cart is being fetched
* [ ] Handle empty cart state
* [ ] Handle backend/API errors gracefully
* [ ] Consider moving API calls into a separate API/service file
* [ ] Review TypeScript types and remove unnecessary `[key: string]: any`

### 4. Future Improvements

* [ ] Add proper user-based carts instead of hardcoded `cartId: 1`
* [ ] Add authentication
* [ ] Add real checkout/order model
* [ ] Store completed orders instead of simply deleting cart items
* [ ] Add order history
* [ ] Add stock/inventory validation

## 🟢 Completed

* [x] Initialize React + TanStack Router project
* [x] Fetch products from FakeStore API
* [x] Build cart UI and buttons
* [x] Add React Context API for cart state
* [x] Move from FakeStore cart to real Express/Node/Prisma backend
* [x] Set up backend dependencies
* [x] Add Cart and CartItem persistence
* [x] Connect `GET /cart`
* [x] Connect `POST /cart/items`
* [x] Connect quantity update
* [x] Connect delete
* [x] Connect checkout
* [x] Verify PostgreSQL persistence
* [x] Verify cart survives browser refresh
