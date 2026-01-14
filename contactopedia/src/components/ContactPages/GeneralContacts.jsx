import Contact from "./contact"

function GeneralContacts(props){
    return(
        <div className="col-12 p-2"
            style={{ borderRadius: "10px", backgroundColor: "#323637" }}>
            <div className="text-center text-white-50">General Contacts</div>
            <div className="p-2">
                {props.contacts.map((contact,index)=>(
                   <Contact contactDeleteClick={props.contactDeleteClick}
                   favoriteClick={props.favoriteClick}
                   contactUpdateClick = {props.contactUpdateClick}
                   key={index} contact={contact}/>        
                ))}
            </div>                   
        </div>
    )
}

export default GeneralContacts