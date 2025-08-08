import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static reactive = true;
  static classes = ["valid", "error"];
  static values = {
    count: Number,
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

  get displayClasses() {
    return {
      [this.validClass]: this.count <= this.max,
      [this.errorClass]: this.count > this.max,
    };
  }
}
