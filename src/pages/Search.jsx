import React, { Component } from 'react';
import Header from '../components/Header';

class Search extends Component {
  state = {
    inputName: '',
    buttonDisabled: true,
  };

  handleInputChange = ({ target: { name, value } }) => {
    const minLength = 2;
    this.setState({
      [name]: value,
      buttonDisabled: value.length < minLength,
    });
  };

  render() {
    const { inputName, buttonDisabled } = this.state;
    return (
      <div data-testid="page-search">
        <Header />
        <form>
          <input
            type="text"
            data-testid="search-artist-input"
            placeholder="Nome do Artista"
            name="inputName"
            value={ inputName }
            onChange={ this.handleInputChange }
          />
          <button
            data-testid="search-artist-button"
            disabled={ buttonDisabled }
          >
            Pesquisar
          </button>
        </form>
      </div>
    );
  }
}
export default Search;
