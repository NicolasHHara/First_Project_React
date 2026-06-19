function Logo() {
    // A marca fica isolada para ser reutilizada ou alterada sem mexer no Header.
    return (
        <div className="logo">
            <span className="logo-orbita">Minions</span>
            <div>
                <strong>Feijões</strong>
                <small>Vilões Amarelos  </small>
            </div>
        </div>
    )
}

export default Logo