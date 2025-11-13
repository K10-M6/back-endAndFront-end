import { useState, useEffect } from "react";

function Aves(){

    const [aves, setAves] = useState([]);
    useEffect(()=> {
        traerAves();
    }, []);
    async function traerAves(){
        await fetch("http://localhost:4000/api/aves",{
            method:"GET",
            headers: {
                "Content-Type":"application/json"
            }
    }).then(response=> response.json())
    .then(data=> setAves(data.Aves));
            
    }
    
    const [especie, setEspecie] = useState("");
    const [nombre, setNombre] = useState("");
    const [estado, setEstado] = useState("");

    async function guardarAve(e){
    e.preventDefault();
    await fetch("http://localhost:4000/api/aves", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify({ especie, nombre, estado })
    });
    }

return(
    <div>
        <h2>Crear aves</h2>
        <form onSubmit={guardarAve}>    
            <input type="text" placeholder="Especie" onChange={(event)=>setEspecie(event.target.value)}/>
            <input type="text" placeholder="Nombre" onChange={(event)=>setNombre(event.target.value)}/>
            <input type="text" placeholder="Estado" onChange={(event)=>setEstado(event.target.value)}/>
            <button type="submit">Guardar</button>
        </form> 
        <h1>Listar aves</h1>
        <table>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Nombre</th>
                    <th>Especie</th>
                    <th>Estado</th>
                </tr>
            </thead>
            <tbody>
                {aves.map((a)=>(
                    <tr>
                        <td>{a.id}</td>
                        <td>{a.nombre}</td>
                        <td>{a.especie}</td>
                        <td>{a.estado}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
)

}
export default Aves;