import {FavoritosContext} from '../context/context'
import {useContext} from 'react'

function useFavoritos () {
      const context = useContext(FavoritosContext)
      if (!context) {
            return
      }
      return context;
      
}

function Favoritospages() {
      const {favoritos, removerFavoritos} = useFavoritos()
      return (

            <div className="favoritos-container">
                  <h2 className="favoritos-title">Favoritos</h2>
                        {favoritos.length === 0 ? (
                        <p className="favoritos-empty">Você não tem favoritos ainda.</p>
                        ) : (
                   <div className="favoritos-cards">
                   {favoritos.map(item => (
                        <Card
                        key={item.id}
                        item={item}
                        isFavorito={true}
                              onRemove={() => removerTarefa(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );

      )
}

