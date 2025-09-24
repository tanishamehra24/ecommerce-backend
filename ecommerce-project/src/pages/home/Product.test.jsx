import {render, screen} from "@testing-library/react";
import {it, expect, describe, vi, beforeEach} from "vitest";
import {Product} from "./Product";
import axios from "axios";
import userEvent from "@testing-library/user-event";

//mocks npm package-axios
vi.mock("axios");

describe("Product component", () => {
  let product;
  let loadCart;

  //before each (test hook) test we will be recreating these variables to prevent any duplication.
  beforeEach(() => {
    product = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87,
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"],
    };
    //mocks this function
    loadCart = vi.fn();
  });

  // to check product details
  it("displays the product details correctly", () => {
    render(<Product product={product} loadCart={loadCart} />);

    //for correct name
    expect(
      screen.getByText("Black and Gray Athletic Cotton Socks - 6 Pairs")
    ).toBeInTheDocument();

    //for correct price
    expect(screen.getByText("$10.90")).toBeInTheDocument();

    //for correct image
    expect(screen.getByTestId("product-image")).toHaveAttribute(
      "src",
      "images/products/athletic-cotton-socks-6-pairs.jpg"
    );
    //for correct rating
    expect(screen.getByTestId("product-rating-stars-image")).toHaveAttribute(
      "src",
      `images/ratings/rating-45.png`
    );
    expect(screen.getByText("87")).toBeInTheDocument();
  });

  //to check if add to cart button works

  it("adds a product to the cart", async () => {
    render(<Product product={product} loadCart={loadCart} />);

    const user = userEvent.setup();

    const addToCartButton = screen.getByTestId("add-to-cart-button");

    await user.click(addToCartButton);

    expect(axios.post).toHaveBeenCalledWith("/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 1,
    });
    expect(loadCart).toHaveBeenCalled();
  });
});
