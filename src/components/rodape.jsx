import './rodape.scss';

export default function Rodape() {
    return (
        
        <div className="rodape">

<div className="contato">

        <img src="./logo.png" alt="50px" width={100} />

 <div className="coluna">
             
       <h1>  Contato </h1>

       <p>(11) 91234-5678</p>
</div>

 <div className="coluna2">
        <h1>Desenvolvido por</h1>

        <p>Aluno 1 <br /> Aluno 2 <br /> Aluno 3</p>

</div>


        <div className="coluna3"></div>
         
         <h1>Turma</h1>
    
         <p>Informática C</p>
         
    
          </div>

            <p>&copy; 2025 @ Instituto Nossa Senhora de Fátima</p>
            
        </div>
    );
}
