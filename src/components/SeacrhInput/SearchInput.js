import { Component } from 'react';
import styles from './SearchInput.module.css'

export default class SeacrhInput extends Component {

    handleChangeText = (e) => {
        this.props.onChange(e.target.value)
    }

    render() {
        const { value } = this.props
        return (
            <>
                <input className={styles.search} value={value} onChange={this.handleChangeText} type="search" placeholder="Search movies..." />
            </>
        )
    }
}