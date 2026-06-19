import CardFoto from './CardFoto.jsx'

function Galeria() {
    // Cada objeto do array representa um card que aparecerá na tela.
    const fotos = [
        {
            imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSmG4H1SZrybDRS29Pp6WW53_Kr47GKxMgcUW0OQo_qPQkOMlN1MknQTQ&s=10',
            titulo: 'Dava Jones',
           
        },
        {
            imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAjCV0AP-zPQugFd2jcR_W4npNY-0hGrShiOQUmhhJD3EuV7meNnQWg5cS&s=10',
            titulo: 'Grupo de Minions.',
            
        },
        {
            imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPe5qE8nr7LhOUJX4oC7UbabjWIlrbw-Irb67Jxe_yWRzeKjp6zSZLVWM&s=10',
            titulo: 'Minion de Terno.',
          
        },
    ]

    return (
        <section className="galeria">
            <div className="titulo-secao">
                <span>Minions</span>
                <h2>Bananaaaa!</h2>
            </div>

            <div className="grade-fotos">
            {fotos.map((foto) => (
                <CardFoto
                    key={foto.titulo}
                    imagem={foto.imagem}
                    titulo={foto.titulo}
                    descricao={foto.descricao}
                />
            ))}
        </div>
 </section >
 )
}

export default Galeria
