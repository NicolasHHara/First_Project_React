import Container from '../components/Container.jsx'
import SecaoTexto from '../components/SecaoTexto.jsx'

function Empresa() {
    return (
        <Container>
            <SecaoTexto
                titulo="Sobre"
                texto="Criaturas amarelas e milenares, os Minions existem desde o início dos tempos com um único propósito evolutivo: encontrar e servir o mestre mais malvado e ambicioso disponível no planeta. Com um visual icônico composto por corpos cilíndricos, macacões de jeans e óculos de proteção industrial, eles compensam sua natureza extremamente atrapalhada com uma lealdade inabalável e uma genialidade surpreendente para construir tecnologias avançadas. Comunicando-se através de um idioma hilário que mistura dialetos reais com nomes de comidas, essas criaturinhas cruzaram a história da humanidade deixando um rastro de caos inocente, destruindo acidentalmente os planos de chefes como o T-Rex, Drácula e Napoleão, até finalmente encontrarem seu líder definitivo em Gru."
            />
        </Container>
    )
}

export default Empresa