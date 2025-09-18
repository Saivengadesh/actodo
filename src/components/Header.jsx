function Header(props)
{
    return(
        <div>
            {/* <h1>Header</h1> */}
             <h1 className="text-3xl font-normal">Hello {props.name}</h1>
             <p>I help you to manage your activities:) </p>
        </div>
    )
}
export default Header