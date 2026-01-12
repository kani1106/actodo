function Header (props){

    return(

        <div>
             <h1 className="font-medium text-3xl">Hello {props.username} !</h1>
      <p>I help you manage your activities :)</p>
        </div>

    )
}

export default Header ;