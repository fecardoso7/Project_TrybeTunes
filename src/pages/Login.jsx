import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { createUser } from '../services/userAPI';
import Loading from '../components/Loading';

class Login extends Component {
  state = {
    name: '',
    isDisabled: true,
    loading: false,
  };

  handleChange = ({ target }) => {
    const { name, value } = target;
    const minUserCharacters = 3;

    this.setState({
      [name]: value,
      isDisabled: value.length < minUserCharacters,
    });
  };

  handleClick = async (event) => {
    event.preventDefault();
    const { name } = this.state;
    const { history } = this.props;
    this.setState({ loading: true });

    await createUser({ name });
    history.push('/search');
  };

  render() {
    const { isDisabled, name, loading } = this.state;
    if (loading) return <Loading />;
    return (
      <div data-testid="page-login">
        <form>
          <label htmlFor="name">
            <input
              type="text"
              name="name"
              id="name"
              minLength="3"
              value={ name }
              placeholder="Nome"
              data-testid="login-name-input"
              onChange={ this.handleChange }
            />
          </label>
          <button
            type="button"
            data-testid="login-submit-button"
            disabled={ isDisabled }
            onClick={ this.handleClick }
          >
            Entrar
          </button>
        </form>
      </div>
    );
  }
}

Login.propTypes = {
  history: PropTypes.shape({
    push: PropTypes.func,
  }).isRequired,
};

export default Login;
