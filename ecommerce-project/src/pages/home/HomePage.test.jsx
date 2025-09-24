import {render, screen, within} from "@testing-library/react";
import {it, expect, describe, vi, beforeEach} from "vitest";
import {HomePage} from "./HomePage";
import axios from "axios";
import {MemoryRouter} from "react-router";
import userEvent from "@testing-library/user-event";

vi.mock("axios");
//test suite
describe("HomePage component", () => {
  let loadCart;
  let user;
  beforeEach(() => {
    loadCart = vi.fn();
    user = userEvent.setup();
    axios.get.mockImplementation(async (urlPath) => {
      if (urlPath === "/api/products") {
        return {
          data: [
            {
              id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
              image: "images/products/athletic-cotton-socks-6-pairs.jpg",
              name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
              rating: {
                stars: 4.5,
                count: 87,
              },
              priceCents: 1090,
              keywords: ["socks", "sports", "apparel"],
            },
            {
              id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
              image: "images/products/intermediate-composite-basketball.jpg",
              name: "Intermediate Size Basketball",
              rating: {
                stars: 4,
                count: 127,
              },
              priceCents: 2095,
              keywords: ["sports", "basketballs"],
            },
          ],
        };
      }
    });
  });

  it("displays the products correctly", async () => {
    render(
      <MemoryRouter>
        <HomePage cart={[]} loadCart={loadCart} />
      </MemoryRouter>
    );
    const productContainers = await screen.findAllByTestId("product-container");

    //to check if cart is loading 2 products
    expect(productContainers.length).toBe(2);

    //to check the name of the product is displayed correctly
    expect(
      within(productContainers[0]).getByText(
        "Black and Gray Athletic Cotton Socks - 6 Pairs"
      )
    ).toBeInTheDocument();

    expect(
      within(productContainers[1]).getByText("Intermediate Size Basketball")
    ).toBeInTheDocument();
  });

  it("adds to cart works correctly", async () => {
    render(
      <MemoryRouter>
        <HomePage cart={[]} loadCart={loadCart} />
      </MemoryRouter>
    );
    //getting the product containers
    const productContainers = await screen.findAllByTestId("product-container");
    //selecting quantity selector for first product
    const quantitySelector1 = within(productContainers[0]).getByTestId(
      "product-quantity-selector"
    );
    await user.selectOptions(quantitySelector1, "2");

    //selecting quantity selector for second product
    const quantitySelector2 = within(productContainers[1]).getByTestId(
      "product-quantity-selector"
    );
    await user.selectOptions(quantitySelector2, "3");

    //add to cart button for first product
    const addToCartButton1 = within(productContainers[0]).getByTestId(
      "add-to-cart-button"
    );

    await user.click(addToCartButton1);

    //add to cart button for second product
    const addToCartButton2 = within(productContainers[1]).getByTestId(
      "add-to-cart-button"
    );

    await user.click(addToCartButton2);

    //to check if post request is called correctly
    expect(axios.post).toHaveBeenNthCalledWith(1, "/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 2,
    });
    expect(axios.post).toHaveBeenNthCalledWith(2, "/api/cart-items", {
      productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 3,
    });
    expect(loadCart).toHaveBeenCalledTimes(2);
  });
});
