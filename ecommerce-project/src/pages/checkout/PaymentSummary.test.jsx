import {it, expect, describe, vi, beforeEach} from "vitest";
import {render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router";
import {PaymentSummary} from "./PaymentSummary";
import axios from "axios";

vi.mock("axios");
describe("PaymentSummary component", () => {
  let loadCart;

  beforeEach(() => {
    axios.get.mockImplementation(async (urlPath) => {
      if (urlPath === "/api/payment-summary") {
        return {
          data: {
            totalItems: 3,
            productCostCents: 4275,
            shippingCostCents: 499,
            totalCostBeforeTaxCents: 4774,
            taxCents: 477,
            totalCostCents: 5251,
          },
        };
      }
    });

    loadCart = vi.fn();
  });

  it("displays the correct details", async () => {
    render(
      <MemoryRouter>
        <PaymentSummary cart={[]} loadCart={loadCart} />
      </MemoryRouter>
    );

    expect(
      await screen.findByTestId("payment-summary-product-cost")
    ).toHaveTextContent("$42.75");

    expect(
      await screen.findByTestId("payment-summary-shipping-cost")
    ).toHaveTextContent("$4.99");

    expect(
      await screen.findByTestId("payment-summary-total-before-tax")
    ).toHaveTextContent("$47.74");

    expect(await screen.findByTestId("payment-summary-tax")).toHaveTextContent(
      "$4.77"
    );

    expect(
      await screen.findByTestId("payment-summary-total")
    ).toHaveTextContent("$52.51");
  });
});
