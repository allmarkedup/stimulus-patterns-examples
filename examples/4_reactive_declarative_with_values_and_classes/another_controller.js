// controllers/counter_controller.js
import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static targets = ["counter"];
  // ....

  updateCounterValue() {
    const counterController = this.application.getControllerForElementAndIdentifier(
      this.counterTarget,
      "counter"
    );

    counterController.countValue = 100; // ✅ works, counter controller UI will automatically update to reflect changes
  }
}
