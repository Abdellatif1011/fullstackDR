

import {Navbar, Card ,Button ,Footer} from "../../components";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 p-8 bg-gray-50">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Bienvenue sur notre application</h1>
        <Card title="Exemple de Card">
          <p className="text-gray-700 mb-4">Ceci est une carte réutilisable.</p>
          <Button onClick={() => alert("Cliqué !")}>Cliquez ici</Button>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
