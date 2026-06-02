import { Component } from "react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

class SearchBox extends Component<Props> {
  render() {
    return (
      <input
        className="search-input"
        type="text"
        placeholder="Search todos..."
        value={this.props.value}
        onChange={(event) => this.props.onChange(event.target.value)}
      />
    );
  }
}

export default SearchBox;
