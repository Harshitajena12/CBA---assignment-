import React, { Component } from "react";

class CartClass extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return (
      <div>
        <h2>Cart (Class Component)</h2>
        <p>Quantity: {this.state.count}</p>

        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          +
        </button>

        <button onClick={() => {
          if (this.state.count > 0)
            this.setState({ count: this.state.count - 1 });
        }}>
          -
        </button>

        <button onClick={() => this.setState({ count: 0 })}>
          Reset
        </button>
      </div>
    );
  }
}

export default CartClass;
