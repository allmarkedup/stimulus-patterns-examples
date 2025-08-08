import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static reactive = true;

  initialize() {
    this.count = 0;
    this.max = 5;
  }

  increment() {
    this.count++;
  }

  decrement() {
    this.count--;
  }

  get displayClasses() {
    return {
      "text-green": this.count <= this.max,
      "text-red font-bold": this.count > this.max,
    };
  }
}
