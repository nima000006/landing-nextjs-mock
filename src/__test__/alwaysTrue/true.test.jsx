import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";

function DummyComponent() {
  return <h1>Test Heading</h1>;
}

describe("DummyComponent", () => {
  it("renders a heading", () => {
    render(<DummyComponent />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
  });
});
