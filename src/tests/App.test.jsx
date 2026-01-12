import { render } from "@testing-library/react";
import App from "../App";
import { describe } from "vitest";

describe(App, () => {
    it("should render the initial count as 0", () => {
        const {getByTestId} = render(<App />);
        const countElement = Number(getByTestId("count").textContent);
        expect(countElement).toEqual(0);
    })
})