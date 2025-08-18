import {Link, useLocation} from 'react-router-dom';

export default function Layout({children}) {
    const loc = useLocation();
    return (
        <div className='container'>
            <header className='header'>
                <Link to="/" className='brand'>Creators</Link>
                <nav>
                    {loc.pathname !== '/creators/new/' && (
                        <Link to="/creators/new" className='btn'> + Add Creator</Link>
                    )}
                </nav>
            </header>
            <main>{children}</main>
        </div>
    )
}