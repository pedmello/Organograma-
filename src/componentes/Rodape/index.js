import './rodape.css'

const Rodape = () => {
    return (<footer className="footer">
        <section>
            <ul>
                <li>
                    <a href="facebook.com" target="_blank">
                        <img src="imagem/imagens/fb.png" alt=""/>
                    </a>
                </li>
                <li>
                    <a href='twitter.com' target='_blank'>
                        <img src='imagem/imagens/tw.png' alt=''/>
                    </a>
                </li>
                <li>
                    <a href='instagram.com' target='_blank'>
                        <img src='imagem/imagens/ig.png' alt=''/>
                    </a>
                </li>
            </ul>
        </section>
        <section>
            <img src="imagem/imagens/logo.png" alt=''/>
        </section>
        <section>
            <p>
                Desenvolvido por <span className="devph">DevPH</span>.
            </p>
        </section>
    </footer>

    )
}

export default Rodape