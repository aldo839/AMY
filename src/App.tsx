import { Routes, Route, BrowserRouter} from "react-router-dom";
import Hero from "./components/Hero";
import Artwork from "./components/Artwork";
import Artists from "./components/Artist";
import Exhibitions from "./components/Exhibition";
import Galleries from "./components/Gallery";
import ArtistProfile from "./components/ArtistProfile";
import ArtworkProfile from "./components/ArtworkProfile";
import ExhibitionProfile from "./components/ExhibitionProfile";
import GalleryProfile from "./components/GalleryProfile";

function App() {

return (

    <BrowserRouter>
    
      <Routes>
      
        <Route path="/home" element={<Hero />} />
        {/* <Route path="*" element={<Navigate to="/home" />} /> */}

        <Route path="/artworks" element={<Artwork />} />
        <Route path="/artwork/:publicId" element={<ArtworkProfile />} />

        <Route path="/artists" element={<Artists />} />
        <Route path="/artist/:publicId" element={<ArtistProfile />} />

        <Route path="/exhibitions" element={<Exhibitions />} />
        <Route path="/exhibition/:publicId" element={<ExhibitionProfile />} />

        <Route path="/gallery" element={<Galleries />} />
        <Route path="/gallery/:publicId" element={<GalleryProfile />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App;
