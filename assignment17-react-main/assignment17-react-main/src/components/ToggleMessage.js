import React from "react";

class ToggleMessage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isVisible: true
    };
  }

  toggle = () => {
    this.setState({ isVisible: !this.state.isVisible });
  };

  render() {
    return (
      <div>
        {this.state.isVisible && <p>This message is visible</p>}
        <button onClick={this.toggle}>Toggle Message</button>
      </div>
    );
  }
}

export default ToggleMessage;
