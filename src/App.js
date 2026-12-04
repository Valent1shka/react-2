import React from "react"
import Header from "./components/Header/Header"
import Hero from "./components/Hero/Hero"
import MovieCard from "./components/MovieCard/MovieCard"
import data from "./data/data.json"
import Profile from "./components/Profile/Profile"
// import Panel from "./components/Panel"
import SearchInput from "./components/SeacrhInput/SearchInput"
import MovieList from "./components/MovieList/MovieList"
import { getByTitle } from "@testing-library/dom"
import TrendingCards from "./components/TrendingCards"
import SectionMovies from "./components/SectionMovies/SectionMovies"
import TrendingList from "./components/TrendingList"
import UserDetailButton from "./components/UserDetailButton/UserDetailButton"
import Footer from "./components/Footer"
import AddMovieForm from "./components/Forms/AddMovieForm/AddMovieForm"

import './css/style.css'
import './scss/style.scss'
import { Component } from "react"

// function App() {
//   const account = {
//     name: 'Alex',
//     online: true
//   }

//   const randomMovie = data.movies[Math.floor(Math.random() * data.movies.length)]

//   const favoritesMovies = data.movies.filter((movie) => {
//     return movie.favorites
//   })

//   return (
//     <div className="layout">
//       <Header>
//         <div class="wrapper">
//           <SearchInput />
//           <Profile {...account} />
//         </div>
//       </Header>
//       <Hero movie={randomMovie} />
//       <SectionMovies title="Popular Movies" link={{ href: "#", text: "View all" }}>
//         <MovieList movies={data.movies}></MovieList>
//       </SectionMovies>

//       <SectionMovies title="Trending Now">
//         <TrendingList movies={data.movies}></TrendingList>
//       </SectionMovies>

//       <UserDetailButton />

//       <Footer></Footer>
//     </div>
//   )
// }

class App extends Component {
  //? Коли ми будемо оновлювати стан -- буде відбуватися ререндер з актуальними змінами

  popularMoviesRef = React.createRef()

  //? Стан копмонента
  state = {
    account: {
      name: 'Alex',
      online: true
    },
    randomMovie: data.movies[Math.floor(Math.random() * data.movies.length)],
    favoriteMoviesCounter: [],
    movies: data.movies,
    searchQuery: ''
  }


  favoriteMoviesCounterToggle = (value) => {

    console.log(value)

    this.setState((prevState) => {
      const favoriteMoviesCounter = typeof value === 'number' ? prevState.favoriteMoviesCounter.filter((movie) => movie.id !== value) : [...prevState.favoriteMoviesCounter, value];
      return { favoriteMoviesCounter }
    });


    console.log("this.state.favoriteMoviesCounter: ", this.state.favoriteMoviesCounter)
  }

  getVisibleMovies = () => {
    const query = this.state.searchQuery.trim().toLowerCase()

    if (query === '') {
      return this.state.movies
    } else {
      console.log('getVisibleMovies')
      return this.state.movies.filter(movie => movie.name.toLowerCase().includes(query))
    }
  }

  scroleToPopularMovies = () => {
    this.popularMoviesRef.current?.scrollIntoView({ behavior: 'smooth', block: "start" }) 
  }

  handleSearchChange = (inputQuery) => {
    this.setState({ searchQuery: inputQuery })

    if (this.state.searchQuery.trim()) {
      this.scroleToPopularMovies()
    }
  }

  handleAddMovie = (movie) => {
    this.setState((prevState) => {
      return {movies: [...prevState.movies, movie]}
    })

  }

  render() {
    const favoriteMoviesIds = this.state.favoriteMoviesCounter.map((movie) => movie.id)

    const visibleMovies = this.getVisibleMovies()

    return (
      <div className="layout">
        <Header>
          <div className="wrapper">
            <SearchInput value={this.state.searchQuery} onChange={this.handleSearchChange} />
            <Profile {...this.state.account} />
          </div>
        </Header>
        <Hero movie={this.state.randomMovie} />
        <SectionMovies sectionRef={this.popularMoviesRef} title="Popular Movies" link={{ href: "#", text: "View all" }}>
          <MovieList favoriteMoviesCounterToggle={this.favoriteMoviesCounterToggle} movies={visibleMovies} favoriteMoviesIds={favoriteMoviesIds}></MovieList>
        </SectionMovies>

        {/* <Trending /> */}
        <SectionMovies title="Favorite Movies" description={"Movies you've saved for later"}>
          <MovieList favoriteMoviesCounterToggle={this.favoriteMoviesCounterToggle} movies={this.state.favoriteMoviesCounter} favoriteMoviesIds={favoriteMoviesIds}></MovieList>
        </SectionMovies>


        {/* <SectionMovies title="Trending Now">
          <TrendingList movies={this.state.movies}></TrendingList>
        </SectionMovies> */}

        <UserDetailButton favoritesMoviesCount={this.state.favoriteMoviesCounter.length} />

          <AddMovieForm handleAddMovie={this.handleAddMovie} />

        <Footer></Footer>
      </div>
    )
  }
}

export default App;