// controllers/counter_controller.js
import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static targets = ["decrement", "count", "max", "display", "input"];

  initialize() {
    this.count = 0;
    this.max = 5;
  }

  connect() {
    this.updateUI();
  }

  increment() {
    this.count++;
    this.updateUI();
  }

  decrement() {
    this.count--;
    this.updateUI();
  }

  addFive() {
    this.count = this.count + 5;
    this.updateUI();
  }

  updateCounterDisplay() {
    this.countTargets.forEach((target) => (target.textContent = this.count));
    this.maxTargets.forEach((target) => (target.textContent = this.max));

    if (this.count <= this.max) {
      this.displayTarget.classList.remove("text-red font-bold");
      this.displayTarget.classList.add("text-green");
    } else {
      this.displayTarget.classList.add("text-red font-bold");
      this.displayTarget.classList.remove("text-green");
    }
  }

  setButtonDisabledState() {
    this.decrementTarget.disabled = this.count >= 0;
  }

  updateInputValue() {
    this.inputTarget.value = this.count;
  }

  updateUI() {
    this.updateCounterDisplay();
    this.setButtonDisabledState();
    this.updateInputValue();
  }
}
