const User = (props) =>{
    return(
        <div className="user-about">
            <h2>Name : {props.name}</h2>
            <h3>Locality : {props.locality}</h3>
            <h4>Contact : mokshithbg29@gmail.com</h4>
        </div>
    )
}

export default User;