import React from "react"
class Melange extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            items: [], loading: false
        }

    }

    componentDidMount() {
        //Appel API
        fetch("https://randomuser.me/api/?results=100")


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

            return (<div className="container">
                <div class="jumbotron">
                    {items.map(items => (
                        <img src={items.picture.large} alt={items.name.first} width="304" height="236" />

                    ))}
                    <h1 >nous sommes mixte</h1>

                    <p>Bonjour, {this.props.Nom} à bien voulu que nous nous présentont à vous</p>
                </div>

            </div>
            )


        }



    }
}

export default Melange;