import React from "react"
class Canadiens extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            items: [], loading: false
        }

    }

    componentDidMount() {
          //Appel API
        fetch("https://randomuser.me/api/?nat=can")
           

            .then((response) => response.json())
            .then((response) => { this.setState({ items: response.results, loading: true }) })

    }

    render() {


        var { items, loading } = this.state
        if (!loading) {
//pendant que la page se charge
            return (
 
                <div>Reherche en cours...</div>
            )
        }
// le rendu de notre page
        else {
  
            return (

                <div className="homme">
                    <div className="container">
                        <div class="jumbotron">
                            {items.map(items => (
                                <img src={items.picture.large} alt={items.name.first} class="img-responsive" width="304" height="236" />

                            ))}
                            <h1 >Je suis canadien (e)</h1>

                            <p>Bonjour, {this.props.Nom} à bien voulu que je me présente à vous</p>
                        </div>
                    </div>
                </div>
            )


        }



    }
}

export default Canadiens;