import "@testing-library/jest-dom"; // Import jest-dom for custom matchers
import { describe, it, expect } from "vitest"; // Import expect from Vitest
import { render, screen } from "@testing-library/react"; // Import rendering utilities
import About from "../Components/About";
import React from "react";

describe("About", () => {
  // Test case 1
  it("should display About and check h1", () => {
    render(<About />);
    const h1element = screen.getByRole("heading", { level: 1 });
    expect(h1element).toBeInTheDocument();
  });
  //   Test case 2
  it("should have the about word", () => {
    render(<About />);
    const text = screen.queryByText(/about/i);
    expect(text).toBeInTheDocument();
  });

  //Test Case 3

  it("should have the image", () => {
    render(<About />);

    const image = screen.getByAltText("devimage");
    expect(image).toHaveClass("userImage");
  });
});
