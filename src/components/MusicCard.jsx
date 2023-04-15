import React, { Component } from 'react';
import PropTypes from 'prop-types';

class MusicCard extends Component {
  handleChange = () => {
    const { addFavoriteSong, song, isFavorite, handleFavComp } = this.props;

    if (handleFavComp) {
      handleFavComp(song);
    } else {
      addFavoriteSong(song, isFavorite);
    }
  };

  render() {
    const { song: { trackName, previewUrl, trackId }, isFavorite,
      favoriteComponent, handleFavComp } = this.props;

    return (
      <div>
        <h1>{trackName}</h1>
        <audio data-testid="audio-component" src={ previewUrl } controls>
          <track kind="captions" />
          O seu navegador não suporta o elemento
          {' '}
          {' '}
          <code>audio</code>
          .
        </audio>
        <label htmlFor="favoriteSong">
          Favorita
          <input
            type="checkbox"
            name={ trackId }
            id="favoriteSong"
            checked={ favoriteComponent ? true : isFavorite }
            onChange={ favoriteComponent ? handleFavComp : this.handleChange }
            data-testid={ `checkbox-music-${trackId}` }
          />
        </label>
      </div>
    );
  }
}

MusicCard.propTypes = {
  music: PropTypes.object,
  favoriteSong: PropTypes.bool,
}.isrequired;

export default MusicCard;
