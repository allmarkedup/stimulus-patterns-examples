# Imperative, declarative & reactive patterns in Stimulus JS

Notes and example code from a CoverageBook 'brown bag' lunch covering:

* Definition of imperative, declarative & reactive programming styles and how they manifest in [Stimulus](https://stimulus.hotwired.dev/).
* Pros & cons of a number of different approaches to writing a `counter` controller ('imperative', 'reactive-imperative' and 'reactive-declarative').
* An overview of [StimulusX](https://github.com/allmarkedup/stimulus-x), why it exists and where/when it might make sense to use it.

## Notes

### Imperative programming

Google AI summary: 
> Imperative programming is a programming paradigm where a program is constructed by specifying a sequence of commands or statements that manipulate the program's state to achieve a desired outcome. It's like giving the computer a detailed recipe, step by step, on how to perform a task

JavaScript is fundamentally **imperative**

In browser-based JS the following imperative pattern is very common:

1. Change some bit of 'state' in some way
2. Find bits of the DOM that have some relationship with the thing that was changed
3. Update attributes/content or create new elements in the DOM to reflect the change in state

```js
let open = false;

// ... more code blah blah ...

open = true; // change in state

// Find associated element
let el = document.getElementById("#details-example");

// update element to reflect change in state - this will change the way the element is displayed in the DOM
el.open = true;
el.classList.add("bg-green");
```

### Declarative programming

Google AI summary: 
> Declarative programming is a programming paradigm where you describe what you want the program to do, rather than how to do it. It focuses on the desired outcome without explicitly specifying the steps to achieve it.

`HTML` is a **declarative** programming language

You _declare_ that elements are a certain type of thing, which bestows upon them certain visual treatement and/or functionality - "This is a details panel": 

```html
<details></details>
```

And then add/remove/update attributes to _declare_ that the state of that thing has changed (and so its visual representation or its functionality will change) - "Details panel should be toggled open":

```html
<details open></details>
```

HTML does not use imperative patterns like '_find a thing -> do something to it_'.

### Reactive programming

Google AI summary: 
> Reactive programming is a programming paradigm, or model, that centers around the concept of reacting to changes in data and events as opposed to waiting for an event to happen.

Pretty much every modern JavaScript UI framework (including Stimulus) has some sort of concept of reactivity baked in. But JavaScript itself doesn't have any reactive primitives.

An example of a 'classic' (non-reactive) pattern in JS might be something like:

1. Some piece of 'state' is changed somehow (in JS or in the DOM)
2. An event is emitted to notify other things that some change has taken place
3. The change in state is communicated either by information attached to the event or by 'looking up' the new value somehow once notified that it has changed.
4. The updated state value is used to update the DOM or perform some other action. 

Whereas _reactive_ JS frameworks implement some sort of 'state watching' so that changes are **detected internally** and **don't need to be explicitly communicated** via events or other mechanism. 

The framework then either provides some sort of callback (i.e. Stimulus [value change callbacks](https://stimulus.hotwired.dev/reference/values#change-callbacks)) that is run when a particular bit of state is changed and/or keeps track of what bits of state each UI element (or object/function/whatever) 'uses' and makes sure they are re-rendered (or re-run) when required.

### Stimulus observations 

* Requires you to use a mix of declarative and imperative programming styles.
* Asymmetrical - it provides a declarative syntax (using [action descriptors](https://stimulus.hotwired.dev/reference/actions#descriptors)) for **DOM to controller** communication, but _no corresponding way_ to declaratively 'connect' **controller state to the DOM**.
* Provides some 'reactive' functionality via [values](https://stimulus.hotwired.dev/reference/values#change-callbacks) (and to a lesser extent via other lifecycle callbacks). Subsequent updates (to the DOM or whatever) must then be made imperatively from the controller.
* `Values` keep/sync state in the DOM (using data attributes) which can be useful for many things.
* The declarative 'actions' syntax means that controllers don't need to have much knowledge of the DOM when it comes to listening out for events...
* ... but all DOM updates (in response to changes) need to be done manually (imperatively) from within controllers which then _does_ tie the controller more tightly to the structure of the DOM itself.

## Examples

In the `/examples` directory there are four different implementations of a 'counter' controller using Stimulus. 

Each of them aim to implement the functionality in the animation below:

![counter](assets/counter.gif)

Each example contains the counter controller (`counter_controller.js`) alongside a corresponding DOM fragment (`counter.html`).

The `another_controller.js` file in each example is not a complete controller and is just to illustrate how the counter controller properties can be changed from outside of the counter controller itself, and how that might affect things.

> [!NOTE]
> The examples were created to help explain some of the concepts discussed, they have not actually been tested to see if they run! 🙂

### Example 1️⃣ _(imperative, non-reactive)_

* [Counter controller &rarr;](./examples/1_imperative/counter_controller.js)
* [HTML &rarr;](./examples/1_imperative/counter.html)

#### Notes

* 😢 **Brittle** - need to make sure that every where the `count` value is changed the `updateUI` method is called manually afterwards:
  * If the count value is updated from inside the controller and the `updateUI` method is not run afterwards, the controller state and the DOM state will be out of sync (and so broken).
  * If the count value is updated from _outside_ the controller (e.g. from another controller - see [`another_controller.js`](examples/1_imperative/another_controller.js)) there is no way for the counter controller to 'know' that the `count` value has changed. So unless the other controller somehow knows to call (and calls) the `updateUI` method then the controller and DOM will be out of sync once again.
* 😢 **Verbose** - using vanilla DOM APIs to do perform updates such adding/removing classes, setting element content etc (as in the `updateCounterDisplay` method) requires a lot of repetitive, boilerplate code.
* 😎 Stimulus `actions` **move event handling logic out of the controller** and into the DOM so that the controller doesn't need to know the exact structure of the HTML fragment it is working with in order to register event handlers. In this case that means we could (for example) add an additional set of buttons to increment/decrement the counter somewhere else in the HTML and the controller would not need to be updated to account for these.
* 😢 Unfortunately even with the use of [targets](https://stimulus.hotwired.dev/reference/targets), the updating of the DOM from the controller when the `count` value changes means that (unlike for events) the controller _does_ have to know about the things it needs to update and what type of element they are. This once again **ties the controller to the DOM structure more tightly** and limits the the ability to add updatable elements into the DOM without also additionally amending the controller to account for them.

### Example 2️⃣ _(imperative, reactive)_

* [Counter controller &rarr;](./examples/3_reactive_declarative/counter_controller.js)
* [HTML &rarr;](./examples/3_reactive_declarative/counter.html)

#### Notes

* 😎 **Use of [values](https://stimulus.hotwired.dev/reference/values#change-callbacks) for storing state is a big improvement**. We no longer need to manually track everywhere the `count` value could be changed, intead the DOM update methods will be called _reactively_ (automatically) when the value changes.
* 😎 Changes to the `count` value from outside of this controller instance **now correctly trigger the DOM updates** too so this **is much a less brittle** pattern.
* 😎 Because values store state in the DOM using `data-[controller-identifier]-[value-name]-value` attributes on the root controller you can inspect and edit values from within the web inspector for easier testing/debugging
* 😢 Still just as verbose in terms of the DOM update code (which is the bulk of the lines of code in the controller).
* 😢 Still tightly coupled to the DOM structure in terms of having to make updates to elements

### Example 3️⃣ _(declarative, reactive)_

> [!IMPORTANT]
> This example assumes that [StimulusX](https://github.com/allmarkedup/stimulus-x) has been installed and initialzed alongside the main Stimulus application instance.

* [Counter controller &rarr;](./examples/3_reactive_declarative/counter_controller.js)
* [HTML &rarr;](./examples/3_reactive_declarative/counter.html)

#### Notes

* 😎 Reactive - changes to the `count` value from anywhere (inside or outside of the controller) will trigger any relevant DOM updates to be take place automatically
* 😎 Much less controller code - the controller is only focussed on the logic of the concept it represents.
* 😎 Not tied to any particular DOM structure at all. The elements themselves _declare_ what properties they should be bound to and what type of update should happen when that property value changes. In many cases `targets` are not needed at all.
* 😎 **Much** less JavaScript. Controller is focussed on logic only.
* 😢 A new declarative syntax to learn - it has intentionally been designed to mimic the Stimulus action descriptor syntax so it feels familiar but it is still not 'vanilla' stimulus. For comparison:
  * Stimulus action descriptor example: `click->my-controller#doThis:stop`
  * StimulusX binding descriptor example: `disabled~my-controller#disabledValue`
  
### Example 4️⃣ _(imperative, reactive)_

This is just a riff on example 3️⃣:

* Demonstrates how StimulusX can be used alongside Stimulus `values` to leverage the benefits of both.
* Demonstrates how the Stimulus `classes` API can be used to further decouple the controller from any DOM knowledge at all by supplying the valid/invalid classes declaratively via attributes on the controller root element.
