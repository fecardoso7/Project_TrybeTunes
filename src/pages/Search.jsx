import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Loading from '../components/Loading';
import searchAlbumsAPI from '../services/searchAlbumsAPI';

class Search extends Component {
  state = {
    inputName: '',
    artistSearched: '',
    albums: [],
    buttonDisabled: true,
    loading: false,
  };

  handleChange = ({ target: { name, value } }) => {
    const minLength = 2;
    this.setState({
      [name]: value,
      buttonDisabled: value.length < minLength,
    });
  };

  handleClick = async ({ target: { name } }) => {
    this.setState({
      inputName: '',
      loading: true,
    });

    const artistAlbums = await searchAlbumsAPI(name);

    this.setState({
      loading: false,
      albums: artistAlbums,
      artistSearched: artistAlbums ? name : 'Nenhum álbum foi encontrado',
    });
  };

  render() {
    const { buttonDisabled, loading, inputName, artistSearched, albums } = this.state;
    return (
      loading ? <Loading /> : (
        <div data-testid="page-search">
          <Header />
          <form>
            <label htmlFor="inputName">
              <input
                type="text"
                data-testid="search-artist-input"
                placeholder="Nome do Artista"
                name="inputName"
                id="inputName"
                value={ inputName }
                onChange={ this.handleChange }
              />
            </label>
            <button
              data-testid="search-artist-button"
              disabled={ buttonDisabled }
              name={ inputName }
              onClick={ this.handleClick }
            >
              Pesquisar
            </button>
          </form>
          <main>
            { artistSearched && (
              <section>
                <h2>
                  {albums.length !== 0 ? `Resultado de álbuns de: ${artistSearched}`
                    : 'Nenhum álbum foi encontrado' }
                </h2>
                <div>
                  { albums.map((album) => (
                    <div key={ album.collectionId }>
                      <img src={ album.artworkUrl100 } alt={ album.artistName } />
                      <h5>{album.inputName}</h5>
                      <h6>{album.collectionName}</h6>
                      <Link
                        to={ `/album/${album.collectionId}` }
                        data-testid={ `link-to-album-${album.collectionId}` }
                      >
                        Detalhes
                      </Link>
                    </div>
                  )) }

                </div>
              </section>
            )}
          </main>
        </div>
      )
    );
  }
}

export default Search;
