import { useEffect, useState } from 'react'
import './Inicial.css'
function Inicial() {
    const [active, setActive] = useState('sobre')
    const [theme, setTheme] = useState('light')

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light')
    }

    const menuItems = [
        { key: 'home', label: 'home' },
        { key: 'sobre', label: 'about' },
        { key: 'contato', label: 'contact' }
    ]

    const projetos = [
        { label: 'Minha primeira contribuição', url: 'https://github.com/ArrudassF/dio-lab-open-source' },
        { label: 'Meu primeiro desafio', url: 'https://github.com/ArrudassF/trilha-net-fundamentos-desafio' },
        { label: 'Meu primeiro projeto', url: 'https://github.com/ArrudassF/dioBootcamp' }
    ]

    const techs = [ 'React', 'JavaScript', 'HTML', 'CSS', 'Git', 'GitHub' ]

    const experiencias = [
        {
            titulo: 'Contribuição Open Source',
            texto: 'Participei do repositório dio-lab-open-source realizando minha primeira contribuição.',
            link: 'https://github.com/ArrudassF/dio-lab-open-source'
        },
        {
            titulo: 'Desafio .NET Fundamentos',
            texto: 'Completei meu primeiro desafio na trilha .NET, fortalecendo bases de programação.',
            link: 'https://github.com/ArrudassF/trilha-net-fundamentos-desafio'
        },
        {
            titulo: 'Projeto Bootcamp',
            texto: 'Desenvolvi meu primeiro projeto no bootcamp, aplicando conceitos de versionamento e boas práticas.',
            link: 'https://github.com/ArrudassF/dioBootcamp'
        }
    ]

    // Persistência de tema e preferência do sistema
    useEffect(() => {
        const saved = localStorage.getItem('theme')
        if (saved === 'light' || saved === 'dark') {
            setTheme(saved)
            return
        }
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        setTheme(prefersDark ? 'dark' : 'light')
    }, [])

    useEffect(() => {
        localStorage.setItem('theme', theme)
        // Aplica o tema no elemento raiz para que o fundo da página inteira use as variáveis
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme])

    return (
        <div className="inicial" data-theme={theme}>
            <header className="header">
                <div className="brand">
                    <h1>Felipe Arruda</h1>
                    <p className="subtitle">Desenvolvedor Web • Aprendendo React</p>
                </div>
                <div className="header-actions">
                    <button className="btn btn--ghost" onClick={toggleTheme} aria-label="Alternar tema">
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                    <a className="btn btn--primary" href="https://github.com/ArrudassF" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a className="btn" href="https://www.linkedin.com/in/felipe-arruda-sousa-santiago-140960287" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
            </header>

            <nav className="menu">
                <h1>menu</h1>
                <ul>
                    {menuItems.map(item => (
                        <li
                            key={item.key}
                            className={active === item.key ? 'ativo' : ''}
                            aria-current={active === item.key ? 'page' : undefined}
                            onClick={() => setActive(item.key)}
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && setActive(item.key)}
                        >
                            {item.label}
                        </li>
                    ))}
                </ul>
            </nav>

            {active === 'home' && (
                <section className="home">
                    <h1>Bem-vindo!</h1>
                    <p>Sou o Felipe, desenvolvedor web em formação com foco em JavaScript e React. Tenho interesse em construir interfaces acessíveis, responsivas e com boa performance, sempre buscando boas práticas de código, versionamento com Git e organização de componentes.</p>
                    <p>No momento, estou aprofundando fundamentos de front-end (estado, roteamento, padrões de componentes) e evoluindo minha base em back-end para entender o ciclo completo de uma aplicação. Meu objetivo é participar de projetos colaborativos e contribuir cada vez mais com a comunidade.</p>
                    <div className="cta">
                        <a className="btn btn--primary" href="https://github.com/ArrudassF" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
                        <a className="btn" href="mailto:arrudassf@gmail.com">Falar por Email</a>
                    </div>
                </section>
            )}

            {active === 'sobre' && (
                <section className="sobre">
                    <h1>Sobre Mim</h1>
                    <p>Meu nome é Felipe Arruda. Sou entusiasta de tecnologia e estou construindo minha carreira como desenvolvedor web, com foco em React e no ecossistema JavaScript. Valorizo código limpo, componentes reutilizáveis e uma boa experiência do usuário, com atenção à acessibilidade e responsividade.</p>
                    <p>Tenho estudado conceitos como gerenciamento de estado, composição de componentes, estilização escalável (CSS modularizado e variáveis), além de integração com APIs e boas práticas de versionamento usando Git/GitHub. Gosto de aprender na prática: por isso, mantenho projetos e desafios públicos no GitHub, além de realizar contribuições open source.</p>
                    <p>Abaixo estão alguns dos meus projetos e contribuições:</p>
                    <div className="cards">
                        {projetos.map(p => (
                            <article className="card" key={p.url}>
                                <div className="card-body">
                                    <h3 className="card-title">{p.label}</h3>
                                    <p className="card-text">Projeto disponível no GitHub. Clique para abrir em uma nova aba.</p>
                                </div>
                                <div className="card-actions">
                                    <a className="btn btn--primary" href={p.url} target="_blank" rel="noopener noreferrer">Abrir</a>
                                </div>
                            </article>
                        ))}
                    </div>

                    <h2 className="section-title">Tecnologias</h2>
                    <div className="badges">
                        {techs.map(t => (
                            <span key={t} className="badge">{t}</span>
                        ))}
                    </div>

                    <h2 className="section-title">Experiência</h2>
                    <div className="xp">
                        {experiencias.map((x) => (
                            <article className="xp-item" key={x.titulo}>
                                <h3 className="xp-title">{x.titulo}</h3>
                                <p className="xp-text">{x.texto}</p>
                                <div className="xp-actions">
                                    <a className="btn" href={x.link} target="_blank" rel="noopener noreferrer">Ver detalhes</a>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            )}

            {active === 'contato' && (
                <section className="contato">
                    <h1>Contato</h1>
                    <div className="contact-grid">
                        <a className="btn btn--primary" href="mailto:arrudassf@gmail.com">✉️ Email</a>
                        <a className="btn" href="tel:+5511960906390">📞 Telefone</a>
                        <a className="btn" href="https://www.linkedin.com/in/felipe-arruda-sousa-santiago-140960287" target="_blank" rel="noopener noreferrer">in LinkedIn</a>
                        <a className="btn" href="https://github.com/ArrudassF" target="_blank" rel="noopener noreferrer">{`{ }`} GitHub</a>
                    </div>
                </section>
            )}
        </div>
    )
}

export default Inicial;