import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../src/App";

function renderAt(route = "/login") {
  window.localStorage.clear();
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>
  );
}

describe("LoginPage", () => {
  test("rejects invalid phone and accepts +254 with 9 digits", () => {
    renderAt("/login");

    const input = screen.getByLabelText(/phone/i);
    const btn = screen.getByRole("button", { name: /login/i });

    fireEvent.change(input, { target: { value: "0712345678" } });
    fireEvent.click(btn);
    expect(screen.getByText(/phone must/i)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "+254123" } });
    fireEvent.click(btn);

    expect(
      screen.getByText(
        /phone must be in format \+254x{9} \(9 digits\)\. example: \+254000000000/i
      )
    ).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "+254000000000" } });
    fireEvent.click(btn);

    expect(screen.getByText(/users/i)).toBeInTheDocument();
  });
});
