import './cabecalho.scss';
import { Link } from 'react-router-dom';

export default function Cabecalho() {
    return (
       
       <section>
         <div className="cabecalho">
            
            <img src="./logo.png" alt="50px" width={100} />
           <h1>Livraria Frei</h1>
          

          <div className='links'>
                   <Link to="/">Início</Link>
                   <Link to="/sobre">Sobre</Link>

                   
               
                   </div>
       </div>

       <div className="Linha">
       </div>
       </section>

       
      

        

    );
}
