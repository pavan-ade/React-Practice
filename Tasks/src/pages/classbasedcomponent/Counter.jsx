import React, { Component } from "react";

export class Counter extends Component {
  state = {
    counter: 0,
  };
  componentDidMount() {
    console.log("Component Mounted");
  }
  componentDidUpdate() {}
  handleCounter = (e) => {
    console.log(e.target.name);
    if (e.target.name == "increment") {
      this.setState((prev) => ({
        counter: prev.counter + 1,
      }));
    } else if (e.target.name == "decrament") {
      this.setState((prev) => ({
        counter: prev.counter - 1,
      }));
    } else if (e.target.name == "reset") {
      this.setState({
        counter: 0,
      });
    }
  };
  // handleDecrament = () => {
  //   this.setState((prev) => ({
  //     counter: prev.counter - 1,
  //   }));
  // };
  // handleIncreament = (e) => {
  //   console.log(e);
  //   this.setState((count) => {
  //     // console.log(count.counter, "count value");
  //     return {
  //       counter: count.counter + 1,
  //     };
  //   });
  // };
  // handleReset = () => {
  //   this.setState({
  //     counter: 0,
  //   });
  // };
  render() {
    return (
      <div>
        <h3>Counter Value : {this.state.counter}</h3>
        {/* <button onClick={this.handleIncreament}>Increament</button> */}
        <input
          type="submit"
          onClick={this.handleCounter}
          value={"Increment"}
          name="increment"
        />
        <input
          type="submit"
          onClick={this.handleCounter}
          value={"Decrament"}
          name="decrament"
        />
        <input
          type="submit"
          onClick={this.handleCounter}
          value={"Reset"}
          name="reset"
        />
      </div>
    );
  }
}

export default Counter;
