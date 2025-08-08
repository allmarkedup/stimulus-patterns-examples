// controllers/counter_controller.js
import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static targets = ["increment", "decrement", "count", "max", "display", "input"];

  static values = {
    count: {
      type: Number,
      default: 0,
    },
    max: {
      type: Number,
      default: 5,
    },
  };

  increment() {
    this.countValue++;
  }

  decrement() {
    this.countValue--;
  }

  addFive() {
    this.countValue = this.countValue + 5;
  }

  countValueChanged() {
    this.updateCounterDisplay();
    this.setButtonDisabledState();
    this.updateInputValue();
  }

  maxValueChanged() {
    this.updateCounterDisplay();
  }

  updateCounterDisplay() {
    this.countTargets.forEach((target) => (target.textContent = this.count));
    this.maxTargets.forEach((target) => (target.textContent = this.max));

    if (this.countValue <= this.maxValue) {
      this.displayTarget.classList.remove("text-red font-bold");
      this.displayTarget.classList.add("text-green");
    } else {
      this.displayTarget.classList.add("text-red font-bold");
      this.displayTarget.classList.remove("text-green");
    }
  }

  setButtonDisabledState() {
    this.decrementTarget.disabled = this.countValue >= 0;
  }

  updateInputValue() {
    this.inputTarget.value = this.count;
  }
}
