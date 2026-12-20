import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CartIcon from "../assets/cart-icon.svg";
import { useDispatch, useSelector } from "../react-redux";
import {
	fetchProducts,
	fetchProductsError,
	updateAllProducts,
} from "../store/slices/productsSlice";
import {
	fetchCartItems,
	fetchCartItemsError,
	loadCartItems,
} from "../store/slices/cartSlice";

export default function Header() {
	const dispatch = useDispatch();
	
	useEffect(() => {
		dispatch(fetchProducts());
		fetch("https://fakestoreapi.com/products")
		.then((response) => {
			return response.json();
		})
		.then((data) => {
			dispatch(updateAllProducts(data));
		})
		.catch(() => {
			dispatch(fetchProductsError());
		});
		
		dispatch(fetchCartItems());
		fetch("https://fakestoreapi.com/carts/5")
		.then((response) => {
			return response.json();
		})
		.then((data) => {
			dispatch(loadCartItems(data));
		})
		.catch((error) => {
			dispatch(fetchCartItemsError(error));
		});
	}, []);
	
	const cartItems = useSelector((state) => state.cartItems.list);
	console.log("cartItems",cartItems);
	
	return (
		<header>
			<div className="header-contents">
				<h1>
					<Link to="/">Shopee</Link>
				</h1>
				<Link className="cart-icon" to="/cart">
					<img src={CartIcon} alt="cart-icon" />
					<div className="cart-items-count">
						{cartItems.reduce(
							(accumulator, currentItem) => accumulator + currentItem.quantity,
							0
						)}
					</div>
				</Link>
			</div>
		</header>
	);
}

// Fetch JSON Promise Flow

// fetch('https://fakestoreapi.com/products')
// .then((response) => {

//   console.log("response",response);

//   console.log('response.body:', response.body);

//   // Hack: Move body to leg
//   response.leg = response.body;

//   console.log('response:', response);

//   delete response.body; // remove original body

//   // Now manually read leg
//   const reader = response.leg.getReader();

//   return reader.read().then(function processText({ done, value }) {
//     if (done) {
//       throw new Error("Stream is empty");
//     }

//     // value is a Uint8Array --> Convert it to string
//     const text = new TextDecoder("utf-8").decode(value);

//     // Now parse manually
//     const data = JSON.parse(text);
//     return data;
//   });
// })
// .then((data) => {
//   console.log('Parsed data manually from leg:', data);
// })
// .catch((error) => {
//   console.error('Error parsing from leg:', error);
// });
