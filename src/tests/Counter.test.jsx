import { fireEvent, render } from "@testing-library/react";
import Counter from "../components/Counter";
import { describe, it } from "vitest";

describe(Counter, () => {
    it("should render the initial count as 0", () => {
        const {getByTestId} = render(<Counter initialCount={0} />);
        const countElement = Number(getByTestId("count").textContent);
        expect(countElement).toEqual(0);
    })
    it("should increment the count by 1", () => {
        const {getByTestId, getByRole} = render(<Counter initialCount={0} />);
        const incrementButton = getByRole("button", {name: "Increment"});
        const countElement = Number(getByTestId("count").textContent);
        expect(countElement).toEqual(0);
        fireEvent.click(incrementButton);
        const countElementAfterIncrement = Number(getByTestId("count").textContent);
        expect(countElementAfterIncrement).toEqual(1);
    })
    it("should decrement the count by 1", () => {
        const {getByTestId, getByRole} = render(<Counter initialCount={0} />);
        const decrementButton = getByRole("button", {name: "Decrement"});
        const countElement = Number(getByTestId("count").textContent);
        expect(countElement).toEqual(0);
        fireEvent.click(decrementButton);
        const countElementAfterDecrement = Number(getByTestId("count").textContent);
        expect(countElementAfterDecrement).toEqual(-1);
    })
    it("should reset the count to 0", () => {
        const {getByTestId, getByRole} = render(<Counter initialCount={0} />);
        const resetButton = getByRole("button", {name: "Reset"});
        const countElement = Number(getByTestId("count").textContent);
        expect(countElement).toEqual(0);
        fireEvent.click(resetButton);
        const countElementAfterReset = Number(getByTestId("count").textContent);
        expect(countElementAfterReset).toEqual(0);
    })
    it("should switch the sign of the count", () => {
        const {getByTestId, getByRole} = render(<Counter initialCount={0} />);
        const switchSignsButton = getByRole("button", {name: "Switch Signs"});
        const countElement = Number(getByTestId("count").textContent);
        expect(countElement).toEqual(0);
        fireEvent.click(switchSignsButton);
        const countElementAfterSwitchSigns = Number(getByTestId("count").textContent);
        expect(countElementAfterSwitchSigns).toEqual(0);
    })
})