import React, { useState, useEffect } from "react";

function Boutton() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = async () => {
    setLoading(true);
    try {
      //Appel API
      const response = await fetch("https://randomuser.me/api/?nat=can");
      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des données");
      }
      const data = await response.json();
      setUser(data.results[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  // appel de la fonction de recuperation des donné et le gestion des erreurs
  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error}</p>;
  if (!user) return <p>Aucun utilisateur trouvé.</p>;

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", textAlign: "center" }}>
      <h2>Utilisateur aléatoire canadien</h2>
      <img
        src={user.picture.large}
        alt="User"
        style={{ borderRadius: "50%", border: "3px solid #ddd" }}
      />
      <p>
        <strong>Nom :</strong> {user.name.first} {user.name.last}
      </p>
      <p>
        <strong>Email :</strong> {user.email}
      </p>
      <p>
        <strong>Ville :</strong> {user.location.city}
      </p>
      <p>
        <strong>Province :</strong> {user.location.state}
      </p>
      <p>
        <strong>Téléphone :</strong> {user.phone}
      </p>
      <p>
        <strong>Âge :</strong> {user.dob.age} ans
      </p>
      <button
        onClick={fetchUser}
        style={{
          padding: "8px 16px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Charger un autre utilisateur
      </button>
    </div>
  );
}

export default Boutton;
