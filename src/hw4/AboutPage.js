import {Link} from 'react-router-dom';

function AboutPage() {
    return ( 
        <div >
            <h1>О нас!</h1>
            <Link to={`/`}>Вернуться на главную</Link>
        </div>
     );
}

export default AboutPage;