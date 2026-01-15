import { Kid } from "./context"

export function Kids(props:{kid:Kid}){


    return(
        <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
                <h2 className="card-title text-primary">{props.kid.name}</h2>
                <p className="card-text"><strong>Location:</strong> {props.kid.cim}</p>
                <p className="card-text">
                    <strong>Viselkedés:</strong> 
                    <span className={props.kid.Good ? "badge bg-success ms-2" : "badge bg-warning ms-2"}>
                        {props.kid.Good ? "Good" : "Bad"}
                    </span>
                </p>
            </div>
        </div>
    );
}