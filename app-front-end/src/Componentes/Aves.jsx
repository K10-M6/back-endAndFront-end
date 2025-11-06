import { response } from "express";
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

return(
    <div>
        <h1>Listar aves</h1>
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
    </div>
)

}
export default Aves;