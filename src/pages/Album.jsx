import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Header from '../components/Header';
import getMusics from '../services/musicsAPI';
import MusicCard from '../components/MusicCard';
import { addSong, getFavoriteSongs, removeSong } from '../services/favoriteSongsAPI';
import Loading from '../components/Loading';

class Album extends Component {
  state = {
    musics: [{
      artistName: '',
      collectionName: '',
    }],
    favoriteList: [],
    loading: false,
  };

  async componentDidMount() {
    const { match: { params: { id } } } = this.props;
    const musicList = await getMusics(id);

    this.setState({
      loading: true,
    });

    const favoriteSongs = await getFavoriteSongs();

    this.setState({
      musics: musicList,
      favoriteList: favoriteSongs,
      loading: false,
    });
  }

  addFavoriteSong = async (song, checked) => {
    this.setState({
      loading: true,
    });

    if (checked) removeSong(song);
    if (!checked) addSong(song);
    const updatedList = await getFavoriteSongs();

    this.setState(() => ({
      favoriteList: updatedList,
      loading: false,
    }));
  };

  render() {
    const { musics, loading, favoriteList } = this.state;
    const [, ...musicList] = musics;
    return (
      <div data-testid="page-album">
        <Header />
        <div>
          <h2 data-testid="artist-name">{musics[0].artistName}</h2>
          <h3 data-testid="album-name">
            {musics[0].collectionName}
          </h3>
          {loading && <Loading />}
          <div>
            {musicList.map((music) => (<MusicCard
              key={ music.trackId }
              song={ music }
              isFavorite={ favoriteList.some((fav) => music.trackId === fav.trackId) }
              addFavoriteSong={ this.addFavoriteSong }
            />))}
          </div>
        </div>
      </div>
    );
  }
}

Album.propTypes = {
  id: PropTypes.array,
}.isrequired;

export default Album;
