import React from "react"
import Header from "./components/Header/Header"
import Hero from "./components/Hero/Hero"
import Profile from "./components/Profile/Profile"
import SearchInput from "./components/SeacrhInput/SearchInput"
import MovieList from "./components/MovieList/MovieList"
import SectionMovies from "./components/SectionMovies/SectionMovies"
import UserDetailButton from "./components/UserDetailButton/UserDetailButton"
import Footer from "./components/Footer"
import AddMovieForm from "./components/Forms/AddMovieForm/AddMovieForm"
import FeaturedMovie from './components/FeaturedMovie/FeaturedMovie'

import './css/style.css'
import './scss/style.scss'
import { Component } from "react"
import { getAllMovies, searchMovies } from "./api/fetchMovies"
import { debounce } from "lodash"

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
    favoriteMoviesCounter: [],
    movies: [],
    searchQuery: '',
    movieListDB: [],
    error: ''
  }

  async componentDidMount() {
    const movies = await getAllMovies();

    this.setState({ movies })
  }

  favoriteMoviesCounterToggle = (value) => {

    console.log(value)

    this.setState((prevState) => {
      const favoriteMoviesCounter = typeof value === 'number' ? prevState.favoriteMoviesCounter.filter((movie) => movie.id !== value) : [...prevState.favoriteMoviesCounter, value];
      return { favoriteMoviesCounter }
    });


    console.log("this.state.favoriteMoviesCounter: ", this.state.favoriteMoviesCounter)
  }

  getVisibleMovies = async (inputQuery) => {
    const query = inputQuery.trim().toLowerCase()

    if (query === '') {
      return this.state.movies
    } else {
      const foundMovies = await searchMovies(query);
      this.setState({ movies: foundMovies })
      // return this.state.movies.filter(movie => movie.name.toLowerCase().includes(query))
    }
  }

  // debouncedSearch = debounce(
  //   () => {
  //     this.handleSearchChange()
  //   }, 10000
  // )

  debouncedSearch = debounce((inputQuery) => {
    this.getVisibleMovies(inputQuery)
  }, 400);

  scroleToPopularMovies = () => {
    this.popularMoviesRef.current?.scrollIntoView({ behavior: 'smooth', block: "start" })
  }

  handleSearchChange = (inputQuery) => {
    this.setState({ searchQuery: inputQuery })

    this.debouncedSearch(inputQuery)

    if (inputQuery.trim()) {
      this.scroleToPopularMovies()
    }
  }

  handleAddMovie = (movie) => {
    this.setState((prevState) => {
      return { movies: [...prevState.movies, movie] }
    })

  }


  render() {
    const favoriteMoviesIds = this.state.favoriteMoviesCounter.map((movie) => movie.id)

    return (
      <div className="layout">
        <Header>
          <div className="wrapper">
            <SearchInput value={this.state.searchQuery} onChange={this.handleSearchChange} />
            <Profile {...this.state.account} />
          </div>
        </Header>
        <FeaturedMovie></FeaturedMovie>
        <Hero movie={this.state.randomMovie} />
        <SectionMovies sectionRef={this.popularMoviesRef} title="Popular Movies" link={{ href: "#", text: "View all" }}>
          <MovieList favoriteMoviesCounterToggle={this.favoriteMoviesCounterToggle} movies={this.state.movies} favoriteMoviesIds={favoriteMoviesIds}></MovieList>
        </SectionMovies>

        {/* <SectionMovies title="Favorite Movies" description={"Movies you've saved for later"}>
          <MovieList favoriteMoviesCounterToggle={this.favoriteMoviesCounterToggle} movies={this.state.favoriteMoviesCounter} favoriteMoviesIds={favoriteMoviesIds}></MovieList>
        </SectionMovies> */}

        <UserDetailButton favoritesMoviesCount={this.state.favoriteMoviesCounter.length} />

        <AddMovieForm handleAddMovie={this.handleAddMovie} />

        <Footer></Footer>
      </div>
    )
  }
}

export default App;