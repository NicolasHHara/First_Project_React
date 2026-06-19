import Botao from './Botao.jsx'

function Hero() {
    // Hero é a primeira área visual da Home e apresenta a ideia do projeto.
    return (
        <section className="hero">
            <div className="hero-conteudo">
                <span className="etiqueta">Minions</span>
                <h1>A Jornada Amarela dos Minions</h1>
                <p>
                    Pequenas criaturas amarelas que vivem para servir ao maior vilão da história, mas que quase sempre estragam tudo com sua própria atrapalhação.
                </p>
                <Botao texto="Começar agora" />
            </div>

            <div className="painel-projeto" aria-label="Resumo do projeto">
                <strong>Principais</strong>
                <span>Kevin</span>
                <span>Stuart</span>
                <span>Bob</span>
                <span>Dave</span>
            </div>
        </section>
    )
}

export default Hero