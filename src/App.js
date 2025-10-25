import { Component } from "react";
import Canadiens from "./Canadiens";
import Femmes from "./Femmes";
import Hommes from "./Hommes";
import Melange from "./Melange";
import Boutton from "./botton";

class App extends Component {
  render() {
    return (
      <div className="App">
        <div className="container">
          <div className="jumbotron">
            <div class="alert alert-info">
              <h1 class="text-info"> Bienvenue dans mon application </h1>
              <Boutton />
              <Femmes Nom="Fokoua" />

              <Hommes Nom="Fokoua" />
              <Canadiens />
              <Melange />
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default App;
